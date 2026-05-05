function GlobalFirewallPolicies ()
{
var htmltext = "";
this.commands="";
this.noJumboMtu = false;
function firewallSet() {
this.pingattackrate=null;
this.sessionrate=null;
this.tcpsynrate=null;
this.denybridging=null;
this.dropfragments=null
this.tcphandshake=null;
this.ipspoofing=null;
this.rstreplay=null;
this.icmperrors=null;
this.disablesip=null;
this.trinat=null;
this.amsdu=null;
this.disftpserver=null;
this.mirrordest=null;
this.sessidleto=null;
this.grecallid=null;
this.ppktlog=null;
this.wmmcontent=null;
this.sessionvoip=null;
this.disablestateful=null;
this.disablestatefulsccp=null;
this.allowlocalsubs=null;
this.sessionmirroripsec=null;
this.sessiontunnelfib=null;
this.hospitality=null;
this.arpspoofing=null;
this.mcast=null;
this.disablevocera=null;
this.disableua=null;
this.traffic=null;
this.dpi=null;
this.webcc=null;
this.webccCache=null;
this.ipClass = null;
this.tcpsequence=null;
this.ipv6en = null;
this.ipv6ProxyRa = null;
this.dSSipsPrses=null;
this.ipsecMgmtFrames=null;
this.fwVisibility=null;
this.fwVisibility_blk_session = null;
this.wirelessaging = null;
this.rlcp_monitorcpattack = {"flag":false, "rate":""};
this.rlcp_monitorarpattack = {"flag":false, "rate":""};
this.rlcp_monitorarpattackblacklist = {"flag":false};
this.rlcp_monitorgratarpattack = {"flag":false, "rate":""};
this.rlcp_monitorgratarpattackblacklist = {"flag":false};
this.rlcp_u_ucast_traffic = {"flag":false, "rate":""};
this.rlcp_u_mcast_traffic = {"flag":false, "rate":""};
this.rlcp_t_ucast_traffic = {"flag":false, "rate":""};
this.rlcp_t_mcast_traffic = {"flag":false, "rate":""};
this.rlcp_cproutetraffic  = {"flag":false, "rate":""};
this.rlcp_sessionmirrortraffic = {"flag":false, "rate":""};
this.rlcp_authprocesstraffic   = {"flag":false, "rate":""};
this.block_redirect_url = {"flag": false, "url": ""};
this.jumboframes = null;
this.jumboframesmtu = "";
}
this.fwset=new Array(new firewallSet(), new firewallSet());
this.getFwRate = function(istr, delimiter) {
if(delimiter == null)
delimiter = " pps";
if(istr.length == 0)
return "";
var str = WebUtil.trimString(istr);
var pattern = new RegExp("(.*)"+delimiter);
if(str.match(pattern)) {
return RegExp.$1;
}
return "";
}
this.parseFirewallParms= function (tableNode, fwset) {
for (var n = 1; n < tableNode.childNodes.length; n++) {
var rlcp_rate = "";
var rowNode=tableNode.childNodes[n];
var param=JsspCore.trim(rowNode.childNodes[0].firstChild.nodeValue);
var enflag = JsspCore.trim(rowNode.childNodes[1].firstChild.nodeValue);
var yesnoflag = JsspCore.trim(rowNode.childNodes[1].firstChild.nodeValue);
var yesnoflag = (yesnoflag == 'Yes') ? true : false;
if(param.match("DPI Classification"))
enflag = (enflag.indexOf('Enabled')!=-1)?true:false;
else
enflag = (enflag=='Enabled')?true:false;
if(param.indexOf('TCP handshake')!=-1)
fwset.tcphandshake=enflag;
else if(param.indexOf('RST replay')!=-1)
fwset.rstreplay=enflag;
else if(param.indexOf('IP fragments')!=-1 || param.indexOf('IPv6 fragments')!=-1)
fwset.dropfragments=enflag;
else if(param.indexOf('IP Spoofing')!=-1 || param.indexOf('IPv6 Spoofing')!=-1)
fwset.ipspoofing=enflag;
else if(param.indexOf('Disable FTP')!=-1)
fwset.disftpserver=yesnoflag;
else if(param.indexOf('ping attack')!=-1)
{
fwset.pingattackrate='';
if(rowNode.childNodes[2].firstChild != null)
{
var rate = rowNode.childNodes[2].firstChild.nodeValue;
fwset.pingattackrate = rate.substring(0,rate.indexOf("/"));
if(fwset.pingattackrate!=null && fwset.pingattackrate!='')
fwset.pingattackrate = JsspCore.trim(fwset.pingattackrate);
else
fwset.pingattackrate='';
}
}
else if(param.indexOf('TCP SYN')!=-1)
{
fwset.tcpsynrate='';
if(rowNode.childNodes[2].firstChild != null)
{
var rate = rowNode.childNodes[2].firstChild.nodeValue;
rate = rate.substring(0,rate.indexOf("/"));
if(rate!=null && rate!="")
fwset.tcpsynrate =JsspCore.trim(rate);
}
}
else if(param.indexOf('Session Idle')!=-1)
{
fwset.sessidleto='';
if(rowNode.childNodes[2].firstChild != null)
{
var rate = rowNode.childNodes[2].firstChild.nodeValue;
rate = rate.substring(0,rate.indexOf(" sec"));
if(rate!=null && rate!="")
fwset.sessidleto =JsspCore.trim(rate);
}
}
else if(param.indexOf('IP sessions')!=-1 || param.indexOf('IPv6 sessions')!=-1 )
{
fwset.sessionrate='';
if(rowNode.childNodes[2].firstChild!= null)
{
var rate = rowNode.childNodes[2].firstChild.nodeValue;
rate = rate.substring(0,rate.indexOf("/"));
if(rate!=null && rate!="")
fwset.sessionrate =JsspCore.trim(rate);
}
}
else if(param.indexOf('inter user bridging')!=-1)
fwset.denybridging=enflag;
else if(param.indexOf('inter user traffic')!=-1)
fwset.denytraffic=enflag;
else if(param.indexOf('source routing')!=-1)
fwset.denyrouting=enflag;
else if(param.indexOf('ICMP errors')!=-1)
fwset.icmperrors=enflag;
else if(param.indexOf('SIP Processing')!=-1)
fwset.disablesip=enflag;
else if(param.indexOf('DNAT')!=-1)
fwset.trinat=enflag;
else if(param.indexOf('AMSDU')!=-1)
fwset.amsdu=enflag;
else if(param.indexOf('GRE call')!=-1)
fwset.grecallid=enflag;
else if(param.indexOf('Per-packet')!=-1)
fwset.ppktlog=enflag;
else if(param.indexOf('Prohibit ARP Spoofing')!=-1)
fwset.arpspoofing=enflag;
else if(param.indexOf('Prevent DHCP exhaustion')!=-1)
fwset.preventdhcpexhaustion=enflag;
else if(param.indexOf('WMM content')!=-1)
fwset.wmmcontent=enflag;
else if(param.indexOf('Session mirror destination')!=-1) {
if(rowNode.childNodes[2].firstChild != null)
var ip = WebUtil.nodeToString(rowNode.childNodes[2].firstChild);
if(rowNode.childNodes[3].firstChild != null)
var port = WebUtil.nodeToString(rowNode.childNodes[3].firstChild);
ip = (ip)?ip.replace(/\s/g, ''):'';
port = (port)?port.replace(/\s/g, ''):'';
fwset.mirrordest = ip+":"+port;
}
else if(param.indexOf("Session VOIP Timeout")!=-1) {
fwset.sessionvoip = '';
if(rowNode.childNodes[2].firstChild != null)
{
var rate = rowNode.childNodes[2].firstChild.nodeValue;
rate = rate.substring(0,rate.indexOf(" sec"));
if(rate!=null && rate!="")
fwset.sessionvoip =JsspCore.trim(rate);
}
}
else if(param.indexOf("Stateful H.323")!=-1) {
fwset.disablestateful = enflag;
} else if(param.toLowerCase().match("ipsec mark management frames")) {
fwset.ipsecMgmtFrames = enflag;
} else if(param.match("Stateful SCCP Processing")) {
fwset.disablestatefulsccp = enflag;
} else if(param.indexOf("Only allow local subnets")!=-1) {
fwset.allowlocalsubs = enflag;
} else if(param.match("Multicast automatic shaping")) {
fwset.mcast = enflag;
} else if(param.match("Stateful VOCERA Processing")) {
fwset.disablevocera = enflag;
} else if(param.match("Stateful UA Processing")) {
fwset.disableua = enflag;
} else if(param.match("Enforce bw contracts for broadcast traffic")) {
fwset.traffic = enflag;
} else if(param.match("Enforce TCP Sequence numbers")) {
fwset.tcpsequence = enflag;
} else if(param.indexOf("Session mirror IPSEC")!=-1) {
fwset.sessionmirroripsec = enflag;
} else if(param.indexOf("Session-tunnel FIB")!=-1) {
fwset.sessiontunnelfib = enflag;
} else if(param.indexOf("Public-Access mode")!=-1) {
fwset.hospitality = enflag;
} else if(param.match("Monitor\/police CP attacks")) {
fwset.rlcp_monitorcpattack["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue, "\/30sec");
}
fwset.rlcp_monitorcpattack["rate"] = rlcp_rate;
} else if(param.match("Monitor ARP attack")) {
fwset.rlcp_monitorarpattack["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue, "\/30sec");
}
fwset.rlcp_monitorarpattack["rate"] = rlcp_rate;
} else if(param.match("Blacklist ARP attack client")) {
fwset.rlcp_monitorarpattackblacklist["flag"] = enflag;
} else if(param.match("Monitor Gratuitous ARP attack")) {
fwset.rlcp_monitorgratarpattack["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue, "\/30sec");
}
fwset.rlcp_monitorgratarpattack["rate"] = rlcp_rate;
} else if(param.match("Blacklist Grat ARP attack client")) {
fwset.rlcp_monitorgratarpattackblacklist["flag"] = enflag;
} else if(param.match("Rate limit CP untrusted ucast traffic")) {
fwset.rlcp_u_ucast_traffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_u_ucast_traffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP untrusted mcast traffic")) {
fwset.rlcp_u_mcast_traffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_u_mcast_traffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP trusted ucast traffic")) {
fwset.rlcp_t_ucast_traffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_t_ucast_traffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP trusted mcast traffic")) {
fwset.rlcp_t_mcast_traffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_t_mcast_traffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP route traffic")) {
fwset.rlcp_cproutetraffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_cproutetraffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP session mirror traffic")) {
fwset.rlcp_sessionmirrortraffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_sessionmirrortraffic["rate"] = rlcp_rate;
} else if(param.match("Rate limit CP auth process traffic")) {
fwset.rlcp_authprocesstraffic["flag"] = enflag;
if(enflag) {
rlcp_rate = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue);
}
fwset.rlcp_authprocesstraffic["rate"] = rlcp_rate;
} else if(param.toLowerCase().match("jumbo frames")) {
fwset.jumboframes = enflag;
if(JsspCore.trim(rowNode.childNodes[2].firstChild.nodeValue).match(new RegExp(/MTU = (.*)/))){
fwset.jumboframesmtu = RegExp.$1;
} else if(JsspCore.trim(rowNode.childNodes[2].firstChild.nodeValue).match(new RegExp(/(.*)sec$/))){
fwset.jumboframesmtu = this.getFwRate(rowNode.childNodes[2].firstChild.nodeValue, "\/sec");
}
}
else if(param.toLowerCase().match("stateful sips processing")) {
fwset.dSSipsPrses = enflag;
}
else if(param.match("DPI Classification")) {
fwset.dpi = enflag;
}
else if(param.toLowerCase().match("web content classification")) {
fwset.webcc = enflag;
}
else if(param.toLowerCase().match("web content cache miss drop")) {
fwset.webccCache = enflag;
}
else if (param.toLowerCase().match("ip classification")) {
fwset.ipClass = enflag;
}
else if(param.indexOf("Wireless Bridge Aging")!=-1) {
fwset.wirelessaging = enflag;
}
}
}
this.showParm=function (label, ptype, size, pnames, vals, eventFn, isDisabled) {
if(vals == null) {
return "";
}
var htmltext="";
htmltext+="<tr align='left'><td class='labelcell'> "+ label+"</td>";
for (var i=0; i<vals.length; i++) {
var eventFunctions = " ";
if(eventFn && eventFn[i]) {
for(var key in eventFn[i]) {
eventFunctions += key +"='"+ eventFn[i][key]+"' ";
}
}
htmltext+="<td>";
if (vals[i]!=null) {
switch (ptype) {
case "text":
htmltext+="<input type ='text' name= '"+pnames[i]+"' size='"+size+"'";
if (isDisabled) {
htmltext+=" disabled ";
}
if (vals[i]!='') {
htmltext+=" value='"+vals[i]+"'";
}
htmltext+="/>";
break;
case "rcheckbox":
case "checkbox":
htmltext+="<input type ='checkbox' class='radiocheckbox' name= '"+pnames[i]+"' ";
if(pnames[i] == "jumboframes1"){
htmltext+="onclick='GlobalFirewallPolicies.jumboSelected()'";
}
if (isDisabled) {
htmltext+=" disabled ";
}
if (vals[i]) {
htmltext+=" checked";
}
htmltext+= eventFunctions+"/>";
break;
case "ipport":
var ip="";
var port="";
if (vals[i]!='') {
ip=vals[i].split(":")[0];
port=vals[i].split(":")[1];
}
htmltext+="<table cellpadding=0 cellspacing=0>";
htmltext+="<tr><td>";
htmltext+="IP Address: </td><td><input style='width:100px;' type ='text' name= '"+pnames[i]+"-ip' ";
htmltext+=" value='"+ip+"'>";
htmltext+="</td></tr><tr><td>";
htmltext+="Port: </td><td><input style='width:100px;' type ='text' name= '"+pnames[i]+"-port' ";
htmltext+=" value='"+port+"'>";
htmltext+="</td></tr></table>";
break;
}
} else {
htmltext+="&nbsp;";
}
htmltext+="</td>";
}
htmltext+="</tr>";
return htmltext;
}
this.showParmMultiField=function (label, ptype, size, pnames, vals, selectVal, selectBlackListVal) {
if(vals == null) {
return "";
}
var htmltext="",
blackListSelected = "",
dropSelected = "",
disabled = "disabled";
if(selectVal[0]) {
disabled = "";
if(selectBlackListVal[0]) {
blackListSelected = "selected";
} else {
dropSelected = "selected";
}
}
htmltext+="<tr align='left'><td class='labelcell'> "+ label+"</td>";
for (var i=0; i<vals.length; i++) {
htmltext += "<td>";
if (vals[i] !== null) {
htmltext += "<input type ='text'" + disabled + " name= '" + pnames[i] + "' size='" + size + "'";
htmltext += " value='"+vals[i]+"'";
htmltext += "/>";
htmltext += "&nbsp;<select onChange='GlobalFirewallPolicies.onSelectChange(this)' name= '"+pnames[i]+"_option'>";
htmltext += "<option value=''>None</option>";
htmltext += "<option  " + blackListSelected + " value=blacklist>Blacklist</option>";
htmltext += "<option  " + dropSelected + " value=drop>Drop</option>";
htmltext += "</select>";
}
htmltext += "</td>";
}
htmltext += "</tr>";
return htmltext;
}
this.onSelectChange = function (elm) {
var fieldName = elm.name.replace("_option","");
document.getElementsByName(fieldName)[0].disabled = !elm.selectedIndex
}
this.jumboSelected=function(){
var mtuText = document.getElementsByName("jumboframes1mtu")[0];
if(document.getElementsByName("jumboframes1")[0].checked){
mtuText.disabled = false;
mtuText.value = (this.fwset[0].jumboframesmtu != "")?this.fwset[0].jumboframesmtu:"9216";
}
else{
mtuText.value = "";
mtuText.disabled = true;
this.fwset[0].jumboframesmtu = "";
}
}
this.webccSelectedEmailPopup = function() {
if(document.getElementsByName("webcc")[0].checked){
alert("Need to configure IP name server on enabling webcc. Go to Configuration > IP > Routes & DNS and enter a DNS server.");
}
}
this.display=function(message,color)
{
this.model = WebUtil.getBuildType( WebUtil.getSwitchModel() );
if((this.model =="mswitch")||(this.model == "cabernet")||(this.model == "syrah")||(this.model == "malbec")||(this.model == "nebbiolo")||(this.model == "grenache")) {
this.noJumboMtu = true;
}
var xDoc=WebUtil.execXml(WebUtil.execCommandContextXml+"?show firewall");
var dataNode = null;
var tableNode = null;
if(xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting firewall settings");
return null;
}
tableNode = dataNode[0].getElementsByTagName("t")[0];
this.parseFirewallParms(tableNode, this.fwset[0]);
}
xDoc=WebUtil.execXml(WebUtil.execCommandContextXml+"?show ipv6 firewall");
dataNode = null;
if(xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting IPv6 firewall settings");
return null;
}
tableNode = dataNode[0].getElementsByTagName("t")[0];
this.parseFirewallParms(tableNode, this.fwset[1]);
}
xDoc=WebUtil.execXml(WebUtil.execCommandContextXml+"?show ipv6 global");
dataNode = null;
if(xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting firewall settings");
return null;
}
if ((dataNode[0].getElementsByTagName("data")[0])) {
var dataValue = dataNode[0].getElementsByTagName("data")[0].firstChild.nodeValue;
if (dataValue.match(new RegExp("Global IPv6 Packet Processing is (.*)"))) {
var type = RegExp.$1;
this.fwset[1].ipv6en = (type == "Disabled") ? false : true;
}
}
}
xDoc=WebUtil.execXml(WebUtil.execCommandContextXml+"?show ipv6 ra proxy");
dataNode = null;
if(xDoc != null)
dataNode = WebUtil.getResults(xDoc);
if (dataNode && dataNode[0]) {
if (WebUtil.isError (dataNode[0]))
{
alert ("Error getting ipv6 proxy settings");
return null;
}
if ((dataNode[0].getElementsByTagName("data")[0])) {
var dataValue = dataNode[0].getElementsByTagName("data")[0].firstChild.nodeValue.toLowerCase();
this.fwset[1].ipv6ProxyRa = false;
if (dataValue.indexOf("enabled")!==-1) {
this.fwset[1].ipv6ProxyRa = true;
}
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show firewall-visibility status");
dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting firewall-visibility status");
return null;
}
if ((dataNode[0].getElementsByTagName("data")[0])) {
var dataValue = dataNode[0].getElementsByTagName("data")[0].firstChild.nodeValue;
this.fwset[0].fwVisibility = (dataValue == "enabled") ? true : false;
}
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show firewall-visibility-blk-session status");
dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting firewall-visibility-blk-session status");
return null;
}
if ((dataNode[0].getElementsByTagName("data")[0])) {
var dataValue = dataNode[0].getElementsByTagName("data")[0].firstChild.nodeValue;
this.fwset[0].fwVisibility_blk_session = (dataValue == "enabled") ? true : false;
}
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC)) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?show block-redirect-url");
dataNode = null;
if (xDoc != null) {
dataNode = WebUtil.getResults(xDoc);
}
if (dataNode && dataNode[0]) {
if (WebUtil.isError(dataNode[0])) {
alert("Error getting block-redirect-url settings");
return null;
}
var tableNode1 = dataNode[0].getElementsByTagName("t")[0].childNodes[1];
if (tableNode1 && tableNode1.childNodes && tableNode1.childNodes[1] && tableNode1.childNodes[1].firstChild) {
this.fwset[0].block_redirect_url["url"] = tableNode1.childNodes[1].firstChild.nodeValue;
} else {
this.fwset[0].block_redirect_url["url"] = "";
}
}
}
htmltext="";
htmltext+="<h2 class='sectiontitle' align='left'><em>Advanced Services > Stateful Firewall > </em>Global Settings </h2>";
htmltext+=ConfigSwitchHeader.getStatefulFirewallHeaderHTML("gs");
htmltext+="<div id='tabcontentscontainer'>";
htmltext+="<div id='firewall' class='genericcontainer'> ";
htmltext+="<table class='datatable' cellspacing=0 cellpadding=0 >" ;
htmltext+="<tbody>";
htmltext+="<tr align=left><th>&nbsp;</th><th width=20%>IPv4</th><th width=20%>IPv6</th></tr>";
htmltext+=this.showParm("Monitor Ping Attack (per 30 sec)", "text", "4", new Array("ping1", "ping2"), new Array(this.fwset[0].pingattackrate, this.fwset[1].pingattackrate));
htmltext+=this.showParm("Monitor TCP SYN Attack rate (per 30 sec)", "text", "4", new Array("tcpsyn1", "tcpsyn2"), new Array(this.fwset[0].tcpsynrate, this.fwset[1].tcpsynrate));
htmltext+=this.showParm("Monitor IP Session Attack (per 30 sec)", "text", "4", new Array("session1", "session2"), new Array(this.fwset[0].sessionrate, this.fwset[1].sessionrate));
htmltext+=this.showParmMultiField("Monitor/police ARP attack(non Gratuitous ARP) rate (per 30 sec)", "text", "4", new Array("arpattacks1"), new Array(this.fwset[0].rlcp_monitorarpattack["rate"]), new Array(this.fwset[0].rlcp_monitorarpattack["flag"]), new Array(this.fwset[0].rlcp_monitorarpattackblacklist["flag"]));
htmltext+=this.showParm("Monitor/Police CP Attack rate (per 30 sec)", "text", "4", new Array("cpattacks1"), new Array(this.fwset[0].rlcp_monitorcpattack["rate"]));
htmltext+=this.showParmMultiField("Monitor/police Gratuitous ARP attack rate (per 30 sec)", "text", "4", new Array("gratarpattacks1"), new Array(this.fwset[0].rlcp_monitorgratarpattack["rate"]), new Array(this.fwset[0].rlcp_monitorgratarpattack["flag"]), new Array(this.fwset[0].rlcp_monitorgratarpattackblacklist["flag"]));
htmltext+=this.showParm("Deny Inter User Bridging", "checkbox", "", new Array("denybridging1", "denybridging2"), new Array(this.fwset[0].denybridging, this.fwset[1].denybridging));
htmltext+=this.showParm("Deny Inter User Traffic", "checkbox", "", new Array("denytraffic1"), new Array(this.fwset[0].denytraffic));
htmltext+=this.showParm("Deny Source Routing", "checkbox", "", new Array("denyrouting1"), new Array(this.fwset[0].denyrouting));
htmltext+=this.showParm("Deny All IP Fragments", "checkbox", "", new Array("dropfragments1", "dropfragments2"), new Array(this.fwset[0].dropfragments, this.fwset[1].dropfragments));
htmltext+=this.showParm("Enforce TCP Handshake Before Allowing Data", "checkbox", "", new Array("tcphandshake1", "tcphandshake2"), new Array(this.fwset[0].tcphandshake, this.fwset[1].tcphandshake));
htmltext+=this.showParm("Prohibit IP Spoofing", "checkbox", "", new Array("ipspoofing1", "ipspoofing2"), new Array(this.fwset[0].ipspoofing, this.fwset[1].ipspoofing));
htmltext+=this.showParm("Prohibit RST Replay Attack", "checkbox", "", new Array("rstreplay1", "rstreplay2"), new Array(this.fwset[0].rstreplay, this.fwset[1].rstreplay));
htmltext+=this.showParm("Log ICMP Errors", "checkbox", "", new Array("icmperrors1", "icmperrors2"), new Array(this.fwset[0].icmperrors, this.fwset[1].icmperrors));
htmltext+=this.showParm("Stateful SIP Processing", "rcheckbox", "", new Array("disablesip1", "disablesip2"), new Array(this.fwset[0].disablesip, this.fwset[1].disablesip));
htmltext+=this.showParm("Allow Tri-session with DNAT", "checkbox", "", new Array("trinat1", "trinat2"), new Array(this.fwset[0].trinat, this.fwset[1].trinat));
htmltext+=this.showParm("Amsdu Configuration", "checkbox", "", new Array("amsdu1", "amsdu2"), new Array(this.fwset[0].amsdu, this.fwset[1].amsdu));
htmltext+=this.showParm("Session Idle Timeout (sec)", "text", "", new Array("sessidleto1", "sessidleto2"), new Array(this.fwset[0].sessidleto, this.fwset[1].sessidleto));
htmltext+=this.showParm("Disable FTP server", "checkbox", "", new Array("disftpserver1", "disftpserver2"), new Array(this.fwset[0].disftpserver, this.fwset[1].disftpserver));
htmltext+=this.showParm("GRE Call ID Processing", "checkbox", "", new Array("grecallid1", "grecallid2"), new Array(this.fwset[0].grecallid, this.fwset[1].grecallid));
htmltext+=this.showParm("Per-packet Logging", "checkbox", "", new Array("ppktlog1", "ppktlog2"), new Array(this.fwset[0].ppktlog, this.fwset[1].ppktlog));
htmltext+=this.showParm("Prohibit ARP Spoofing", "checkbox", "", new Array("arpspoofing1", "arpspoofing2"), new Array(this.fwset[0].arpspoofing, this.fwset[1].arpspoofing));
htmltext+=this.showParm("Prevent DHCP exhaustion", "checkbox", "", new Array("preventdhcpexhaustion1", "preventdhcpexhaustion2"), new Array(this.fwset[0].preventdhcpexhaustion, this.fwset[1].preventdhcpexhaustion));
htmltext+=this.showParm("Session VOIP Timeout (sec)", "text", "4", new Array("sessionvoip1", "sessionvoip2"), new Array(this.fwset[0].sessionvoip, this.fwset[1].sessionvoip));
htmltext+=this.showParm("Stateful H.323 Processing", "rcheckbox", "", new Array("disablestateful1", "disablestateful2"), new Array(this.fwset[0].disablestateful, this.fwset[1].disablestateful));
htmltext+=this.showParm("Stateful SCCP Processing", "rcheckbox", "", new Array("disablestatefulsccp1"), new Array(this.fwset[0].disablestatefulsccp));
htmltext+=this.showParm("Only allow local subnets in user table", "checkbox", "", new Array("allowlocalsubs1", "allowlocalsubs2"), new Array(this.fwset[0].allowlocalsubs, this.fwset[1].allowlocalsubs));
htmltext+=this.showParm("Session-tunnel FIB",   "checkbox", "", new Array("sessiontunnelfib1",   "sessiontunnelfib2"),   new Array(this.fwset[0].sessiontunnelfib,   this.fwset[1].sessiontunnelfib));
htmltext+=this.showParm("Multicast automatic shaping", "checkbox", "", new Array("shapemcast1", "shapemcast2"), new Array(this.fwset[0].mcast,this.fwset[1].mcast));
htmltext+=this.showParm("Stateful VOCERA Processing", "rcheckbox", "", new Array("disablevocera1", "disablevocera2"), new Array(this.fwset[0].disablevocera,this.fwset[1].disablevocera));
htmltext+=this.showParm("Stateful UA Processing", "rcheckbox", "", new Array("disableua1", "disableua2"), new Array(this.fwset[0].disableua,this.fwset[1].disableua));
htmltext+=this.showParm("Enforce bw contracts for broadcast traffic", "checkbox", "", new Array("traffic1", "traffic2"), new Array(this.fwset[0].traffic,this.fwset[1].traffic));
htmltext+=this.showParm("Enforce TCP Sequence numbers", "checkbox", "", new Array("tcpsequence1", "tcpsequence2"), new Array(this.fwset[0].tcpsequence,this.fwset[1].tcpsequence));
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_PWA)) {
htmltext+=this.showParm("Public-Access Mode", "checkbox", "", new Array("hospitality1", "hospitality2"), new Array(this.fwset[0].hospitality, this.fwset[1].hospitality));
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
htmltext+=this.showParm("Enforce WMM Voice Priority Matches Flow Content", "checkbox", "", new Array("wmmcontent1", "wmmcontent2"), new Array(this.fwset[0].wmmcontent, this.fwset[1].wmmcontent));
}
htmltext+=this.showParm("Stateful SIPS Processing", "rcheckbox", "",new Array("dSSipsPrses1","dSSipsPrses2"), new Array(this.fwset[0].dSSipsPrses,this.fwset[1].dSSipsPrses));
htmltext+=this.showParm("IPv6 Enable", "checkbox", "", new Array("ipv6en1", "ipv6en2"), new Array(this.fwset[0].ipv6en, this.fwset[1].ipv6en));
htmltext+=this.showParm("IPV6 Proxy Router Advertisement Enable", "checkbox", "", new Array("ipv6ProxyRa1", "ipv6ProxyRa2"), new Array(this.fwset[0].ipv6ProxyRa, this.fwset[1].ipv6ProxyRa));
htmltext+=this.showParm("Rate limit CP untrusted ucast traffic (pps)", "text", "4", new Array("u_ucast_traffic1"), new Array(this.fwset[0].rlcp_u_ucast_traffic["rate"]));
htmltext+=this.showParm("Rate limit CP untrusted mcast traffic (pps)", "text", "4", new Array("u_mcast_traffic1"), new Array(this.fwset[0].rlcp_u_mcast_traffic["rate"]));
htmltext+=this.showParm("Rate limit CP trusted ucast traffic (pps)", "text", "4", new Array("t_ucast_traffic1"), new Array(this.fwset[0].rlcp_t_ucast_traffic["rate"]));
htmltext+=this.showParm("Rate limit CP trusted mcast traffic (pps)", "text", "4", new Array("t_mcast_traffic1"), new Array(this.fwset[0].rlcp_t_mcast_traffic["rate"]));
htmltext+=this.showParm("Rate limit CP route traffic (pps)", "text", "4", new Array("cp_route_traffic1"), new Array(this.fwset[0].rlcp_cproutetraffic["rate"]));
htmltext+=this.showParm("Rate limit CP session mirror traffic (pps)", "text", "4", new Array("sessionmirrortraffic1"), new Array(this.fwset[0].rlcp_sessionmirrortraffic["rate"]));
htmltext+=this.showParm("Rate limit CP auth process traffic (pps)", "text", "4", new Array("authprocesstraffic1"), new Array(this.fwset[0].rlcp_authprocesstraffic["rate"]));
if(!this.noJumboMtu){
htmltext+=this.showParm("Jumbo frames processing", "checkbox", "", new Array("jumboframes1", "jumboframes2"), new Array(this.fwset[0].jumboframes,this.fwset[1].jumboframes));
htmltext+=this.showParm("Jumbo MTU [1789-9216] bytes", "text", "4", new Array("jumboframes1mtu"), new Array(this.fwset[0].jumboframesmtu));
}
htmltext+=this.showParm("Mark Management Frames", "checkbox", "", new Array("ipsecMgmtFrames"), new Array(this.fwset[0].ipsecMgmtFrames));
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
if (this.fwset[0].fwVisibility !== null) {
htmltext+=this.showParm("Enable Firewall Visibility", "checkbox", "", new Array("fwVisibility"), new Array(this.fwset[0].fwVisibility));
htmltext+=this.showParm("Enable Firewall Visibility bulk session", "checkbox", "", new Array("fwVisibility_blk_session"), new Array(this.fwset[0].fwVisibility_blk_session));
}
if (this.fwset[0].dpi !== null) {
htmltext+=this.showParm("Enable Deep Packet Inspection", "checkbox", "", new Array("dpi"), new Array(this.fwset[0].dpi));
}
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) && WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_CC)) {
var enableWebContClick = [{"onclick": "GlobalFirewallPolicies.webccSelectedEmailPopup()"}];
htmltext += this.showParm("Enable Web Content Classification", "checkbox", "", new Array("webcc"), new Array(this.fwset[0].webcc), enableWebContClick);
htmltext += this.showParm("Drop packets during web content cache miss", "checkbox", "", new Array("webccCache"), new Array(this.fwset[0].webccCache));
htmltext += this.showParm("Enable IP Classification", "checkbox", "", new Array("ipClass"), new Array(this.fwset[0].ipClass));
htmltext += this.showParm("Block Redirect URL", "text", "", new Array("block_redirect_url"), new Array(this.fwset[0].block_redirect_url["url"]));
}
htmltext += this.showParm("Wireless Bridge Aging", "checkbox", "", new Array("wirelessaging"), new Array(this.fwset[0].wirelessaging));
htmltext+="</div></td></tr>";
htmltext+="</tbody></table></div>";
if(message!=null) {
message="<font color='"+color+"'>"+message+"</font>";
}
htmltext+=WebUtil.showApplyCommandBar(message,"GlobalFirewallPolicies.ToggleCommands(this)","GlobalFirewallPolicies.apply()");
htmltext += "</div>";
var vm = WebUtil.show('displayArea',true);
vm.innerHTML = htmltext;
ArciNavList.setActive( "Stateful Firewall" );
ArciHelper.setTitle("Stateful Firewall Global Settings Configuration");
if(!this.noJumboMtu){
GlobalFirewallPolicies.jumboSelected();
}
}
this.apply = function()
{
GlobalFirewallPolicies.viewcommands();
var errs = 0;
var warnstr = "";
if(this.commands.length == 0){
return;
}
for(var n=0; n<this.commands.length;n++)
{
var err = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml +"?"+this.commands[n]);
var dataNode = null;
if(xDoc != null)
dataNode = WebUtil.getResult(xDoc);
if((err = WebUtil.isError(dataNode)))
{
if(err.match(/^Warning/) || (err.match("mobility") && this.commands[n].match("spoofing"))) {
warnstr = err;
}
else {
alert(err);
var errstr ="Error occured while executing CLI command :"+this.commands[n];
this.getResult(errstr,"red");
errs = 1;
}
}
else if(this.commands[n].indexOf("firewall dpi") != -1 && dataNode.childNodes.length >0){
var msg = dataNode.childNodes[0].firstChild.nodeValue;
this.getResult(msg,"red");
errs = 1;
}
else if(this.commands[n].indexOf("firewall web-cc") != -1 && dataNode.childNodes.length >0){
var msg = dataNode.childNodes[0].firstChild.nodeValue;
this.getResult(msg,"red");
errs = 1;
}
else if(this.commands[n].indexOf("firewall web-cc-cache-miss-drop") != -1 && dataNode.childNodes.length >0){
var msg = dataNode.childNodes[0].firstChild.nodeValue;
this.getResult(msg,"red");
errs = 1;
}
}
if (errs == 0)
{
this.display("Operation Performed Successfully."+" "+warnstr,"blue");
}
}
this.viewcommands =  function()
{
function ParmObj(name, ctype, range, oval, label, cmd) {
this.name=name;
this.ctype = ctype;
this.range=range;
this.label=label;
this.oval=oval;
this.cmd=cmd;
this.validate=function () {
var vm=document.getElementsByName(this.name)[0];
if (vm!=null) {
switch (this.ctype) {
case "inttext":
case "inttext2":
if((vm.name == 'sessidleto1' || vm.name == 'sessidleto2' || vm.name == 'sessionvoip1') && (parseInt(vm.value) == 0 || vm.value == '') &&(this.oval != vm.value)){
vm.value = 0;
return true;
}
if ((vm.value!="" && parseInt(vm.value)!=vm.value)||parseInt(vm.value)<range[0] || parseInt(vm.value)>range[1]) {
alert("Enter a valid value for "+this.label+" ("+range[0]+"-"+range[1]+")");
vm.select();
return false;
}
break;
case "iptext":
if (vm.value!="" && WebUtil.validateIP(vm.value).length>0) {
alert("Enter a valid IP Address for "+this.label);
vm.select();
return false;
}
break;
case "porttext":
if (vm.value!="" && !vm.value.match(/[0-9]+\/[0-9]+/g)) {
alert("Enter a valid slot/port value for "+this.label);
vm.select();
return false;
}
break;
case "url":
if (vm.value != "" && !vm.value.match("^(http|https)://", "i")) {
alert("Enter a valid URL");
vm.select();
return false;
}
break;
default:
return true;
}
}
return true;
}
this.firewallAttackMultiFieldValidate = function () {
var vm = document.getElementsByName(this.name)[0];
if (vm !== null) {
var selectfld = document.getElementsByName(this.name+"_option")[0];
var selectfldIndex = selectfld.selectedIndex;
if (selectfldIndex && (vm.value === "" || (vm.value !="" && parseInt(vm.value)!=vm.value) || parseInt(vm.value)<range[0] || parseInt(vm.value)>range[1])) {
alert("Enter a valid value for "+this.label+" ("+range[0]+"-"+range[1]+")");
vm.select();
return false;
}
}
return true;
}
this.command=function () {
var vm=document.getElementsByName(this.name)[0];
if (vm!=null || this.ctype=="ipport") {
switch (this.ctype) {
case "inttext":
case "inttext2":
case "url":
if (vm.value!=this.oval) {
if (vm.value=="") {
if (this.ctype == "inttext2" || this.ctype == "url") {
return "no "+this.cmd+" "+this.oval;
} else {
return "no "+this.cmd;
}
} else {
return this.cmd+" "+vm.value;
}
}
break;
case "checkbox":
if (vm.checked!=this.oval) {
if (vm.checked) {
return this.cmd;
} else {
return "no "+this.cmd;
}
}
break;
case "rcheckbox":
if (vm.checked!=this.oval) {
if (vm.checked) {
return "no "+this.cmd;
} else {
return this.cmd;
}
}
break;
case "iptext":
var ipvm=document.getElementsByName(this.name)[0];
if (ipvm) {
var oldval=this.oval.split(":");
if (ipvm.value!=oldval[0]) {
if (ipvm.value!="") {
return this.cmd + " ip-address "+ ipvm.value;
} else {
return "no "+this.cmd + " ip-address "+oldval[0];
}
}
}
break;
case "porttext":
var portvm=document.getElementsByName(this.name)[0];
if (portvm) {
var oldval=this.oval.split(":");
if (portvm.value!=oldval[1]) {
if (portvm.value!="") {
return this.cmd + " port "+ portvm.value;
} else {
return "no "+this.cmd + " port "+oldval[1];
}
}
}
break;
}
}
return null;
}
this.firewallAttackMultiFieldCommand = function (fwset) {
var vm = document.getElementsByName(this.name)[0];
var selectfld = document.getElementsByName(this.name+"_option")[0];
var fieldname = selectfld.name;
var keyname;
if (fieldname === 'arpattacks1_option') {
keyname = 'rlcp_monitorarpattack';
} else if (fieldname === 'gratarpattacks1_option'){
keyname = 'rlcp_monitorgratarpattack';
}
var selectfldOldVal;
if(fwset[keyname].flag) {
selectfldOldVal = 'drop';
if(fwset[keyname+'blacklist'].flag) {
selectfldOldVal = 'blacklist';
}
}
if (vm!=null && (vm.value!=this.oval || selectfldOldVal != selectfld.value)) {
if (selectfldOldVal && !selectfld.selectedIndex) {
return "no "+this.cmd + " " + fwset[keyname].rate;
} else if(selectfld.selectedIndex){
return this.cmd+" " + vm.value + " " + selectfld.value;
}
}
return null;
}
}
this.commands = new Array();
parmObjs=[];
parmObjs["ping1"]=new ParmObj("ping1", "inttext", new Array(1, 16384), this.fwset[0].pingattackrate, "Ping attack rate", "firewall attack-rate ping");
parmObjs["ping2"]=new ParmObj("ping2", "inttext", new Array(1, 16384), this.fwset[1].pingattackrate, "Ping attack rate", "ipv6 firewall attack-rate ping");
parmObjs["tcpsyn1"]=new ParmObj("tcpsyn1", "inttext", new Array(1, 16384), this.fwset[0].tcpsynrate, "TCP SYNC attack rate", "firewall attack-rate tcp-syn");
parmObjs["tcpsyn2"]=new ParmObj("tcpsyn2", "inttext", new Array(1, 16384), this.fwset[1].tcpsynrate, "TCP SYNC attack rate", "ipv6 firewall attack-rate tcp-syn");
parmObjs["session1"]=new ParmObj("session1", "inttext", new Array(1, 16384), this.fwset[0].sessionrate, "IP Session attack rate", "firewall attack-rate session");
parmObjs["session2"]=new ParmObj("session2", "inttext", new Array(1, 16384), this.fwset[1].sessionrate, "IP Session attack rate", "ipv6 firewall attack-rate session");
parmObjs["arpattacks1"]=new ParmObj("arpattacks1", "inttext", new Array(1, 16384), this.fwset[0].rlcp_monitorarpattack["rate"], "ARP attack rate", "firewall attack-rate arp");
parmObjs["cpattacks1"]=new ParmObj("cpattacks1", "inttext2", new Array(1, 16384), this.fwset[0].rlcp_monitorcpattack["rate"], "CP attack rate", "firewall attack-rate cp");
parmObjs["gratarpattacks1"]=new ParmObj("gratarpattacks1", "inttext", new Array(1, 16384), this.fwset[0].rlcp_monitorgratarpattack["rate"], "Gratuitous ARP attack rate", "firewall attack-rate grat-arp");
parmObjs["denybridging1"]=new ParmObj("denybridging1", "checkbox", null, this.fwset[0].denybridging, "", "firewall deny-inter-user-bridging");
parmObjs["denytraffic1"]=new ParmObj("denytraffic1", "checkbox", null, this.fwset[0].denytraffic, "", "firewall deny-inter-user-traffic");
parmObjs["denyrouting1"]=new ParmObj("denyrouting1", "checkbox", null, this.fwset[0].denyrouting, "", "firewall deny-source-routing");
parmObjs["denybridging2"]=new ParmObj("denybridging2", "checkbox", null, this.fwset[1].denybridging, "", "ipv6 firewall deny-inter-user-bridging");
parmObjs["dropfragments1"]=new ParmObj("dropfragments1", "checkbox", null, this.fwset[0].dropfragments, "", "firewall drop-ip-fragments");
parmObjs["dropfragments2"]=new ParmObj("dropfragments2", "checkbox", null, this.fwset[1].dropfragments, "", "ipv6 firewall drop-ip-fragments");
parmObjs["tcphandshake1"]=new ParmObj("tcphandshake1", "checkbox", null, this.fwset[0].tcphandshake, "", "firewall enforce-tcp-handshake");
parmObjs["tcphandshake2"]=new ParmObj("tcphandshake2", "checkbox", null, this.fwset[1].tcphandshake, "", "ipv6 firewall enforce-tcp-handshake");
parmObjs["ipspoofing1"]=new ParmObj("ipspoofing1", "checkbox", null, this.fwset[0].ipspoofing, "", "firewall prohibit-ip-spoofing");
parmObjs["ipspoofing2"]=new ParmObj("ipspoofing2", "checkbox", null, this.fwset[1].ipspoofing, "", "ipv6 firewall prohibit-ip-spoofing");
parmObjs["rstreplay1"]=new ParmObj("rstreplay1", "checkbox", null, this.fwset[0].rstreplay, "", "firewall prohibit-rst-replay");
parmObjs["rstreplay2"]=new ParmObj("rstreplay2", "checkbox", null, this.fwset[1].rstreplay, "", "ipv6 firewall prohibit-rst-replay");
parmObjs["icmperrors1"]=new ParmObj("icmperrors1", "checkbox", null, this.fwset[0].icmperrors, "", "firewall log-icmp-error");
parmObjs["disablesip1"]=new ParmObj("disablesip1", "rcheckbox", null, this.fwset[0].disablesip, "", "firewall disable-stateful-sip-processing");
parmObjs["trinat1"]=new ParmObj("trinat1", "checkbox", null, this.fwset[0].trinat, "", "firewall allow-tri-session");
parmObjs["amsdu1"]=new ParmObj("amsdu1", "checkbox", null, this.fwset[0].amsdu, "", "firewall amsdu");
parmObjs["sessmirror1-ip"]=new ParmObj("sessmirror1-ip", "iptext", null, this.fwset[0].mirrordest, "Session Mirror Destination", "firewall session-mirror-destination");
parmObjs["sessmirror1-port"]=new ParmObj("sessmirror1-port", "porttext", null, this.fwset[0].mirrordest, "Session Mirror Destination", "firewall session-mirror-destination");
parmObjs["sessmirror2-ip"]=new ParmObj("sessmirror2-ip", "iptext", null, this.fwset[1].mirrordest, "Session Mirror Destination", "ipv6 firewall session-mirror-destination");
parmObjs["sessmirror2-port"]=new ParmObj("sessmirror2-port", "porttext", null, this.fwset[1].mirrordest, "Session Mirror Destination", "ipv6 firewall session-mirror-destination");
parmObjs["sessidleto1"]=new ParmObj("sessidleto1", "inttext", new Array(16, 300), this.fwset[0].sessidleto, "Session Idle Timeout", "firewall session-idle-timeout");
parmObjs["sessidleto2"]=new ParmObj("sessidleto2", "inttext", new Array(16, 300), this.fwset[1].sessidleto, "Session Idle Timeout", "ipv6 firewall session-idle-timeout");
parmObjs["disftpserver1"]=new ParmObj("disftpserver1", "checkbox", null, this.fwset[0].disftpserver, "", "firewall disable-ftp-server");
parmObjs["grecallid1"]=new ParmObj("grecallid1", "checkbox", null, this.fwset[0].grecallid, "", "firewall gre-call-id-processing");
parmObjs["ppktlog1"]=new ParmObj("ppktlog1", "checkbox", null, this.fwset[0].ppktlog, "", "firewall enable-per-packet-logging");
parmObjs["ppktlog2"]=new ParmObj("ppktlog2", "checkbox", null, this.fwset[1].ppktlog, "", "ipv6 firewall enable-per-packet-logging");
parmObjs["arpspoofing1"]=new ParmObj("arpspoofing1", "checkbox", null, this.fwset[0].arpspoofing, "", "firewall prohibit-arp-spoofing");
parmObjs["preventdhcpexhaustion1"]=new ParmObj("preventdhcpexhaustion1", "checkbox", null, this.fwset[0].preventdhcpexhaustion, "", "firewall prevent-dhcp-exhaustion");
parmObjs["wmmcontent1"]=new ParmObj("wmmcontent1", "checkbox", null, this.fwset[0].wmmcontent, "", "firewall voip-wmm-content-enforcement");
parmObjs["sessionvoip1"]=new ParmObj("sessionvoip1", "inttext", new Array(16, 300), this.fwset[0].sessionvoip, "", "firewall session-voip-timeout");
parmObjs["disablestateful1"]=new ParmObj("disablestateful1", "rcheckbox", null, this.fwset[0].disablestateful, "", "firewall disable-stateful-h323-processing");
parmObjs["disablestatefulsccp1"]=new ParmObj("disablestatefulsccp1", "rcheckbox", null, this.fwset[0].disablestatefulsccp, "", "firewall disable-stateful-sccp-processing");
parmObjs["allowlocalsubs1"]=new ParmObj("allowlocalsubs1", "checkbox", null, this.fwset[0].allowlocalsubs, "", "firewall local-valid-users");
parmObjs["sessionmirroripsec1"]=new ParmObj("sessionmirroripsec1", "checkbox", null, this.fwset[0].sessionmirroripsec, "", "firewall session-mirror-ipsec");
parmObjs["sessiontunnelfib1"]=new ParmObj("sessiontunnelfib1", "checkbox", null, this.fwset[0].sessiontunnelfib, "", "firewall session-tunnel-fib");
parmObjs["hospitality1"]=new ParmObj("hospitality1", "checkbox", null, this.fwset[0].hospitality, "", "firewall public-access");
parmObjs["shapemcast1"]=new ParmObj("shapemcast1", "checkbox", null, this.fwset[0].mcast, "", "firewall shape-mcast");
parmObjs["disablevocera1"]=new ParmObj("disablevocera1", "rcheckbox", null, this.fwset[0].disablevocera, "", "firewall disable-stateful-vocera-processing");
parmObjs["disableua1"]=new ParmObj("disableua1", "rcheckbox", null, this.fwset[0].disableua, "", "firewall disable-stateful-ua-processing");
parmObjs["traffic1"]=new ParmObj("traffic1", "checkbox", null, this.fwset[0].traffic, "", "firewall bwcontracts-subnet-broadcast");
parmObjs["tcpsequence1"]=new ParmObj("tcpsequence1", "checkbox", null, this.fwset[0].tcpsequence, "", "firewall enforce-tcp-sequence");
parmObjs["ipv6en2"]=new ParmObj("ipv6en2", "checkbox", null, this.fwset[1].ipv6en, "", "ipv6 enable");
parmObjs["ipv6proxyRa2"]=new ParmObj("ipv6ProxyRa2", "checkbox", null, this.fwset[1].ipv6ProxyRa, "", "ipv6 proxy-ra");
parmObjs["dSSipsPrses1"]=new ParmObj("dSSipsPrses1", "rcheckbox", null, this.fwset[0].dSSipsPrses, "", "firewall disable-stateful-sips-processing");
parmObjs["u_ucast_traffic1"]=new ParmObj("u_ucast_traffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_u_ucast_traffic["rate"], "CP untrusted ucast traffic", "firewall cp-bandwidth-contract untrusted-ucast");
parmObjs["u_mcast_traffic1"]=new ParmObj("u_mcast_traffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_u_mcast_traffic["rate"], "CP untrusted mcast traffic", "firewall cp-bandwidth-contract untrusted-mcast");
parmObjs["t_ucast_traffic1"]=new ParmObj("t_ucast_traffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_t_ucast_traffic["rate"], "CP trusted ucast traffic", "firewall cp-bandwidth-contract trusted-ucast");
parmObjs["t_mcast_traffic1"]=new ParmObj("t_mcast_traffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_t_mcast_traffic["rate"], "CP trusted mcast traffic", "firewall cp-bandwidth-contract trusted-mcast");
parmObjs["cp_route_traffic1"]=new ParmObj("cp_route_traffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_cproutetraffic["rate"], "CP route traffic", "firewall cp-bandwidth-contract route");
parmObjs["sessionmirrortraffic1"]=new ParmObj("sessionmirrortraffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_sessionmirrortraffic["rate"], "CP session mirror traffic", "firewall cp-bandwidth-contract sessmirr");
parmObjs["authprocesstraffic1"]=new ParmObj("authprocesstraffic1", "inttext", new Array(1, 65535), this.fwset[0].rlcp_authprocesstraffic["rate"], "CP auth process traffic", "firewall cp-bandwidth-contract auth");
if(!this.noJumboMtu){
if(document.getElementsByName("jumboframes1mtu")[0].value != "")
parmObjs["jumboframes1mtu"]=new ParmObj("jumboframes1mtu", "inttext",  new Array(1789, 9216), this.fwset[0].jumboframesmtu, "", "firewall jumbo mtu");
else
parmObjs["jumboframes1"]=new ParmObj("jumboframes1", "checkbox", null, this.fwset[0].jumboframes, "", "firewall jumbo");
}
parmObjs["dpi"]=new ParmObj("dpi", "checkbox", null, this.fwset[0].dpi, "", "firewall dpi");
parmObjs["webcc"]=new ParmObj("webcc", "checkbox", null, this.fwset[0].webcc, "", "firewall web-cc");
parmObjs["webccCache"]=new ParmObj("webccCache", "checkbox", null, this.fwset[0].webccCache, "", "firewall web-cc-cache-miss-drop");
parmObjs["ipClass"] = new ParmObj("ipClass", "checkbox", null, this.fwset[0].ipClass, "", "firewall ip-classification");
parmObjs["block_redirect_url"] = new ParmObj("block_redirect_url", "url", null, this.fwset[0].block_redirect_url["url"], "", "block-redirect-url");
parmObjs["ipsecMgmtFrames"]=new ParmObj("ipsecMgmtFrames", "checkbox", null, this.fwset[0].ipsecMgmtFrames, "", "firewall ipsec-mark-mgmt-frames");
parmObjs["fwVisibility"]=new ParmObj("fwVisibility", "checkbox", null, this.fwset[0].fwVisibility, "", "firewall-visibility");
parmObjs["fwVisibility_blk_session"]=new ParmObj("fwVisibility_blk_session", "checkbox", null, this.fwset[0].fwVisibility_blk_session, "", "firewall-visibility-blk-session");
parmObjs["wirelessaging"]=new ParmObj("wirelessaging", "checkbox", null, this.fwset[0].wirelessaging, "", "firewall wireless-bridge-aging");
for (var key in parmObjs) {
if(key === "arpattacks1" || key === "gratarpattacks1") {
if(!parmObjs[key].firewallAttackMultiFieldValidate()) {
return;
}
}
else if(!parmObjs[key].validate()) {
return;
}
}
for (var key in parmObjs) {
var cmd;
if(key === "arpattacks1" || key === "gratarpattacks1") {
cmd = parmObjs[key].firewallAttackMultiFieldCommand(this.fwset[0], key);
} else {
cmd = parmObjs[key].command();
}
if (cmd!=null) {
this.commands[this.commands.length] = cmd;
}
}
}
this.getResult = function(res,clr)
{
var tableHTML = "";
tableHTML += "<table>";
tableHTML +="<tr><td><font color='"+clr+"'>"+res+"</font>";
tableHTML +="</td></tr></table>";
var result = document.getElementById('result');
result.innerHTML=tableHTML;
}
this.ToggleCommands = function(srcElt) {
elt=document.getElementById('commands');
if(elt.style.display=='block')
{
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else
{
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = "";
var tableHTML = "";
tableHTML += "<table>"
tableHTML += "<tr><td>";
GlobalFirewallPolicies.viewcommands();
for (var n = 0; n < this.commands.length; n++)
{
tableHTML += this.commands[n]+"<br>";
}
}
tableHTML += "</td></tr>";
tableHTML +="</table>";
elt.innerHTML = tableHTML;
}
}
GlobalFirewallPolicies = new GlobalFirewallPolicies ();
function whitelist_acls() {
this.listener  = "CpFirewall";
this.init_flag = true;
this.wdata     = null;
this.cmds = {"show":"show firewall-cp", "showint":"show firewall-cp internal",
"cfg":"<ipversion> <action> <srcip> <srcmask> proto <protocol> [[ports <sport> <lport>]@ [bandwidth-contract <name>]@]#",
"subcmd":"firewall cp"};
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
var key = "", xDoc=null, tmpdata=null, __internal=false;
this.wdata = new Array();
for(key in this.cmds) {
if(!key.match("show")) continue;
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.cmds[key]);
if(xDoc) {
__internal = (key == "showint") ? true : false;
this.data = WebUtil.parseCliTable(xDoc);
cdata = this.convertToWdata(this.data[0].rows, __internal);
this.wdata = this.wdata.concat(cdata);
}
}
this.init_flag = false;
}
this.is_referenced = function(nm) {
if(this.wdata == null) {
this.init(true);
}
var ix=0, c_name="";
for(ix=0; ix<this.wdata.length; ix++) {
c_name = this.wdata[ix]["data"][5];
if(c_name && c_name == nm) {
return true;
}
}
return false;
}
this.convertToWdata = function(rows, __is_int) {
var ix=0, rd=new Array();
var flag = {"add":false, "edit":false, "del":false, "int":__is_int};
for(ix=0; ix<rows.length; ix++) {
rd[rd.length] = {"data":rows[ix], "flag":flag};
}
return rd;
}
this.constructTable = function() {
var i, j, out = "";
var header = this.data[0].th, rows = this.wdata;
out = "<table class='datatable zebrastrip'><tbody>";
for(i=0; i<header.length; i++) {
out += "<th>"+header[i]+"</th>";
}
out += "<th>Action</th>";
for(i=0; i<rows.length; i++) {
out += "<tr>";
if(rows[i]["flag"]["del"] == true) continue;
for(j=0; j<header.length; j++) {
out += "<td>";
out += rows[i]["data"][this.data[0].thixs[header[j]]];
out += "</td>";
}
out += "<td><input type='button' class='button' value=' Edit ' onClick='"+this.listener+".showForm("+i+")' />";
if(rows[i]["flag"]["int"] == false) {
out += "&nbsp;<input type='button' class='button' value=' Delete ' onClick='"+this.listener+".delEntry("+i+")' />";
}
out += "</tr>";
}
out += "</tbody></table>";
out += "<div id='cpf_add'>";
out += "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
out += "</div>";
return out;
}
this.onclickCpfSrc = function() {
var target = document.getElementsByName("cpf_src")[0];
var srcip = document.getElementById("cpf_srcipdiv");
var srcmask = document.getElementById("cpf_srcmaskdiv");
if (target.value == "ipmask") {
srcip.style.display="";
srcmask.style.display="";
} else if (target.value == "host") {
srcip.style.display="";
srcmask.style.display="none";
} else {
srcip.style.display="none";
srcmask.style.display="none";
}
}
this.onclickIPVer = function() {
var vm = document.getElementsByName("cpf_ipversion")[0];
var target = document.getElementById("lblIPProtocol");
target.innerHTML = (vm.value == 'ipv6') ? "IP Protocol Number (0-254) or IP Procotol" : "IP Protocol Number (1-255) or IP Procotol";
}
this.onclickCpfProto = function() {
var vm = document.getElementsByName("cpf_protoname")[0];
vm.selectedIndex=-1;
vm = document.getElementsByName("cpf_sport")[0];
vm.disabled= false;
vm = document.getElementsByName("cpf_eport")[0];
vm.disabled= false;
}
this.onchangeCpfProtoname = function() {
var vm = document.getElementsByName("cpf_proto")[0];
vm.value="";
vm = document.getElementsByName("cpf_sport")[0];
vm.value="";
vm.disabled= true;
vm = document.getElementsByName("cpf_eport")[0];
vm.value="";
vm.disabled= true;
}
this.maskToPrefixLen = function (mask) {
var plen = 0;
if(mask){
var strmask = mask.replace(/:/g,"");
if (strmask.length > 12) {
plen += this.maskToPrefixLen(strmask.substr(12));
strmask = strmask.substr(0,12);
}
plen += parseInt("0x"+strmask).toString(2).match(/1/g).length;
}
return plen;
}
this.prefixLenToMask = function (len) {
var mask="";
var colon=0;
var ffff = Math.floor(len/16);
for (var i=0 ; i<ffff; i++) {
mask+= "ffff";
if (mask.length>0) {
mask+= ":";
colon++;
}
}
var f = Math.floor((len%16)/4);
var zerocount = 4;
if (f>0) {
for (var i=0 ; i<f; i++) {
mask+= "f";
zerocount--;
}
}
var r = (len%4);
if(r== 1 || r==2 || r==3){
zerocount--;
}
switch(r){
case 1:
mask+='8';
break;
case 2:
mask+='c';
break;
case 3:
mask+='e';
break;
}
if(zerocount!=4){
for(var count = 0 ;count<zerocount;count++){
mask+='0';
}
}
else{
mask = mask.substr(0,mask.length-1);
colon--;
}
if(colon < 7){
for (var i=colon,j=0; i<=7&&j<2; i++,j++) {
mask+=":";
}
}
return mask;
}
this.showForm = function(ix) {
var __modify = (ix != null) ? true : false;
var __data = null, __internal = false;
if(__modify) {
__data = this.wdata[ix]["data"];
__internal = this.wdata[ix]["flag"]["int"];
}
var __bwix=0, __bw_contract = CpBwContract.getItems();
var str = "", vm = document.getElementById('cpf_add');
str = "<br /><div id='containerheader'><h3>";
str += __modify ? "Edit Protocol \""+__data[0]+"\"" : "Add New Protocol";
str += "</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell' width='300'>Action</td>";
str += "<td><select name='cpf_action'>";
str += "<option value='Deny'>Deny</option>";
str += "<option value='Permit'>Permit</option>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>IP Version</td>";
str += "<td><select name='cpf_ipversion' onclick='CpFirewall.onclickIPVer()'>";
str += "<option value='ipv4'>IPv4</option>";
str += "<option value='ipv6'>IPv6</option>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>Source</td>";
str += "<td><div style='float: left'><select name='cpf_src' onclick='CpFirewall.onclickCpfSrc()'>";
str += "<option value='ipmask'>IP/Mask</option>";
str += "<option value='any'>Any</option>";
str += "<option value='host'>Host</option>";
str += "</select></div>";
str += "<div id='cpf_srcipdiv' style='float: left'>";
str += "&nbsp;&nbsp;<input type='text' name='cpf_srcip' value='' />";
str += "</div>";
str += "<div id='cpf_srcmaskdiv' style='float: left'>";
str += "&nbsp;/&nbsp;";
str += "<input type='text' name='cpf_srcmask' value='' />";
str += "</div>";
str += "</td></tr>";
str += "<tr><td class='labelcell' id='lblIPProtocol'>IP Protocol Number (1-255) or IP Procotol</td>";
str += "<td><input type='text' name='cpf_proto' value='' onclick='CpFirewall.onclickCpfProto()'/>&nbsp;or&nbsp;<select name='cpf_protoname' onchange='CpFirewall.onchangeCpfProtoname()'>";
str += "<option value=''>&nbsp;</option>";
str += "<option value='ftp'>ftp</option>";
str += "<option value='http'>http</option>";
str += "<option value='https'>https</option>";
str += "<option value='icmp'>icmp</option>";
str += "<option value='snmp'>snmp</option>";
str += "<option value='ssh'>ssh</option>";
str += "<option value='telnet'>telnet</option>";
str += "<option value='tftp'>tftp</option>";
str += "</select></td></tr>";
str += "<tr><td class='labelcell'>Starting Ports (1-65535)</td>";
str += "<td><input type='text' name='cpf_sport' value='' /></td></tr>";
str += "<tr><td class='labelcell'>End Port (1-65535)</td>";
str += "<td><input type='text' name='cpf_eport' value='' /></td></tr>";
str += "<tr><td class='labelcell'>White list Bandwidth Contract</td>";
str += "<td><select name='cpf_name'>";
str += "<option value=''>--NONE--</option>";
for(__bwix=0; __bwix < __bw_contract.length; __bwix++) {
str += "<option value='"+__bw_contract[__bwix][0]+"'>"+__bw_contract[__bwix][0]+"</option>";
}
str += "</select>";
str += "</td></tr>";
str += "<tr><td colspan='2' align='middle'>";
str += "<input type='button' class='button' value=' Done ' onClick='"+this.listener;
str += ".cpfFormAction("+(__modify ? ix : "")+")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='"+this.listener+".hideForm()' /></td></tr>";
str += "</tbody></table>";
if(vm) {
vm.innerHTML = str;
vm.style.display = "";
if(__modify) {
this.populateProtoValues(ix);
this.setFieldsAvailability(__modify);
}
} else {
return str;
}
}
this.setFieldsAvailability = function(__mod) {
var ix=0, __vm=null, lists=new Array("action", "ipversion", "src", "srcip", "srcmask", "proto", "protoname", "sport", "eport");
for(ix=0; ix<lists.length; ix++) {
__vm = document.getElementsByName("cpf_"+lists[ix])[0];
if(__vm) {
__vm.disabled = __mod;
}
}
return;
}
this.hideForm = function() {
var vm = document.getElementById("cpf_add");
var str = "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
if(vm) {
vm.innerHTML = str;
}
}
this.getFormData = function() {
var ix=0, __vm=null, rdata=new Array();
var lists=new Array("action", "ipversion", "srcip", "srcmask", "proto", "sport", "eport", "name");
for(ix=0; ix<lists.length; ix++) {
__vm = document.getElementsByName("cpf_"+lists[ix])[0];
if(__vm) {
switch(lists[ix]) {
case "action": rdata[6] = __vm.options[__vm.selectedIndex].value; break;
case "ipversion": rdata[0] = __vm.value; break;
case "srcip": rdata[1] = __vm.value; break;
case "srcmask": rdata[2] = __vm.value; break;
case "proto": rdata[3] = __vm.value; break;
case "sport": rdata[4] = __vm.value; break;
case "eport": rdata[5] = __vm.value; break;
case "name": rdata[8] = __vm.options[__vm.selectedIndex].value; break;
}
}
}
rdata[7] = "";
return rdata;
}
this.cpfFormAction = function(ix) {
var __modify = (ix != null) ? true : false;
var vres = this.validate();
if(vres.flag == false) {
alert(vres.msg);
vres.ref.select();
return;
}
if(!__modify && this.isDuplicate(vres.data)) {
return;
}
if(!__modify) {
tflag = this.setFlag(-1, "add");
this.wdata[this.wdata.length] = {"data":vres.data, "flag":tflag};
} else {
tflag = this.setFlag(ix, "edit");
var oi=0, odata = this.wdata[ix]["data"];
for(oi=0; oi<odata.length; oi++) {
if(odata[oi] != vres.data[oi]) {
this.wdata[ix] = {"data":vres.data, "flag":tflag};
break;
}
}
}
this.show();
}
this.setFlag = function(ix, action) {
var tmpflag = null, tflag = {};
if(action == "add") {
tflag = {"add":true, "edit":false, "del":false, "int":false};
} else if(action == "edit") {
tmpflag = this.wdata[ix]["flag"];
if(tmpflag["del"] != true) {
tflag = tmpflag;
if(tmpflag["add"] != true) {
tflag = {"add":false, "edit":true, "del":false, "int":tmpflag.int};
}
}
} else if(action == "del") {
tmpflag = this.wdata[ix]["flag"];
if(tmpflag["add"] == true) {
tflag = null;
} else {
tflag = {"add":false, "edit":false, "del":true, "int":tmpflag.int};
}
}
return tflag;
}
this.delEntry = function(ix) {
if(ix == null) return;
var o = this.wdata[ix]["data"];
var tflag = null, delstr = o[3] + " (Source: " + o[1] + " Ports: "+o[4];
if(o[2].length > 0) {
delstr += "-"+o[5];
}
delstr += ")";
if(this.wdata[ix]["flag"]["int"] == true) {
alert("Error: cannot delete pre-defined white list ACLs");
return;
}
if(!confirm("Are you sure you want to delete Protocol "+delstr+"?")) return;
tflag = this.setFlag(ix, "del");
if(tflag == null) {
this.wdata.splice(ix, 1);
} else {
this.wdata[ix]["flag"] = tflag;
this.apply(this.buildCommands(false,ix));
this.wdata[ix]["flag"]["del"]=false;
}
}
this.validate = function() {
var retmsg = {"flag":true, "msg":""};
var tmpdata=new Array(), msg = "Please provide a valid integer value";
var ix=0, key="", vm=null, lists = new Array("ipversion", "srcip", "srcmask",  "proto", "sport", "eport","action", "dummy", "name");
var skipport = false, sport=0, ipv6=null;
for(ix=0; ix<lists.length; ix++) {
key = lists[ix];
if (key == "srcip" || key == "srcmask") {
var val = "";
vm = document.getElementsByName("cpf_src")[0];
if (vm.value=="ipmask" || vm.value=="host") {
var ipver = document.getElementsByName("cpf_ipversion")[0];
if (ipver.value == "ipv4") {
var src=vm.value;
if (key == "srcip") {
vm = document.getElementsByName("cpf_srcip")[0];
var msg = WebUtil.validateIPv4(vm.value);
if (msg) {
return {"flag":false, "msg":msg, "ref":vm};
}
val = vm.value;
} else {
if (src == "ipmask") {
vm = document.getElementsByName("cpf_srcmask")[0];
var msg = WebUtil.validateMask(vm.value);
if (msg) {
return {"flag":false, "msg":msg, "ref":vm};
}
val = vm.value;
}
}
} else {
var src=vm.value;
if (key == "srcip") {
vm = document.getElementsByName("cpf_srcip")[0];
var msg = WebUtil.validateIPv6(vm.value);
if (msg) {
return {"flag":false, "msg":msg, "ref":vm};
}
val = vm.value;
ipv6 = vm.value;
} else {
if (src == "ipmask") {
vm = document.getElementsByName("cpf_srcmask")[0];
var msg = WebUtil.validateIpv6Prefix(ipv6+"/"+vm.value);
if (msg) {
return {"flag":false, "msg":msg, "ref":vm};
}
val = this.prefixLenToMask(vm.value);
}
}
}
} else {
if (key == "srcip") {
val = vm.value;
} else {
val = "";
}
}
tmpdata.push(val);
} else if (key == "dummy") {
tmpdata.push("");
} else if (key == "proto") {
vm = document.getElementsByName("cpf_"+key)[0];
if (vm.value.length == 0) {
var vm1 = document.getElementsByName("cpf_protoname")[0];
if (vm1.value == "") {
return {"flag":false, "msg":"Invalid protocol. Either provide protocol number or select a protocol from list", "ref":vm};
}
tmpdata.push(vm1.value);
skipport = true;
} else {
var ipver = document.getElementsByName("cpf_ipversion")[0];
if (ipver.value == "ipv4" && (parseInt(vm.value) > 255 || parseInt(vm.value) < 1)) {
retmsg["flag"] = false;
retmsg["msg"] = "Protocol number range: 1-255";
retmsg["ref"] = vm;
return retmsg;
} else if (ipver.value == "ipv6" && (parseInt(vm.value) > 254 || parseInt(vm.value) < 0)) {
retmsg["flag"] = false;
retmsg["msg"] = "Protocol number range: 0-254";
retmsg["ref"] = vm;
return retmsg;
}
tmpdata.push(vm.value);
skipport = false;
}
} else if(!skipport && (key == "sport" || key == "eport")) {
vm = document.getElementsByName("cpf_"+key)[0];
if(vm.value.length == 0 || !vm.value.match(/^[0-9]+$/)) {
retmsg["flag"] = false;
retmsg["msg"] = msg;
retmsg["ref"] = vm;
break;
} else if(parseInt(vm.value) > 65535 || parseInt(vm.value) < 1) {
retmsg["flag"] = false;
retmsg["msg"] = "Port number range: 1-65535";
retmsg["ref"] = vm;
break;
} else if(key == "sport") {
sport = parseInt(vm.value);
} else if(key == "eport" && (parseInt(vm.value) < sport)){
retmsg["flag"] = false;
retmsg["msg"] = "End Port number should be larger or equal than Starting Port number.";
retmsg["ref"] = vm;
}
tmpdata.push(vm.value);
} else {
vm = document.getElementsByName("cpf_"+key)[0];
tmpdata.push(vm.value);
}
}
retmsg["data"] = tmpdata;
return retmsg;
}
this.isDuplicate = function(o) {
var i=0, rows = this.wdata;
for(i=0; i<rows.length; i++) {
var d = rows[i];
if(o[1] == d["data"][0] && o[2] == d["data"][1] && o[3] == d["data"][2] &&
o[0] == d["data"][3].toLowerCase() && (d["flag"]["del"] == false)) {
alert("Duplicate protocol already exists");
return true;
}
}
return false;
}
this.populateProtoValues = function(ix) {
var lists = new Array("cpf_ipversion", "cpf_srcip", "cpf_srcmask", "cpf_action", "cpf_proto", "cpf_sport", "cpf_eport", "cpf_name");
var __vm  = null, __ix=0, wdata = this.wdata[ix]["data"], __six;
var src = "any", ipversion = "ipv4";
for(__ix=0; __ix<lists.length; __ix++) {
__vm = document.getElementsByName(lists[__ix])[0];
if(__vm) {
if(lists[__ix] == "cpf_action") {
__six = WebUtil.getSelectIx(__vm, wdata[6]);
__vm.selectedIndex = __six;
} else if(lists[__ix] == "cpf_name") {
__six = WebUtil.getSelectIx(__vm, wdata[8]);
__vm.selectedIndex = __six;
} else if(lists[__ix] == "cpf_ipversion") {
__six = WebUtil.getSelectIx(__vm, wdata[0]);
__vm.selectedIndex = __six;
ipversion = wdata[0];
} else {
switch(lists[__ix]) {
case "cpf_srcip":
__vm.value = JsspCore.trim(wdata[1]);
if (__vm.value != "any")
src = "host";
break;
case "cpf_srcmask":
if (ipversion == "ipv6" && wdata[2] != "" )
__vm.value = this.maskToPrefixLen(JsspCore.trim(wdata[2]));
else
__vm.value = JsspCore.trim(wdata[2]);
if (src != "any" && __vm.value != "" )
src = "ipmask";
break;
case "cpf_proto":
if (isNaN(JsspCore.trim(wdata[3]))) {
__vm.value = "";
__vm = document.getElementsByName("cpf_protoname")[0];
__six = WebUtil.getSelectIx(__vm, JsspCore.trim(wdata[3]));
__vm.selectedIndex = __six;
} else {
__vm.value = JsspCore.trim(wdata[3]);
}
break;
case "cpf_sport":
__vm.value = JsspCore.trim(wdata[4]);
break;
case "cpf_eport":
__vm.value = JsspCore.trim(wdata[5]);
break;
default:
;
break;
}
}
}
}
__vm = document.getElementsByName("cpf_src")[0];
__six = WebUtil.getSelectIx(__vm, src);
__vm.selectedIndex = __six;
this.onclickCpfSrc()
}
this.getCfgData = function() {
var ix=0, wdata = null, wflag = null, rdata=new Array(), tmp={};
for(ix=0; ix<this.wdata.length; ix++) {
wdata = this.wdata[ix]["data"];
wflag = this.wdata[ix]["flag"];
if(wflag["add"] || wflag["edit"]) {
tmp = {"action":wdata[6].toLowerCase(),
"ipversion":wdata[0],
"srcip":wdata[1],
"srcmask":wdata[2],
"protocol":wdata[3]};
if(tmp["srcmask"].length==0 && tmp["srcip"]!="any") {
tmp["srcip"]="host "+tmp["srcip"];
}
if(wdata[4].length > 0) {
tmp["sport"] = wdata[4];
}
if(wdata[5].length > 0) {
tmp["lport"] = wdata[5];
}
if(wdata[8].length > 0) {
tmp["name"] = "\""+wdata[8]+"\"";
}
if(tmp["ipversion"] == "ipv6" && tmp["protocol"] == "icmp") {
tmp["protocol"] = "icmpv6";
}
rdata.push({"data":tmp, "flag":wflag});
} else if(wflag["del"]) {
tmp = {"action":wdata[6].toLowerCase(),
"ipversion":wdata[0],
"srcip":wdata[1],
"srcmask":JsspCore.trim(wdata[2]),
"protocol":wdata[3],
"sport":wdata[4],
"lport":wdata[5]};
if(tmp["srcmask"].length==0 && tmp["srcip"]!="any") {
tmp["srcip"]="host "+tmp["srcip"];
}
if(tmp["ipversion"]=="ipv6" && tmp["srcmask"].length > 0) {
tmp["srcmask"] = this.maskToPrefixLen(wdata[2]);
}
rdata.push({"data":tmp, "flag":wflag});
}
}
return rdata;
}
this.buildCommands = function(__is_view,del_ix) {
var _ix=0, __data = new Array(), __g_cmd = new Array();
var __cmd = WebUtil.tokenizeCLIcmd(this.cmds["cfg"]);
var __wspace = "&nbsp;&nbsp;&nbsp;&nbsp;";
__data = this.getCfgData(del_ix);
for(_ix=0; _ix<__data.length; _ix++) {
var tmpcmd = WebUtil.generateCmd(__cmd, __data[_ix]["data"], __data[_ix]["flag"]["del"]);
if(tmpcmd.length > 0) {
mcmd = tmpcmd.match(new RegExp("^(.*)ipv6 (.*) ([0-9a-f].*) ([0-9a-f].*) proto (.*)$"));
if (mcmd) {
if(mcmd[4].match(/:/g))
mcmd[4]=this.maskToPrefixLen(mcmd[4]);
tmpcmd = mcmd[1]+"ipv6 "+mcmd[2]+" "+mcmd[3]+"/"+mcmd[4]+" proto "+mcmd[5];
}
if(__g_cmd.length == 0 && __is_view) {
__g_cmd.push(this.cmds["subcmd"]);
}
if(__is_view) {
__g_cmd.push(__wspace + tmpcmd);
} else {
__g_cmd.push(this.cmds["subcmd"] + " " + tmpcmd);
}
}
}
return __g_cmd;
}
this.toggleCommands = function( srcElem ) {
var cmdDiv = document.getElementById('commands');
var resDiv = document.getElementById("result");
resDiv.innerHTML = "&nbsp;";
if( cmdDiv.style.display == "block" ) {
cmdDiv.style.display = "none";
srcElem.innerHTML = "View Commands";
} else {
var cmd_str="", j, cmds = this.buildCommands(true);
for(j=0; j<cmds.length; j++) {
cmd_str += cmds[j] + "<br />";
}
if(cmds.length == 0) {
cmd_str = WebUtil.noChangeMsg;
}
cmdDiv.innerHTML = cmd_str;
cmdDiv.style.display = 'block';
srcElem.innerHTML = "Hide Commands";
}
}
this.apply = function(tmpcmd) {
var xDoc=null, node=null, msg="", errmsg=new Array(), i=0, cmd = this.buildCommands();
if(tmpcmd){
cmd=[];
cmd.push(tmpcmd);
}
for(i=0; i<cmd.length; i++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd[i]);
node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(node) {
if((msg = WebUtil.isError(node))) {
if(msg.length > 0) {
msg = "<font color='red'>"+msg+"</font>";
break;
}
}
}
}
if(!msg || msg.length == 0) {
msg = "<font color='blue'>Configuration Updated Successfully</font>";
this.show(msg, true);
}
else
this.show(msg);
return;
}
this.populateText = function() {
var txt = oem_shortname+" recommends that the following whitelist ACL's should NOT be deleted by the administrator";
var vm  = document.getElementById("intro_text");
if(vm) {
vm.innerHTML = txt;
}
return;
}
this.show = function(msg, finit) {
this.init(finit);
var str = "";
var out = this.constructTable(), vm = WebUtil.show("displayArea", true);
ArciNavList.setActive("Stateful Firewall");
ArciHelper.setTitle("ACL White List Configuration");
str = "<h2 class='sectiontitle' align='left'><em>Advanced Services > Stateful Firewall > </em>ACL White List</h2>";
str += ConfigSwitchHeader.getStatefulFirewallHeaderHTML("cpf");
str += "<div id='tabcontentscontainer'>";
str += "<div id='intro_text'></div><br />";
str += "<div id='cpfirewall' class='genericcontainer'>";
str += this.constructTable();
str += "</div>";
str += WebUtil.showApplyCommandBar(msg, this.listener+".toggleCommands(this)", this.listener+".apply()");
str += "</div>";
if(vm) {
vm.innerHTML = str;
this.populateText();
}
}
}
var CpFirewall = new whitelist_acls();
function cp_bwcontract() {
this.cmds = {"show":"show cp-bwcontracts",
"cfg":"cp-bandwidth-contract \"<name>\" [[pps <pps>]@]#"};
this.data = null;
this.wdata = new Array();
this.init_flag = true;
this.FLAG_IX = 3;
this.listener = "CpBwContract";
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
var i=0, xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.cmds["show"]);
if(xDoc) {
this.wdata = new Array();
this.data = WebUtil.parseCliTable(xDoc);
for(i=0; i<this.data[0].rows.length; i++) {
var flag = {"add":false, "mod":false, "del":false};
var cdata = this.convertToWorkingData(this.data[0].rows[i]);
this.wdata.push({"data":cdata, "flag":flag});
}
this.init_flag = false;
}
}
this.getItems = function() {
if(this.data == null) {
this.init(true);
}
return this.data[0].rows;
}
this.convertToWorkingData = function(row) {
var ix=0, res = new Array();
for(ix=0; ix<row.length; ix++) {
if(ix < 2) {
res[res.length] = row[ix];
} else {
res[res.length] = parseInt(row[ix]);
}
}
return res;
}
this.setFlag = function(ix, action) {
var tflag = {};
if(action == "add") {
tflag = {"add":true, "edit":false, "del":false};
} else if(action == "edit" || action == "del") {
var tmpflag = this.wdata[ix]["flag"];
if(action == "edit") {
if(tmpflag["del"] != true) {
tflag = tmpflag;
if(tmpflag["add"] != true) {
tflag = {"add":false, "edit":true, "del":false};
}
}
} else if(action == "del") {
tflag = tmpflag;
if(tmpflag["add"] == true) {
tflag = null;
} else {
tflag = {"add":false, "edit":false, "del":true};
}
}
}
return tflag;
}
this.validate = function(__modify) {
var inx=0, __vm=null, errmsg = "", lists = new Array("c_name", "c_rate");
for(inx=0; inx<lists.length; inx++) {
__vm = document.getElementsByName(lists[inx])[0];
switch(lists[inx]) {
case "c_name":
if(__vm.value.length == 0) {
errmsg = "Please provide a valid white list bandwidth contract name";
return new Array(false, errmsg);
} else {
if(!__modify) {
for(var iix=0; iix<this.wdata.length; iix++) {
if(this.wdata[iix]["flag"]["delete"]) continue;
var e_c_name = this.wdata[iix]["data"][0];
if(e_c_name == __vm.value) {
errmsg = "Duplicate white list bandwidth contract name already exists";
return new Array(false, errmsg, __vm);
}
}
}
}
break;
case "c_rate":
var bw = parseInt(__vm.value);
var bwstr = WebUtil.trimString(__vm.value);
if(bwstr.length == 0 || !bwstr.match(/^[0-9]+$/)) {
errmsg = "Please provide a valid integer value";
return new Array(false, errmsg, __vm);
}
if(parseInt(bwstr) > 64000 || parseInt(bwstr) == 0) {
errmsg = "Please provide a valid pps value in between 1 - 64000";
return new Array(false, errmsg, __vm);
}
break;
default:
break;
}
}
return new Array(true);
}
this.getCfgData = function(del_ix) {
var ix=0, d=this.wdata, rd=new Array();
if(del_ix){
d=[];
d.push(this.wdata[ix]);
}
var ddata=null, dflag = null, tmp=null;
for(ix=0; ix<d.length; ix++) {
tmp   = null, bps = null;
ddata = d[ix]["data"];
dflag = d[ix]["flag"];
if(dflag["add"] || dflag["edit"]) {
tmp = {"name":ddata[0], "pps":ddata[2]};
} else if(dflag["del"]) {
tmp = {"name":ddata[0], "del":true};
}
if(tmp) rd.push(tmp);
}
return rd;
}
this.buildCommands = function(__view) {
var __data = {}, tmpcmd="";
var __g_cmd = new Array(), __cmd = WebUtil.tokenizeCLIcmd(this.cmds["cfg"]);
__data = this.getCfgData();
for(var i=0; i<__data.length; i++) {
tmpcmd = WebUtil.generateCmd(__cmd, __data[i], (__data[i]["del"]));
if(tmpcmd.length > 0) {
__g_cmd.push(tmpcmd);
}
}
return __g_cmd;
}
this.toggleCommands = function(elt) {
var __cmd_div = document.getElementById("commands");
var __res_div = document.getElementById("result");
__res_div.innerHTML = "&nbsp;";
if(__cmd_div.style.display == "block") {
__cmd_div.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var cmdstr="", cmd = this.buildCommands();
for(var i=0; i<cmd.length; i++) {
cmdstr += cmd[i] + "<br />";
}
if(cmdstr.length == 0) {
cmdstr = WebUtil.noChangeMsg;
}
__cmd_div.innerHTML = cmdstr;
__cmd_div.style.display = "block";
elt.innerHTML = "Hide Commands";
}
}
this.apply = function() {
var ix=0, xDoc=null, node=null, msg="", cmds = this.buildCommands();
for(ix=0; ix<cmds.length; ix++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[ix]);
node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(node) {
if((msg = WebUtil.isError(node))) {
msg = "<font color='red'>"+msg+"</font>";
break;
}
}
}
if(!msg || msg.length == 0) {
msg = "<font color='blue'>Configuration Updated Successfully</font>";
}
this.show(msg, true);
return;
}
this.constructTable = function() {
var i, j, out="";
var header = this.data[0].th, rows = this.wdata;
out = "<table class='datatable zebrastrip'><tbody>";
for(i=0; i<header.length; i++) {
out += "<th>"+header[i]+"</th>";
}
out += "<th>Action</th>";
for(i=0; i<rows.length;  i++) {
if(rows[i]["flag"]["del"] == true) continue;
out += "<tr>";
for(j=0; j<header.length; j++) {
out += "<td>";
if(j == (header.length-1)) {
out += parseInt(rows[i]["data"][j]);
} else {
out += rows[i]["data"][j];
}
out += "</td>";
}
out += "<td><input type='button' class='button' value=' Edit ' onClick='"+this.listener+".showForm("+i+")' />&nbsp;<input type='button' class='button' value=' Delete ' onClick='"+this.listener+".delEntry("+i+")' />";
out += "</tr>";
}
out += "</tbody></table>";
out += "<div id='cpbw_div'>";
out += "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
out += "</div>";
return out;
}
this.showForm = function(ix) {
var str = "", __vm = document.getElementById("cpbw_div");
var __modify = (ix != null) ? true : false;
if(__modify) {
var cell = this.wdata[ix]["data"];
}
str = "<br /><div id='ontainerheader'><h3>";
str += (__modify) ? "Modify contract \""+cell[0]+"\"" : "Add new contract";
str += "</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>White list contract name</td>";
str += "<td><input type='text' name='c_name' value='' ";
str += (__modify) ? "disabled" : "";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>Bandwidth rate (packets/second)</td>";
str += "<td><input type='text' name='c_rate' size='10' value='' />&nbsp;pps</td></tr>";
str += "<tr><td colspan='2' align='middle'>";
str += "<input type='button' class='button' value=' Done ' onClick='"+this.listener+".cpbwFormAction(";
str += (__modify) ? ix : "";
str += ")' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='"+this.listener+".hideForm()' /></td></tr>";
str += "</tbody></table>";
if(__vm) {
__vm.innerHTML = str;
__vm.style.display = "";
if(__modify) {
this.populateValues(ix);
}
} else {
return str;
}
}
this.populateValues = function(ix) {
var inx=0, __vm=null, h=this.data[0].th, d=this.wdata[ix]["data"];
var listToPopulate = {"c_name":0, "c_rate":2};
for(inx in listToPopulate) {
__vm = document.getElementsByName(inx)[0];
if(__vm) {
__vm.value = WebUtil.decodeUiValue(d[listToPopulate[inx]]);
if(inx == "c_rate") {
__vm.value = parseInt(__vm.value);
}
}
}
}
this.getFormData = function() {
var ix=0; __vm=null, rdata=new Array(), lists=new Array("c_name", "", "c_rate", "c_bwtype");
for(ix=0; ix<lists.length; ix++) {
__vm = document.getElementsByName(lists[ix])[0];
if(!__vm) rdata[rdata.length] = "";
else rdata[rdata.length] = WebUtil.decodeUiValue(__vm.value, false);
}
return rdata;
}
this.cpbwFormAction = function(ix) {
var __modify = (ix != null) ? true : false;
var tmp = {}, tflag = {}, ndata = this.getFormData(), vres = this.validate(__modify);
if(vres[0] == false) {
alert(vres[1]);
vres[2].select();
return;
}
if(!__modify) {
tflag = this.setFlag(-1, "add");
this.wdata[this.wdata.length] = {"data":ndata, "flag":tflag};
} else {
tflag = this.setFlag(ix, "edit");
var oi=0, odata = this.wdata[ix]["data"];
for(oi=0; oi<odata.length; oi++) {
if(oi == 1) continue;
if(odata[oi] != ndata[oi]) {
this.wdata[ix] = {"data":ndata, "flag":tflag};
break;
}
}
}
this.show();
}
this.delEntry = function(ix) {
var tflag = {}, d = this.wdata[ix];
var msg = "Are you sure you want to delete contract name \""+d["data"][0]+"\"?";
if(!confirm(msg)) return;
if(CpFirewall.is_referenced(d["data"][0])) {
alert("Error: White list contract name is being referenced by one or more white list ACLs");
return;
}
tflag = this.setFlag(ix, "del");
if(tflag == null) {
this.wdata.splice(ix, 1);
} else {
d["flag"] = tflag;
}
this.show();
}
this.hideForm = function() {
var str = "", __vm = document.getElementById("cpbw_div");
str = "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
if(__vm) {
__vm.innerHTML = str;
}
}
this.show = function(msg, finit) {
this.init(finit);
var str = "", __vm = WebUtil.show("displayArea", true);
ArciNavList.setActive("Stateful Firewall");
ArciHelper.setTitle("ACL White List Bandwidth Contract Configuration");
str = "<h2 class='sectiontitle' align='left'><em>Advanced Services > Stateful Firewall > </em>White List Bandwidth Contracts</h2>";
str += ConfigSwitchHeader.getStatefulFirewallHeaderHTML("cpbw");
str += "<div id='tabcontentscontainer'>";
str += "<div id='cpbwcontracts' class='genericcontainer'>";
str += this.constructTable();
str += "</div>";
str += WebUtil.showApplyCommandBar(msg, this.listener+".toggleCommands(this)", this.listener+".apply()");
str += "</div>";
if(__vm) {
__vm.innerHTML = str;
}
}
}
var CpBwContract = new cp_bwcontract();
function ip_whitelist() {
this.cmds = {
"show": "show ip-classification whitelist-db",
"cfg": "ip-classification whitelist-db <action> <startIpAddress> <endIpAddress>"
};
this.data = null;
this.wdata = new Array();
this.init_flag = true;
this.FLAG_IX = 3;
this.listener = "IpWhitelist";
this.init = function(force_init) {
if(this.init_flag == false && force_init == null) return;
var i=0, xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+this.cmds["show"]);
if(xDoc) {
this.wdata = new Array();
this.data = WebUtil.parseCliTable(xDoc);
for(i=0; i<this.data[0].rows.length; i++) {
var flag = {"add":false, "del":false};
var cdata = this.convertToWorkingData(this.data[0].rows[i]);
this.wdata.push({"data":cdata, "flag":flag});
}
this.init_flag = false;
}
}
this.getItems = function() {
if(this.data == null) {
this.init(true);
}
return this.data[0].rows;
}
this.convertToWorkingData = function(row) {
var ix=0, res = new Array();
for(ix=0; ix<row.length; ix++) {
res[res.length] = row[ix];
}
return res;
}
this.setFlag = function(ix, action) {
var tflag = {};
if(action == "add") {
tflag = {"add":true, "del":false};
} else if(action == "del") {
tflag = {"add":false, "del":true};
}
return tflag;
}
this.validate = function() {
var inx=0, __vm=null, errmsg = "", lists = new Array("ipw_startIpAddress", "ipw_endIpAddress");
for(inx=0; inx<lists.length; inx++) {
__vm = document.getElementsByName(lists[inx])[0];
switch(lists[inx]) {
case "ipw_startIpAddress":
var errmsg = WebUtil.validateIPv4(__vm.value);
if (errmsg) {
return new Array(false, errmsg, __vm);
}
break;
default:
break;
}
}
return new Array(true);
}
this.getCfgData = function() {
var ix=0;
var d=this.wdata;
var rd=new Array();
var ddata=null;
var dflag = null;
var tmp=null;
for(ix=0; ix<this.wdata.length; ix++) {
tmp   = null, bps = null;
ddata = this.wdata[ix]["data"];
dflag = this.wdata[ix]["flag"];
if(dflag["add"]) {
tmp = {"action": "add", "startIpAddress":ddata[0], "endIpAddress":ddata[1]};
} else if(dflag["del"]) {
tmp = {"action": "del", "startIpAddress":ddata[0], "endIpAddress":ddata[1]};
}
if(tmp) rd.push(tmp);
}
return rd;
}
this.buildCommands = function(__view) {
var tmpcmd="";
var __g_cmd = new Array();
var __data = this.getCfgData();
for(var i=0; i<__data.length; i++) {
tmpcmd = WebUtil.generateCmd([this.cmds["cfg"]], __data[i], false);
if(tmpcmd.length > 0) {
__g_cmd.push(tmpcmd);
}
}
return __g_cmd;
}
this.toggleCommands = function(elt) {
var __cmd_div = document.getElementById("commands");
var __res_div = document.getElementById("result");
__res_div.innerHTML = "&nbsp;";
if(__cmd_div.style.display == "block") {
__cmd_div.style.display = "none";
elt.innerHTML = "View Commands";
} else {
var cmdstr="", cmd = this.buildCommands();
for(var i=0; i<cmd.length; i++) {
cmdstr += cmd[i] + "<br />";
}
if(cmdstr.length == 0) {
cmdstr = WebUtil.noChangeMsg;
}
__cmd_div.innerHTML = cmdstr;
__cmd_div.style.display = "block";
elt.innerHTML = "Hide Commands";
}
}
this.apply = function() {
var ix=0, xDoc=null, node=null, msg="", cmds = this.buildCommands();
for(ix=0; ix<cmds.length; ix++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmds[ix]);
node = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(node) {
if((msg = WebUtil.isError(node))) {
msg = "<font color='red'>"+msg+"</font>";
break;
}
}
}
if(!msg || msg.length == 0) {
msg = "<font color='blue'>Configuration Updated Successfully</font>";
}
this.show(msg, true);
return;
}
this.constructTable = function() {
var i, j, out="";
var header = this.data[0].th, rows = this.wdata;
out = "<table class='datatable zebrastrip'><tbody>";
out += "<th>Start IP</th><th>End IP</th><th>Action</th>";
for(i=0; i<rows.length;  i++) {
if(rows[i]["flag"]["del"] == true) continue;
out += "<tr>";
for(j=0; j<header.length; j++) {
out += "<td>";
out += rows[i]["data"][j];
out += "</td>";
}
out += "<td><input type='button' class='button' value=' Delete ' onClick='"+this.listener+".delEntry("+i+")' />";
out += "</tr>";
}
out += "</tbody></table>";
out += "<div id='ipw_div'>";
out += "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
out += "</div>";
return out;
}
this.showForm = function() {
var __vm = document.getElementById("ipw_div");
var str = "";
str = "<br /><div id='ontainerheader'><h3>";
str += "Add New White List IP Address Range";
str += "</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Start IP Address</td>";
str += "<td><input type='text' name='ipw_startIpAddress' value='' ";
str += "/></td></tr>";
str += "<tr><td class='labelcell'>End IP Address</td>";
str += "<td><input type='text' name='ipw_endIpAddress' value='' /></td></tr>";
str += "<tr><td colspan='2' align='middle'>";
str += "<input type='button' class='button' value=' Done ' onClick='"+this.listener+".ipwFormAction()' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='"+this.listener+".hideForm()' /></td></tr>";
str += "</tbody></table>";
if(__vm) {
__vm.innerHTML = str;
__vm.style.display = "";
} else {
return str;
}
}
this.populateValues = function(ix) {
var inx=0, __vm=null, h=this.data[0].th, d=this.wdata[ix]["data"];
var listToPopulate = {"ipw_startIpAddress":0, "ipw_endIpAddress":2};
for(inx in listToPopulate) {
__vm = document.getElementsByName(inx)[0];
if(__vm) {
__vm.value = WebUtil.decodeUiValue(d[listToPopulate[inx]]);
}
}
}
this.getFormData = function() {
var ix=0;
var __vm=null;
var rdata=new Array();
var lists=new Array("ipw_startIpAddress", "ipw_endIpAddress");
for(ix=0; ix<lists.length; ix++) {
__vm = document.getElementsByName(lists[ix])[0];
if(!__vm) {
rdata[rdata.length] = "";
} else {
rdata[rdata.length] = WebUtil.decodeUiValue(__vm.value, false);
}
}
return rdata;
}
this.ipwFormAction = function() {
var tflag = {};
var ndata = this.getFormData();
var vres = this.validate();
if(vres[0] == false) {
alert(vres[1]);
vres[2].select();
return;
}
tflag = this.setFlag(-1, "add");
this.wdata[this.wdata.length] = {"data":ndata, "flag":tflag};
this.show();
}
this.delEntry = function(ix) {
var tflag = {}, d = this.wdata[ix];
var msg = (d["data"][1]!=="")?"Are you sure you want to delete the selected IP address range ["+ d["data"][0] + " - " + d["data"][1] +"]?":"Are you sure you want to delete the selected IP address "+ d["data"][0] +"?";
if(!confirm(msg)) {
return;
}
tflag = this.setFlag(ix, "del");
if(tflag == null) {
this.wdata.splice(ix, 1);
} else {
d["flag"] = tflag;
}
this.show();
}
this.hideForm = function() {
var str = "", __vm = document.getElementById("ipw_div");
str = "<input type='button' class='button' value=' Add ' onClick='"+this.listener+".showForm()' />";
if(__vm) {
__vm.innerHTML = str;
}
}
this.show = function(msg, finit) {
this.init(finit);
var str = "", __vm = WebUtil.show("displayArea", true);
ArciNavList.setActive("Stateful Firewall");
ArciHelper.setTitle("IP White List Configuration");
str = "<h2 class='sectiontitle' align='left'><em>Advanced Services > Stateful Firewall > </em>IP White List</h2>";
str += ConfigSwitchHeader.getStatefulFirewallHeaderHTML("ipw");
str += "<div id='tabcontentscontainer'>";
str += "<div id='ipwhitelist' class='genericcontainer'>";
str += this.constructTable();
str += "</div>";
str += WebUtil.showApplyCommandBar(msg, this.listener+".toggleCommands(this)", this.listener+".apply()");
str += "</div>";
if(__vm) {
__vm.innerHTML = str;
}
}
}
var IpWhitelist = new ip_whitelist();
