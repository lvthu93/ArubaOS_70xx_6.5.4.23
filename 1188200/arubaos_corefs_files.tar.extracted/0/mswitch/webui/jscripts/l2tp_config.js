function L2tpConfig()
{
this.dFlag = false;
var repOptArr = ['Text-based', 'Hex-based'];
this.isRapPskLicensed = false;
this.fips_mode = WebUtil.getFipsMode();
this.getHeaderHTML = function (channel)
{
var choiceL=(channel=='L')?"class='active'":'';
var choiceP=(channel=='P')?"class='active'":'';
var choiceI=(channel=='I')?"class='active'":'';
var choiceT=(channel=='T')?"class='active'":'';
var choiceD=(channel=='D')?"class='active'":'';
var choiceS=(channel=='S')?"class='active'":'';
var choiceE=(channel=='E')?"class='active'":'';
var choiceV=(channel=='V')?"class='active'":'';
var choiceDi=(channel=='VPN Dialers')?"class='active'":'';
var tableHTML = "<UL id=tablist>";
tableHTML += "<LI id=nav-1><A "+choiceL+" href=\"javascript:void(L2tpConfig.getL2tpConfigHTML(null,null))\">IPSEC</A>";
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
{
if(this.fips_mode == "disabled") {
tableHTML += "<LI id=nav-1><A "+choiceP+" href=\"javascript:void(PptpConfig.getPptpConfigHTML())\">PPTP</A>";
}
tableHTML += "<LI id=nav-1><A "+choiceDi+ " href=\"javascript:void(Dialer.display())\">Dialers</A>";
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)
&& WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
{
tableHTML += "<LI id=nav-1><A "+choiceE+" href=\"javascript:void(EmulateVPN.displayPage(null,true))\">Emulate VPN Servers</A>";
}
if (WebUtil.isLicenseKeyInstalled(WebUtil.VPN))
{
tableHTML += "<LI id=nav-1><A "+choiceS+ " href=\"javascript:void(SiteToSite.displayPage(null, true))\">Site-To-Site</A>";
tableHTML += "<LI id=nav-1><A "+choiceV+ " href=\"javascript:void(VIA.displayPage())\">VIA</A>";
}
tableHTML += "<LI id=nav-1><A "+choiceT+" href=\"javascript:void(TransformSets.displayPage(null,true))\">Advanced</A>";
tableHTML += "</LI></UL>";
return tableHTML;
}
this.oldL2tpObject=null;
this.L2tpObject=null;
this.getDefaultRole = function()
{
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml +
"?show aaa authentication vpn default");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var result = dataNode.getElementsByTagName('r');
for( var i=0; i<result.length; i++ ) {
var keyLabel = result[i].childNodes[0].childNodes[0].nodeValue;
var keyValue = result[i].childNodes[1].childNodes[0].nodeValue;
if( keyLabel.toLowerCase().match("default role") != null )
return keyValue;
}
return null;
}
this.getL2tpConfigData = function()
{
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW) &&
WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_REMOTE_AP)) {
this.isRapPskLicensed = true;
}
this.oldL2tpObject=new Object();
this.oldL2tpObject.cert = L2tpCert.getData(true);
this.oldL2tpObject.xauth = this.oldL2tpObject.cert.xauth;
this.oldL2tpObject.serverCert = this.oldL2tpObject.cert.serverCert;
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto isakmp groupname");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting isakmp group name:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var val=dataNode.childNodes[0].firstChild.nodeValue;
var index=val.indexOf('=');
this.oldL2tpObject.groupname=JsspCore.trim(val.substring(index+1));
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto dynamic-map");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting crypto dynamic-map:" + WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
this.CRYPTO_DYNAMIC_MAP="Crypto Map Template";
this.CRYPTO_DYNAMIC_MAP_LIFETIMESECS="lifetime seconds:";
this.CRYPTO_DYNAMIC_MAP_LIFETIMEKB="lifetime kilobytes:";
this.CRYPTO_DYNAMIC_MAP_VERSION="IKE Version:";
this.CRYPTO_DYNAMIC_MAP_PFS="PFS (Y/N):";
this.CRYPTO_DYNAMIC_MAP_PFS_N="PFS (Y/N): N";
this.CRYPTO_DYNAMIC_MAP_GROUP_1="768";
this.CRYPTO_DYNAMIC_MAP_GROUP_2="1024";
this.CRYPTO_DYNAMIC_MAP_GROUP_14="2048";
this.CRYPTO_DYNAMIC_MAP_GROUP_19="256";
this.CRYPTO_DYNAMIC_MAP_GROUP_20="384";
this.CRYPTO_DYNAMIC_MAP_IS_GROUP_14=false;
this.CRYPTO_DYNAMIC_MAP_TRANSFORM_SETS="Transform sets={";
this.oldL2tpObject.cryptodynamicmaps=new Array();
if (dataNode != null) {
for(n=0;n<dataNode.childNodes.length;n++) {
var val = dataNode.childNodes[n].firstChild.nodeValue;
var index = this.oldL2tpObject.cryptodynamicmaps.length-1;
var ii = -1;
if(val.indexOf(this.CRYPTO_DYNAMIC_MAP) != -1) {
index = this.oldL2tpObject.cryptodynamicmaps.length;
this.oldL2tpObject.cryptodynamicmaps[index] = new Object();
this.oldL2tpObject.cryptodynamicmaps[index].dsblDncMp="";
var n1 = val.substring(this.CRYPTO_DYNAMIC_MAP.length+1);
this.oldL2tpObject.cryptodynamicmaps[index].name = n1.substring(0, n1.indexOf('"'));
this.oldL2tpObject.cryptodynamicmaps[index].number = n1.substring(n1.indexOf('"')+2);
}else if(val.indexOf("DISABLED")!=-1){
this.oldL2tpObject.cryptodynamicmaps[index].dsblDncMp="checked"
}
else if((ii = val.indexOf(this.CRYPTO_DYNAMIC_MAP_VERSION)) != -1) {
var n1 = val.substring(ii+this.CRYPTO_DYNAMIC_MAP_VERSION.length+1);
this.oldL2tpObject.cryptodynamicmaps[index].version = n1;
} else if((ii = val.indexOf(this.CRYPTO_DYNAMIC_MAP_LIFETIMESECS)) != -1) {
var n1 = val.substring(ii+this.CRYPTO_DYNAMIC_MAP_LIFETIMESECS.length+1);
this.oldL2tpObject.cryptodynamicmaps[index].lifetimesecs = n1;
} else if((ii = val.indexOf(this.CRYPTO_DYNAMIC_MAP_LIFETIMEKB)) != -1) {
var n1 = val.substring(ii+this.CRYPTO_DYNAMIC_MAP_LIFETIMEKB.length+1);
this.oldL2tpObject.cryptodynamicmaps[index].lifetimekb = n1;
}else if(val.indexOf(this.CRYPTO_DYNAMIC_MAP_PFS_N) != -1) {
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "";
} else if(val.indexOf(this.CRYPTO_DYNAMIC_MAP_PFS) != -1) {
if (val.indexOf(this.CRYPTO_DYNAMIC_MAP_GROUP_1) != -1) {
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "GROUP 1";
} else if (val.indexOf(this.CRYPTO_DYNAMIC_MAP_GROUP_2) != -1) {
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "GROUP 2";
} else if (val.indexOf(this.CRYPTO_DYNAMIC_MAP_GROUP_14) != -1) {
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "GROUP 14";
this.CRYPTO_DYNAMIC_MAP_IS_GROUP_14 = true;
} else if (val.indexOf(this.CRYPTO_DYNAMIC_MAP_GROUP_19) != -1 && !this.CRYPTO_DYNAMIC_MAP_IS_GROUP_14) {
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "GROUP 19";
} else if (val.indexOf(this.CRYPTO_DYNAMIC_MAP_GROUP_20) != -1){
this.oldL2tpObject.cryptodynamicmaps[index].pfs = "GROUP 20";
}
} else if((ii = val.indexOf(this.CRYPTO_DYNAMIC_MAP_TRANSFORM_SETS)) != -1) {
var n1 = val.substring(ii+this.CRYPTO_DYNAMIC_MAP_TRANSFORM_SETS.length+1);
this.oldL2tpObject.cryptodynamicmaps[index].transformsets = n1.substring(0, n1.indexOf(' }'));
this.CRYPTO_DYNAMIC_MAP_IS_GROUP_14 = false;
}
}
}
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show vpdn l2tp configuration");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting L2tp Configuration:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var enabled=WebUtil.checkForDataElement(dataNode,'Enabled');
if(enabled)
this.oldL2tpObject.enabled=true;
else
this.oldL2tpObject.enabled=false;
var hellotime=WebUtil.checkForDataElement(dataNode,'Hello timeout:');
this.oldL2tpObject.hellotime=0;
if(hellotime) {
var index=hellotime.indexOf(' ');
if(index!=-1)
hellotime=hellotime.substring(0,index);
this.oldL2tpObject.hellotime=hellotime;
}
var dnsprimaryserver=
WebUtil.checkForDataElement(dataNode,'DNS primary server:');
this.oldL2tpObject.dnsprimaryserver="0.0.0.0";
if(dnsprimaryserver) {
this.oldL2tpObject.dnsprimaryserver=dnsprimaryserver;
}
var dnssecondaryserver=
WebUtil.checkForDataElement(dataNode,'DNS secondary server:');
this.oldL2tpObject.dnssecondaryserver="0.0.0.0";
if(dnssecondaryserver) {
this.oldL2tpObject.dnssecondaryserver=dnssecondaryserver;
}
var winsprimaryserver=
WebUtil.checkForDataElement(dataNode,'WINS primary server:');
this.oldL2tpObject.winsprimaryserver="0.0.0.0";
if(winsprimaryserver) {
this.oldL2tpObject.winsprimaryserver=winsprimaryserver;
}
var winssecondaryserver=
WebUtil.checkForDataElement(dataNode,'WINS secondary server:');
this.oldL2tpObject.winssecondaryserver="0.0.0.0";
if(winssecondaryserver) {
this.oldL2tpObject.winssecondaryserver=winssecondaryserver;
}
var pap=
WebUtil.checkForDataElement(dataNode,'PAP');
this.oldL2tpObject.pap=false;
if(pap) {
this.oldL2tpObject.pap=true;
}
var eap=
WebUtil.checkForDataElement(dataNode,'EAP');
this.oldL2tpObject.eap=false;
if(eap) {
this.oldL2tpObject.eap=true;
}
var chap=
WebUtil.checkForDataElement(dataNode,'CHAP');
this.oldL2tpObject.chap=false;
if(chap) {
this.oldL2tpObject.chap=true;
}
var mschap=
WebUtil.checkForDataElement(dataNode,'MSCHAP');
this.oldL2tpObject.mschap=false;
if(mschap &&(mschap.indexOf('2')==-1)) {
this.oldL2tpObject.mschap=true;
}
var mschapv2=
WebUtil.checkForDataElement(dataNode,'MSCHAPv2');
this.oldL2tpObject.mschapv2=false;
if(mschapv2) {
this.oldL2tpObject.mschapv2=true;
}
var secureid=
WebUtil.checkForDataElement(dataNode,'CACHE-SECURID: timeout');
this.oldL2tpObject.cachesecureid=false;
this.oldL2tpObject.cachesecureidtimeout=0;
if(secureid) {
this.oldL2tpObject.cachesecureid=true;
var index=secureid.indexOf(' ');
if(index>0)
secureid=secureid.substring(0,index);
this.oldL2tpObject.cachesecureidtimeout=secureid;
}
var index=WebUtil.getDataElementIndex(dataNode,'IP LOCAL POOLS:');
this.oldL2tpObject.localpools=new Array();
if(index!=-1) {
for(k=index+1;k<dataNode.childNodes.length;k++) {
var pooldata=dataNode.childNodes[k].firstChild.nodeValue;
var pindex=pooldata.indexOf(':');
if(pindex==-1) continue;
var len=this.oldL2tpObject.localpools.length;
this.oldL2tpObject.localpools[len]=new Object();
this.oldL2tpObject.localpools[len].name=
JsspCore.trim(pooldata.substring(0,pindex));
var ipdata=JsspCore.trim(pooldata.substring(pindex+1));
pindex=ipdata.indexOf('-');
this.oldL2tpObject.localpools[len].startip=
JsspCore.trim(ipdata.substring(0,pindex));
this.oldL2tpObject.localpools[len].endip=
JsspCore.trim(ipdata.substring(pindex+1));
}
}
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto isakmp udpencap-behind-natdevice");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var srcnatTenabled = dataNode.childNodes[2].firstChild.nodeValue;
if(srcnatTenabled=="Enabled"){
this.oldL2tpObject.srcnatTenabled = true;
} else {
this.oldL2tpObject.srcnatTenabled = false;
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show crypto-local isakmp disable-ipcomp");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var dataNodeVal = dataNode.getElementsByTagName("data");
var ipComEnabled = dataNodeVal[0].childNodes[0].nodeValue;
if(ipComEnabled.match(new RegExp(/IP Compression is (.*)/))){
ipComEnabled = RegExp.$1.trim();
if(ipComEnabled=="Enabled"){
this.oldL2tpObject.ipComEnabled = true;
} else {
this.oldL2tpObject.ipComEnabled = false;
}
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show crypto-local isakmp allow-via-subnet-routes");
this.oldL2tpObject.allowViaSubnet = false
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var dataNodeVal = dataNode.getElementsByTagName("data");
var allowViaSubnet = dataNodeVal[0].childNodes[0].nodeValue;
if(allowViaSubnet.indexOf("not") == -1){
this.oldL2tpObject.allowViaSubnet = true;
}
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto isakmp key");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ISAKMP Keys:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
this.oldL2tpObject.ikesecrets=new Array();
var masterIP = ArciHelper.isMaster();
if (masterIP == "")
var idx=dataNode.childNodes.length-1;
else
var idx=dataNode.childNodes.length-2;
var tableNode=dataNode.childNodes[idx];
for(n=1;n<tableNode.childNodes.length;n++) {
var rowNode=tableNode.childNodes[n];
var len=this.oldL2tpObject.ikesecrets.length;
this.oldL2tpObject.ikesecrets[len]=new Object();
this.oldL2tpObject.ikesecrets[len].ip=
JsspCore.trim(rowNode.childNodes[0].firstChild.nodeValue);
this.oldL2tpObject.ikesecrets[len].masklength=
JsspCore.trim(rowNode.childNodes[1].firstChild.nodeValue);
this.oldL2tpObject.ikesecrets[len].key=
JsspCore.trim(rowNode.childNodes[2].firstChild.nodeValue);
this.oldL2tpObject.ikesecrets[len].representation = JsspCore.trim(rowNode.childNodes[3].firstChild.nodeValue);
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show crypto isakmp policy");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IKE policies");
return;
}
this.oldL2tpObject.ikepolicies=new Array();
for(n=1;n<dataNode.childNodes.length;n++)
{
var val=dataNode.childNodes[n].firstChild.nodeValue;
var index=this.oldL2tpObject.ikepolicies.length-1;
if (val.match(new RegExp(/^((?:\S+\s+)+)suite\s+((?:priority\s+)|(?:for image upgrade\/downgrade\s+))?(\d+)\s*$/))) {
index=this.oldL2tpObject.ikepolicies.length;
this.oldL2tpObject.ikepolicies[index]=new Object();
this.oldL2tpObject.ikepolicies[index].priority = RegExp.$3;
this.oldL2tpObject.ikepolicies[index].dsblPlc="";
if(val.indexOf(this.IKE_PRIORITY)!=-1)
{
this.oldL2tpObject.ikepolicies[index].prio=
val.substring(this.IKE_PRIORITY.length+1);
}
else if(val.indexOf(this.IKE_DEFAULT_PRIORITY)!=-1)
{
var default_prio = "";
if(val.match(new RegExp("Default protection (.*) ([0-9]*)"))) {
default_prio = RegExp.$2;
}
this.oldL2tpObject.ikepolicies[index].prio="Default protection" + " " + default_prio;;
}
else if(val.indexOf(this.IKE_DEFAULT_RAP)!=-1)
{
var default_rap_prio = "";
if(val.match(new RegExp("Default RAP (.*) ([0-9]*)"))) {
default_rap_prio = RegExp.$2;
}
this.oldL2tpObject.ikepolicies[index].prio="Default RAP" + " " + default_rap_prio;
}
else if(val.indexOf(this.IKE_DEFAULT_CLUSTER)!=-1)
{
var default_cluster_prio = "";
if(val.match(new RegExp("Default Cluster (.*) ([0-9]*)"))) {
default_cluster_prio = RegExp.$2;
}
this.oldL2tpObject.ikepolicies[index].prio="Default Cluster"+ " " + default_cluster_prio;
}
else if(val.indexOf(this.IKE_DEFAULT_IKEV2)!=-1)
{
var default_ikev2_prio = "";
if(val.match(new RegExp("Default IKEv2 (.*) ([0-9]*)"))) {
default_ikev2_prio = RegExp.$2;
}
this.oldL2tpObject.ikepolicies[index].prio="Default IKEV2" + " " + default_ikev2_prio;
}
else if(val.indexOf(this.IKE_DEFAULT_SUITEB)!=-1)
{
var default_suitb_prio = "";
if(val.match(new RegExp("Default Suite-B (.*) ([0-9]*)"))) {
default_suitb_prio = RegExp.$2;
}
this.oldL2tpObject.ikepolicies[index].prio="Default Suite-B" + " " + default_suitb_prio;
}
}  else if(val.indexOf(this.IKE_VERSION)!=-1)
{
if(val.substring(this.IKE_VERSION.length+2).indexOf('1')!=-1)
this.oldL2tpObject.ikepolicies[index].version='v1';
else if(val.substring(this.IKE_VERSION.length+2).indexOf('2')!=-1)
this.oldL2tpObject.ikepolicies[index].version='v2';
}
else if(val.indexOf(this.IKE_ENC_ALGO)!=-1) {
if(val.substring(this.IKE_ENC_ALGO.length+2).indexOf('3DES')!=-1)
this.oldL2tpObject.ikepolicies[index].encalgo='3DES';
else if(val.substring(this.IKE_ENC_ALGO.length+2).indexOf('DES')!=-1)
this.oldL2tpObject.ikepolicies[index].encalgo='DES';
else if(val.substring(this.IKE_ENC_ALGO.length+2).indexOf('128')!=-1)
this.oldL2tpObject.ikepolicies[index].encalgo='AES128';
else if(val.substring(this.IKE_ENC_ALGO.length+2).indexOf('192')!=-1)
this.oldL2tpObject.ikepolicies[index].encalgo='AES192';
else if(val.substring(this.IKE_ENC_ALGO.length+2).indexOf('256')!=-1)
this.oldL2tpObject.ikepolicies[index].encalgo='AES256';
}
else if(val.indexOf(this.IKE_HASH_ALGO)!=-1) {
if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('160')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA";
else if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('96')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA1-96";
else if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('256-128')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA2-256-128";
else if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('256')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA2-256-128";
else if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('384-192')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA2-384-192";
else if(val.substring(this.IKE_HASH_ALGO.length+2).indexOf('384')!=-1)
this.oldL2tpObject.ikepolicies[index].hashalgo="SHA2-384-192";
else
this.oldL2tpObject.ikepolicies[index].hashalgo="MD5";
}
else if(val.indexOf(this.IKE_AUTH_ALGO)!=-1) {
if(val.substring(this.IKE_AUTH_ALGO.length+2).indexOf('Rivest')!=-1)
this.oldL2tpObject.ikepolicies[index].authalgo="RSA";
else if(val.substring(this.IKE_AUTH_ALGO.length+2).indexOf('ECDSA-256')!=-1)
this.oldL2tpObject.ikepolicies[index].authalgo="ECDSA-256";
else if(val.substring(this.IKE_AUTH_ALGO.length+2).indexOf('ECDSA-384')!=-1)
this.oldL2tpObject.ikepolicies[index].authalgo="ECDSA-384";
else
this.oldL2tpObject.ikepolicies[index].authalgo="PRE-SHARE";
}
else if(val.indexOf(this.IKE_PRF)!=-1) {
if(val.substring(this.IKE_PRF.length+2).indexOf('hmac-md5')!=-1)
this.oldL2tpObject.ikepolicies[index].prf="PRF-HMAC-MD5";
else if(val.substring(this.IKE_PRF.length+2).indexOf('hmac-sha2-256')!=-1)
this.oldL2tpObject.ikepolicies[index].prf="PRF-HMAC-SHA256";
else if(val.substring(this.IKE_PRF.length+2).indexOf('hmac-sha2-384')!=-1)
this.oldL2tpObject.ikepolicies[index].prf="PRF-HMAC-SHA384";
else
this.oldL2tpObject.ikepolicies[index].prf="PRF-HMAC-SHA1";
}
else if(val.indexOf(this.IKE_DH_GROUP)!=-1) {
if(val.substring(this.IKE_DH_GROUP.length+2).indexOf('1024')!=-1)
this.oldL2tpObject.ikepolicies[index].dhgroup="GROUP 2";
else if(val.substring(this.IKE_DH_GROUP.length+2).indexOf('256')!=-1)
this.oldL2tpObject.ikepolicies[index].dhgroup="GROUP 19";
else if(val.substring(this.IKE_DH_GROUP.length+2).indexOf('384')!=-1)
this.oldL2tpObject.ikepolicies[index].dhgroup="GROUP 20";
else if(val.substring(this.IKE_DH_GROUP.length+2).indexOf('2048')!=-1)
this.oldL2tpObject.ikepolicies[index].dhgroup="GROUP 14";
else
this.oldL2tpObject.ikepolicies[index].dhgroup="GROUP 1";
}
else if(val.indexOf(this.IKE_LIFETIME)!=-1) {
val=val.substring(this.IKE_LIFETIME.length+2);
if (val.match(new RegExp("(.*) seconds,(.*)")))
{
newval = WebUtil.trimString(RegExp.$1);
if (newval.match(new RegExp("[0-9]* - [0-9]*")))
this.oldL2tpObject.ikepolicies[index].lifetime=null;
else
this.oldL2tpObject.ikepolicies[index].lifetime=newval;
}
} else if(val.indexOf("Policy Disabled" !=-1)){
this.oldL2tpObject.ikepolicies[index].dsblPlc="checked";
}
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show crypto-local isakmp certificate-group");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" + WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
if(dataNode)
var rows = dataNode.getElementsByTagName('r');
this.oldL2tpObject.cert_group = new Array();
for(n=0;n<rows.length;n++)
{
var index=this.oldL2tpObject.cert_group.length;
var server=rows[n].childNodes[0].firstChild.nodeValue;
var ca_cert=rows[n].childNodes[1].firstChild.nodeValue;
this.oldL2tpObject.cert_group[index]=new Object();
this.oldL2tpObject.cert_group[index].server=server;
this.oldL2tpObject.cert_group[index].ca_cert=ca_cert;
}
var getDefRole = this.getDefaultRole();
var defaultRole = (getDefRole != null ) ? getDefRole : "";
if(getDefRole) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights \""+defaultRole+"\"");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode))
{
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
} else {
this.oldL2tpObject.srcnatenabled=false;
this.oldL2tpObject.srcnatpool='';
var tArr = ["Application Exception List","Application BW-Contract List", "access-list List"];
for(var n=0;n<dataNode.childNodes.length;n++) {
var sessionaclTable=dataNode.childNodes[n];
if(sessionaclTable.nodeName!='t' || tArr.indexOf(sessionaclTable.getAttribute("tn")) > -1) continue;
for(var k=1;k<sessionaclTable.childNodes.length;k++) {
var src=JsspCore.trim(sessionaclTable.childNodes[k].childNodes[1].firstChild.nodeValue);
var dest=JsspCore.trim(sessionaclTable.childNodes[k].childNodes[2].firstChild.nodeValue);
var service=JsspCore.trim(sessionaclTable.childNodes[k].childNodes[3].firstChild.nodeValue);
var action=JsspCore.trim(sessionaclTable.childNodes[k].childNodes[5].firstChild.nodeValue);
if((src=='user')&&(dest=='any')&&(service=='any') && (action.indexOf('src-nat')==0))
this.oldL2tpObject.srcnatenabled=true;
var index=action.indexOf('src-nat pool ');
if(index!=-1)
this.oldL2tpObject.srcnatpool=action.substring(index+13);
}
}
}
}
this.L2tpObject=new Object;
this.L2tpObject.groupname=this.oldL2tpObject.groupname;
this.L2tpObject.enabled=this.oldL2tpObject.enabled;
this.L2tpObject.srcnatenabled=this.oldL2tpObject.srcnatenabled;
this.L2tpObject.srcnatpool=this.oldL2tpObject.srcnatpool;
this.L2tpObject.srcnatTenabled=this.oldL2tpObject.srcnatTenabled;
this.L2tpObject.ipComEnabled=this.oldL2tpObject.ipComEnabled;
this.L2tpObject.hellotime=this.oldL2tpObject.hellotime;
this.L2tpObject.dnsprimaryserver=this.oldL2tpObject.dnsprimaryserver;
this.L2tpObject.dnssecondaryserver=
this.oldL2tpObject.dnssecondaryserver;
this.L2tpObject.winsprimaryserver=
this.oldL2tpObject.winsprimaryserver;
this.L2tpObject.winssecondaryserver=
this.oldL2tpObject.winssecondaryserver;
this.L2tpObject.pap=this.oldL2tpObject.pap;
this.L2tpObject.eap=this.oldL2tpObject.eap;
this.L2tpObject.chap=this.oldL2tpObject.chap;
this.L2tpObject.cert=this.oldL2tpObject.cert;
this.L2tpObject.xauth=this.oldL2tpObject.xauth;
this.L2tpObject.serverCert=this.oldL2tpObject.serverCert;
this.L2tpObject.mschap=this.oldL2tpObject.mschap;
this.L2tpObject.mschapv2=this.oldL2tpObject.mschapv2;
this.L2tpObject.cachesecureid=this.oldL2tpObject.cachesecureid;
this.L2tpObject.cachesecureidtimeout=this.oldL2tpObject.cachesecureidtimeout;
this.L2tpObject.localpools=new Array();
this.L2tpObject.cryptodynamicmaps=new Array();
for(n=0;n<this.oldL2tpObject.localpools.length;n++) {
this.L2tpObject.localpools[n]=new Object();
this.L2tpObject.localpools[n].name=
this.oldL2tpObject.localpools[n].name;
this.L2tpObject.localpools[n].startip=
this.oldL2tpObject.localpools[n].startip;
this.L2tpObject.localpools[n].endip=
this.oldL2tpObject.localpools[n].endip;
}
for(n=0;n<this.oldL2tpObject.cryptodynamicmaps.length;n++) {
this.L2tpObject.cryptodynamicmaps[n]=new Object();
this.L2tpObject.cryptodynamicmaps[n].dsblDncMp=this.oldL2tpObject.cryptodynamicmaps[n].dsblDncMp;
this.L2tpObject.cryptodynamicmaps[n].name=this.oldL2tpObject.cryptodynamicmaps[n].name;
this.L2tpObject.cryptodynamicmaps[n].version=this.oldL2tpObject.cryptodynamicmaps[n].version;
this.L2tpObject.cryptodynamicmaps[n].number=this.oldL2tpObject.cryptodynamicmaps[n].number;
this.L2tpObject.cryptodynamicmaps[n].lifetimesecs=this.oldL2tpObject.cryptodynamicmaps[n].lifetimesecs;
this.L2tpObject.cryptodynamicmaps[n].lifetimekb=this.oldL2tpObject.cryptodynamicmaps[n].lifetimekb;
this.L2tpObject.cryptodynamicmaps[n].pfs=this.oldL2tpObject.cryptodynamicmaps[n].pfs;
this.L2tpObject.cryptodynamicmaps[n].transformsets=this.oldL2tpObject.cryptodynamicmaps[n].transformsets;
}
this.L2tpObject.ikesecrets=new Array();
for(n=0;n<this.oldL2tpObject.ikesecrets.length;n++) {
this.L2tpObject.ikesecrets[n]=new Object();
this.L2tpObject.ikesecrets[n].ip=
this.oldL2tpObject.ikesecrets[n].ip;
this.L2tpObject.ikesecrets[n].masklength=
this.oldL2tpObject.ikesecrets[n].masklength;
this.L2tpObject.ikesecrets[n].key=
this.oldL2tpObject.ikesecrets[n].key;
this.L2tpObject.ikesecrets[n].representation = this.oldL2tpObject.ikesecrets[n].representation;
}
this.L2tpObject.ikepolicies=new Array();
for(n=0;n<this.oldL2tpObject.ikepolicies.length;n++) {
this.L2tpObject.ikepolicies[n]=new Object();
this.L2tpObject.ikepolicies[n].dsblPlc=
this.oldL2tpObject.ikepolicies[n].dsblPlc;
this.L2tpObject.ikepolicies[n].priority=
this.oldL2tpObject.ikepolicies[n].priority;
this.L2tpObject.ikepolicies[n].prio=
this.oldL2tpObject.ikepolicies[n].prio;
this.L2tpObject.ikepolicies[n].version=
this.oldL2tpObject.ikepolicies[n].version;
this.L2tpObject.ikepolicies[n].encalgo=
this.oldL2tpObject.ikepolicies[n].encalgo;
this.L2tpObject.ikepolicies[n].hashalgo=
this.oldL2tpObject.ikepolicies[n].hashalgo;
this.L2tpObject.ikepolicies[n].authalgo=
this.oldL2tpObject.ikepolicies[n].authalgo;
if(this.oldL2tpObject.ikepolicies[n].version == "v2") {
this.L2tpObject.ikepolicies[n].prf=
this.oldL2tpObject.ikepolicies[n].prf;
}
this.L2tpObject.ikepolicies[n].dhgroup=
this.oldL2tpObject.ikepolicies[n].dhgroup;
this.L2tpObject.ikepolicies[n].lifetime=
this.oldL2tpObject.ikepolicies[n].lifetime;
}
this.L2tpObject.cert_group=new Array();
for(n=0;n<this.oldL2tpObject.cert_group.length;n++) {
this.L2tpObject.cert_group[n]=new Object();
this.L2tpObject.cert_group[n].server=this.oldL2tpObject.cert_group[n].server;
this.L2tpObject.cert_group[n].ca_cert=this.oldL2tpObject.cert_group[n].ca_cert;
}
}
this.onChangeL2tp = function()
{
var vm=document.getElementsByName('cenablel2tp')[0];
if(vm.checked) this.L2tpObject.enabled=true;
else this.L2tpObject.enabled=false;
var vm=document.getElementsByName("cxauth")[0];
this.L2tpObject.xauth=vm.checked;
var vm=document.getElementsByName('csrcnatenabled')[0];
if(vm.checked) this.L2tpObject.srcnatenabled=true;
else this.L2tpObject.srcnatenabled=false;
var vm=document.getElementsByName("ceap")[0];
this.L2tpObject.eap=vm.checked;
var vm=document.getElementsByName('cpap')[0];
if(vm.checked) this.L2tpObject.pap=true;
else this.L2tpObject.pap=false;
var vm=document.getElementsByName('cchap')[0];
if(vm.checked) this.L2tpObject.chap=true;
else this.L2tpObject.chap=false;
var vm=document.getElementsByName('cmschap')[0];
if(vm.checked) this.L2tpObject.mschap=true;
else this.L2tpObject.mschap=false;
var vm=document.getElementsByName('cmschapv2')[0];
if(vm.checked) this.L2tpObject.mschapv2=true;
else this.L2tpObject.mschapv2=false;
var vm=document.getElementsByName('dns1')[0];
if(vm.value!=this.L2tpObject.dnsprimaryserver)
this.L2tpObject.dnsprimaryserver=vm.value;
var vm=document.getElementsByName('dns2')[0];
if(vm.value!=this.L2tpObject.dnssecondaryserver)
this.L2tpObject.dnssecondaryserver=vm.value;
var vm=document.getElementsByName('wins1')[0];
if(vm.value!=this.L2tpObject.winsprimaryserver)
this.L2tpObject.winsprimaryserver=vm.value;
var vm=document.getElementsByName('wins2')[0];
if(vm.value!=this.L2tpObject.winssecondaryserver)
this.L2tpObject.winssecondaryserver=vm.value;
var vm=document.getElementsByName('groupname')[0];
if(vm.value!=this.L2tpObject.groupname)
this.L2tpObject.groupname=vm.value;
var vm=document.getElementsByName("sc-client")[0];
if(vm.options[vm.selectedIndex].value != this.L2tpObject.serverCert)
this.L2tpObject.serverCert=vm.options[vm.selectedIndex].value;
}
this.onL2tpPoolDelete = function(ip)
{
if(!confirm("Are you sure you want to delete the pool?"))
return;
for(n=0;n<this.L2tpObject.localpools.length;n++) {
if(this.L2tpObject.localpools[n]==null) continue;
if(this.L2tpObject.localpools[n].name==ip)
this.L2tpObject.localpools[n]=null;
}
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onL2tpKeyDelete = function(ip)
{
if(!confirm("Are you sure you want to delete the key?"))
return;
for(n=0;n<this.L2tpObject.ikesecrets.length;n++) {
if(this.L2tpObject.ikesecrets[n]==null) continue;
if(this.L2tpObject.ikesecrets[n].ip==ip)
this.L2tpObject.ikesecrets[n]=null;
}
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.getL2tpConfigHTML = function(errorstr,refresh)
{
CertMgr.getCertObj("ServerCert", true);
var serverList = CertMgr.cList;
ArciNavList.setActive('VPN Services');
var tableHTML="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> IPSEC</h2>";
tableHTML+=this.getHeaderHTML('L');
if(refresh==null)
this.getL2tpConfigData();
tableHTML+="<div id='tabcontentscontainer'>";
tableHTML+="<div class='genericcontainer'>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>L2TP and XAUTH Parameters</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td class='labelcell' width='30%'>Enable L2TP</td>";
tableHTML+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' name='cenablel2tp'";
if(this.L2tpObject.enabled)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'></td></tr>";
tableHTML+= "<tr><td class='labelcell'>Enable XAuth</td>";
tableHTML+= "<td><input type='checkbox' class='radiocheckbox' name='cxauth' ";
tableHTML+=(this.L2tpObject.xauth) ? "checked" : "";
tableHTML+=" onClick='L2tpConfig.onChangeL2tp()' /></td></tr>";
tableHTML+="<tr><td class='labelcell'>Authentication Protocols</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cpap'";
if(this.L2tpObject.pap)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'> PAP";
tableHTML+= "<input class='radiocheckbox' type='checkbox' "+WebUtil.isMaster()+" name='ceap' ";
tableHTML += (this.L2tpObject.eap) ? "checked" : "";
tableHTML+= " onClick='L2tpConfig.onChangeL2tp()' />EAP";
tableHTML+="<input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cchap'";
if(this.L2tpObject.chap)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'> CHAP";
tableHTML+="<input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cmschap'";
if(this.L2tpObject.mschap)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'> MSCHAP";
tableHTML+="<input class='radiocheckbox' type='checkbox'  "+WebUtil.isMaster()+" name='cmschapv2'";
if(this.L2tpObject.mschapv2)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'> MSCHAPv2</td></tr>";
tableHTML+="<tr><td class='labelcell'>Primary DNS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='dns1' OnBlur='L2tpConfig.onChangeL2tp()'  "+WebUtil.isMaster()+" value='"+this.L2tpObject.dnsprimaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Secondary DNS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='dns2' OnBlur='L2tpConfig.onChangeL2tp()'  "+WebUtil.isMaster()+" value='"+this.L2tpObject.dnssecondaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Primary WINS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='wins1' OnBlur='L2tpConfig.onChangeL2tp()'  "+WebUtil.isMaster()+" value='"+this.L2tpObject.winsprimaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Secondary WINS Server</td>";
tableHTML+="<td><input class='textbox' type='textbox' name='wins2' OnBlur='L2tpConfig.onChangeL2tp()'  "+WebUtil.isMaster()+" value='"+this.L2tpObject.winssecondaryserver+"' size='10'></td></tr>";
tableHTML+="<tr><td class='labelcell'>Allow VIA to push subnets</td>";
tableHTML+="<td><input class='radiocheckbox'  "+WebUtil.isMaster()+" type='checkbox' id='allowViaSubnet'";
if(this.oldL2tpObject.allowViaSubnet)
tableHTML+=" checked";
tableHTML+="></td></tr>";
tableHTML+="</table></td></tr>";
var remove='';
if (!WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW))
{
remove=" style='display:none' ";
}
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>Address Pools</h3></div>";
tableHTML+="<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><th>Pool Name</th><th>Start Address</th><th>End Address</th><th>Actions</th></tr>";
for(n=0;n<this.L2tpObject.localpools.length;n++) {
if(this.L2tpObject.localpools[n]==null) continue;
tableHTML+="<tr>";
tableHTML+="<td>"+this.L2tpObject.localpools[n].name+"</td>";
tableHTML+="<td>"+this.L2tpObject.localpools[n].startip+"</td>";
tableHTML+="<td>"+this.L2tpObject.localpools[n].endip+"</td>";
tableHTML+="<td><input class='button' type='button' value='Edit'  OnClick=\"L2tpConfig.onL2tpPoolAdd('"+this.L2tpObject.localpools[n].name+"')\"> <input class='button' type='button' value='Delete' OnClick=\"L2tpConfig.onL2tpPoolDelete('"+this.L2tpObject.localpools[n].name+"')\"></td>";
tableHTML+="</tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='4' align='left'><input class='button' type='button'  value='Add' OnClick='L2tpConfig.onL2tpPoolAdd()'></td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'" + remove + "><h3>Source NAT</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 " + remove + ">" ;
tableHTML+="<tr><td class='labelcell' width='30%'" + remove + ">Enable Source NAT</td>";
tableHTML+="<td><input class='radiocheckbox' " + remove +"  "+WebUtil.isMaster()+" type='checkbox' name='csrcnatenabled'";
if(this.L2tpObject.srcnatenabled)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'></td></tr>";
tableHTML+="<tr><td class='labelcell' " + remove + ">NAT Pool</td>";
tableHTML+="<td><select "+WebUtil.isMaster()+" name='csrcnatpool' size='1'" + remove + ">";
tableHTML+="</select></td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'" + remove + "><h3> NAT-T</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 " + remove + ">" ;
tableHTML+="<tr><td class='labelcell' width='30%'" + remove + ">Enable NAT-T</td>";
tableHTML+="<td><input class='radiocheckbox' "+WebUtil.isMaster()+" type='checkbox' name='csrcnatTenabled'";
if(this.L2tpObject.srcnatTenabled)
tableHTML+=" checked";
tableHTML+=" OnClick='L2tpConfig.onChangeL2tp()'></table></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>Aggressive Mode</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td class='labelcell' width='30%'>IKE Aggressive Group Name</td>";
tableHTML+="<td><input class='textbox'  "+WebUtil.isMaster()+" type='textbox' maxlength=128 name='groupname' size='10' value='"+this.L2tpObject.groupname+"'>";
tableHTML+=" (Only needed for XAUTH)</td></tr>";
tableHTML+="</table></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>IP Compression</h3></div>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><td class='labelcell' width='30%'>Enable IP Compression</td>";
tableHTML+="<td><input class='radiocheckbox' type='checkbox'  id='ipcompression'";
if(this.L2tpObject.ipComEnabled)
tableHTML+=" checked";
tableHTML+="></table></td></tr>";
tableHTML+="<tr><td><div class='containerheader'><h3>IKE Server Certificate</h3></div>";
tableHTML+="<table width='100%' class='datatable'><tbody>";
tableHTML+="<tr><td class='labelcell' width='30%'>IKE Server Certificate Assigned for VPN-Client</td>";
tableHTML+="<td><select name='sc-client' onChange='L2tpConfig.onChangeL2tp()'>";
tableHTML+="<option value='--none--'>--NONE--</option>";
for(var key in serverList) {
var selected = (serverList[key].name == this.L2tpObject.serverCert) ? "selected" : "";
tableHTML+="<option value='"+serverList[key].name+"' "+selected+">"+serverList[key].name+"</option>";
}
tableHTML+= "</td></tr></tbody></table>";
tableHTML+= "</td></tr>";
tableHTML+="<tr><td><div id='CA_Certificate'></div></td></tr>";
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>IKE Shared Secrets</h3></div>";
tableHTML+="<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><th>Subnet</th><th>Subnet Mask Length</th><th>Key</th><th>Representation</th><th>Actions</th></tr>";
for(n=0;n<this.L2tpObject.ikesecrets.length;n++) {
if(this.L2tpObject.ikesecrets[n]==null) continue;
tableHTML+="<tr>";
tableHTML+="<td>"+this.L2tpObject.ikesecrets[n].ip+"</td>";
tableHTML+="<td>"+this.L2tpObject.ikesecrets[n].masklength+"</td>";
tableHTML+="<td>********</td>";
tableHTML+="<td>"+this.L2tpObject.ikesecrets[n].representation+"</td>";
tableHTML+="<td><input class='button' type='button'  value='Edit' "+WebUtil.isMaster()+" OnClick=\"L2tpConfig.onL2tpKeyAdd('"+
this.L2tpObject.ikesecrets[n].ip+"','"+
this.L2tpObject.ikesecrets[n].masklength+"','"+
escape(this.L2tpObject.ikesecrets[n].key)+"','"+
this.L2tpObject.ikesecrets[n].representation+"')"+
"\"> <input class='button' type='button' value='Delete' "+WebUtil.isMaster()+" OnClick=\"L2tpConfig.onL2tpKeyDelete('"+this.L2tpObject.ikesecrets[n].ip+"')\"></td>";
tableHTML+="</tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='5' align='left'><input class='button' type='button' value='Add' "+WebUtil.isMaster()+" OnClick='L2tpConfig.onL2tpKeyAdd()'></td>";
tableHTML+="</tr>";
tableHTML+="</table></td></tr>";
tableHTML+="<tr><td><div id='ike'></div></td></tr>";
tableHTML+="<tr><td><div id='dynamic'></div></td></tr>";
tableHTML+="<tr><td><div id='ca_cert'></div></td></tr>";
tableHTML+="<tr><td>";
tableHTML+=WebUtil.showApplyCommandBar("", "L2tpConfig.ToggleCommands(this)", "L2tpConfig.onL2tpApply()");
tableHTML+="</td></tr>";
tableHTML+="</table></div></div>"
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
this.displayIkePolicies();
this.displayDynamicMap();
this.certGroup();
this.showCACert();
if(errorstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errorstr;
}
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)) {
xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show ip nat pool");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode)) {
alert ("Error getting nat pools");
}
var vm=document.getElementsByName('csrcnatpool')[0];
if (dataNode != null) {
var tableNode = dataNode.childNodes[0];
vm.options[vm.options.length]=new Option('','');
for (n = 1; n < tableNode.childNodes.length; n++) {
var val=JsspCore.trim(tableNode.childNodes[n].childNodes[0].firstChild.nodeValue);
var sel=(this.L2tpObject.srcnatpool==val)?true:false;
vm.options[vm.options.length]=new Option(val,val);
vm.options[vm.options.length-1].selected=sel;
}
}
WebUtil.sortOptions(vm);
}
this.onChangeL2tp();
}
this.showCACert = function() {
var vm = document.getElementById("CA_Certificate");
var tableHTML = "";
tableHTML+="<div class='containerheader'><h3>CA Certificate Assigned for VPN-Clients</h3></div>";
tableHTML+="<table class='datatable zebrastrip'><tbody>";
tableHTML+="<th>CA Certificate</th><th>Action</th>";
var caCertCtr = 0;
for(var key in this.L2tpObject.cert.caCert) {
if(!this.L2tpObject.cert.caCert[key].del) {
caCertCtr+=1;
tableHTML += "<tr><td>"+this.L2tpObject.cert.caCert[key].name+"</td><td><input type='button' class='button' value=' Delete ' onClick='L2tpConfig.deleteCACert(\""+this.L2tpObject.cert.caCert[key].name+"\")' /></td></tr>";
}
}
if(caCertCtr == 0)
tableHTML+="<tr><td colspan='2'>None found</td></tr>";
tableHTML+="<tr class='datatableplaintr'><td colspan='2' align='left'><div id='newCACert'><input type='button' class='button' value=' Add ' onClick='L2tpConfig.addNewCACert()' /></div>";
tableHTML+="</td></tr></tbody></table>";
if(vm) {
vm.innerHTML = tableHTML;
vm.style.display = "block";
} else {
return tableHTML;
}
}
this.addNewCACert = function() {
CertMgr.getCertObj("TrustedCA", true);
var div_id = "newCACert";
var caList = CertMgr.cList;
var vm = document.getElementById(div_id);
var str = "";
str = "<table class='datatable' width='100%'><tbody>";
str += "<tr><td><select name='caSelection'>";
str += "<option value='--none--'>--NONE--</option>";
for(var key in caList) {
if(this.isCACertUsed(caList[key].name)) continue;
str += "<option value='"+caList[key].name+"'>"+caList[key].name+"</option>";
}
str += "</select></td><td>";
str += "<input type='button' class='button' value=' Done ' onClick='L2tpConfig.onAddNewCACert(\""+div_id+"\")' />&nbsp;<input type='button' class='button' value=' Cancel ' onClick='L2tpConfig.onCancelNewCACert(\""+div_id+"\")' />";
str += "</td></tr>";
str += "</tbody></table>";
if(vm) {
vm.innerHTML = str;
vm.style.display = 'block';
} else
return str;
}
this.isCACertUsed = function(name) {
for(var key in this.L2tpObject.cert.caCert) {
if(this.L2tpObject.cert.caCert[key].name == name && !this.L2tpObject.cert.caCert[key].del)
return true;
}
return false;
}
this.deleteCACert = function(name) {
if(!confirm("Are you sure you want to delete the assigned CA Certificate \""+name+"\"?")) return;
var caCert = this.L2tpObject.cert.caCert;
for(var key in caCert) {
if(caCert[key].name == name) {
caCert[key].del = true;
}
}
this.showCACert();
}
this.onCancelNewCACert = function(id) {
var vm = document.getElementById(id);
if(vm) {
vm.innerHTML = "<input type='button' class='button' value=' Add ' onClick='L2tpConfig.addNewCACert()' />";
vm.style.display = 'block';
}
}
this.onAddNewCACert = function(id) {
var vm = document.getElementsByName("caSelection")[0];
var selCert = vm.options[vm.selectedIndex].value;
var caCert = this.L2tpObject.cert.caCert;
if(selCert == "--none--") {
alert("Please choose a valid CA Certificate.");
} else {
if(!caCert[selCert])  {
caCert[selCert] = new Object();
caCert[selCert].name = selCert;
caCert[selCert].del  = false;
caCert[selCert].nadd = true;
} else if(caCert[selCert] && caCert[selCert].del) {
caCert[selCert].nadd = true;
caCert[selCert].del  = false;
}
}
this.onCancelNewCACert(id);
this.showCACert();
}
this.onL2tpApply = function()
{
if(this.L2tpObject.enabled) {
var nIndex=0;
for(k=0;k<this.L2tpObject.localpools.length;k++) {
if(this.L2tpObject.localpools[k]==null) continue;
nIndex++;
}
nIndex=0;
for(k=0;k<this.L2tpObject.ikesecrets.length;k++) {
if(this.L2tpObject.ikesecrets[k]==null) continue;
nIndex++;
}
}
var vm=document.getElementsByName('csrcnatpool')[0];
this.L2tpObject.srcnatpool=vm.value;
var commands=this.getCommands(false);
if(commands==null) return;
if(commands.length==0) {
var vm=WebUtil.show('result',true);
vm.innerHTML='NO CHANGES WERE MADE';
return;
}
var results='';
for(i=0;i<commands.length;i++) {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
var errstr = WebUtil.isError(dataNode);
if(errstr.match("Warning: ")) {
results += "<font color='red'>"+errstr+"</font><br />";
} else {
results+="<font color='red'>Error executing Command "+commands[i]+":"+errstr+"</font><br>";
}
}
}
if(results.length==0) results="<font color='blue'>Configuration Changes Successful</font>";
this.dFlag = false;
this.getL2tpConfigHTML(results,null);
}
this.convertLenToMask = function(ikenm)
{
var ones = Math.floor(ikenm/8);
var os = ikenm%8;
var netmask = "";
for(var inti = 0; inti < ones; inti++) {
if(inti)
netmask += ".";
netmask += "255";
}
var val = 0;
for(var inti = 0; inti < os; inti++) {
val += Math.pow(2,7-inti);
}
for(var inti = 4-ones; inti > 0; inti--) {
if(netmask.length==0)
netmask += "0";
else
netmask += ".0";
}
return netmask;
}
this.getCommands = function(bDisplay)
{
var commands=new Array();
var modecmd=false;
var defaultRole = "";
var vm=document.getElementsByName('groupname')[0];
if(vm.value==""){
alert("Please enter IKE Aggressive Group Name");
vm.focus();
return;
}
if(this.oldL2tpObject.groupname!=vm.value)
commands[commands.length]="crypto isakmp groupname \""+vm.value+"\"";
if(((this.oldL2tpObject.srcnatenabled!=this.L2tpObject.srcnatenabled)||
(this.oldL2tpObject.srcnatpool!=this.L2tpObject.srcnatpool)) && (defaultRole = this.getDefaultRole())) {
if(this.L2tpObject.srcnatenabled) {
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights \""+defaultRole+"\"");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (WebUtil.isError (dataNode)) {
alert("Error accessing the Value Pair: "+WebUtil.isError(dataNode));
WebUtil.stopWait();
return;
}
var index=-1;
for(n=0;n<dataNode.childNodes.length;n++) {
if((index==-1)&&(dataNode.childNodes[n].nodeName=='t'))
{
index=n;
}
}
var bFound=false;
var sessAclTable=dataNode.childNodes[index];
for(n=1;n<sessAclTable.childNodes.length;n++) {
var aclname=JsspCore.trim(sessAclTable.childNodes[n].childNodes[1].firstChild.nodeValue);
if(aclname=='srcnat')
bFound=true;
}
if(!bDisplay) {
commands[commands.length]="ip access-list session \"srcnat\"";
}
if(!bFound) {
if(bDisplay) {
commands[commands.length]="user-role \""+defaultRole+"\"";
commands[commands.length]="&nbsp;session-acl \"srcnat\" ";
commands[commands.length-1]+="position 3";
commands[commands.length]="!";
}
else {
commands[commands.length]="user-role \""+defaultRole+
"\" session-acl \"srcnat\" ";
commands[commands.length-1]+="position 3";
}
}
bFound=false;
var myDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show ip access-list \"srcnat\"");
var dataNode = null;
if (myDoc != null)
dataNode = WebUtil.getResult(myDoc);
if (!WebUtil.isError (dataNode))
bFound=true;
if(bFound) {
var tableNode=dataNode.childNodes[dataNode.childNodes.length-1];
bFound=false;
for(n=1;n<tableNode.childNodes.length;n++) {
var src=JsspCore.trim(tableNode.childNodes[n].childNodes[1].firstChild.nodeValue);
var dest=JsspCore.trim(tableNode.childNodes[n].childNodes[2].firstChild.nodeValue);
var service=JsspCore.trim(tableNode.childNodes[n].childNodes[3].firstChild.nodeValue);
var action=JsspCore.trim(tableNode.childNodes[n].childNodes[4].firstChild.nodeValue);
if((src=='user') &&(dest=='any') &&(service=='any') &&
(action=='src-nat'))
bFound=true;
}
}
if(bDisplay) {
commands[commands.length]="ip access-list session \"srcnat\"";
commands[commands.length]="&nbsp;user any any src-nat ";
if((this.L2tpObject.srcnatpool!=null)&&
(this.L2tpObject.srcnatpool.length>0))
commands[commands.length-1]+=
"pool \""+this.L2tpObject.srcnatpool+"\" ";
commands[commands.length-1]+="position 1";
commands[commands.length]="!";
}
else {
commands[commands.length]="ip access-list session \""+
"srcnat\" user any any src-nat ";
if((this.L2tpObject.srcnatpool!=null)&&
(this.L2tpObject.srcnatpool.length>0))
commands[commands.length-1]+=
"pool \""+this.L2tpObject.srcnatpool+"\" ";
commands[commands.length-1]+="position \"1\"";
}
}
else {
var defaultRole=this.getDefaultRole();
if(bDisplay) {
commands[commands.length]="user-role \""+defaultRole+"\"";
commands[commands.length]="&nbsp;no session-acl \"srcnat\"";
commands[commands.length]="!";
}
else {
commands[commands.length]="user-role \""+defaultRole+
"\" no session-acl \"srcnat\"";
}
}
}
var vm = document.getElementsByName("cxauth")[0];
if(this.oldL2tpObject.xauth != vm.checked) {
var cmd = "crypto-local isakmp xauth";
if(vm.checked)
commands[commands.length] = cmd;
else
commands[commands.length] = "no "+cmd;
}
var vm = document.getElementsByName("csrcnatTenabled")[0];
if(this.L2tpObject.srcnatTenabled != vm.checked){
var cmd = "crypto isakmp udpencap-behind-natdevice";
if(vm.checked)
commands[commands.length] = cmd +" "+"enable";
else
commands[commands.length] = cmd +" "+"disable";
}
var vm = document.getElementById("ipcompression");
if(this.L2tpObject.ipComEnabled != vm.checked){
var cmd = "crypto-local isakmp disable-ipcomp";
if(vm.checked)
commands[commands.length] = "no "+cmd;
else
commands[commands.length] = cmd;
}
var vm = document.getElementById("allowViaSubnet");
if(this.oldL2tpObject.allowViaSubnet != vm.checked){
var cmd = "crypto-local isakmp allow-via-subnet-routes";
if(!vm.checked)
commands[commands.length] = "no "+cmd;
else
commands[commands.length] = cmd;
}
var vpdnmodecmd="vpdn group l2tp$vpdn group l2tp ";
if(this.oldL2tpObject.enabled!=this.L2tpObject.enabled) {
if(bDisplay) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.enabled) {
if(bDisplay)
commands[commands.length]="&nbsp;enable";
else
commands[commands.length]=vpdnmodecmd+"enable";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;disable";
else
commands[commands.length]=vpdnmodecmd+"disable";
}
}
if(this.oldL2tpObject.eap != this.L2tpObject.eap) {
var vm = document.getElementsByName("ceap")[0];
var cmd = "ppp authentication EAP";
if(!modecmd) {
commands[commands.length] = "vpdn group l2tp";
modecmd = true;
}
if(vm.checked) {
commands[commands.length] = (bDisplay) ? "&nbsp;"+cmd : vpdnmodecmd+" "+cmd;
} else {
commands[commands.length] = (bDisplay) ? "&nbsp;no "+cmd : vpdnmodecmd+" no "+cmd;
}
}
if(this.oldL2tpObject.hellotime!=this.L2tpObject.hellotime) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(bDisplay)
commands[commands.length]="&nbsp;l2tp tunnel hello "+this.L2tpObject.hellotime;
else
commands[commands.length]=vpdnmodecmd+"l2tp tunnel hello "+this.L2tpObject.hellotime;
}
if(this.oldL2tpObject.pap!=this.L2tpObject.pap) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.pap) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication PAP";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication PAP";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication PAP";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication PAP";
}
}
if(this.oldL2tpObject.chap!=this.L2tpObject.chap) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.chap) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication CHAP";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication CHAP";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication CHAP";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication CHAP";
}
}
if(this.oldL2tpObject.mschap!=this.L2tpObject.mschap) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.mschap) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication MSCHAP";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication MSCHAP";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication MSCHAP";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication MSCHAP";
}
}
if(this.oldL2tpObject.mschapv2!=this.L2tpObject.mschapv2) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.mschapv2) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication MSCHAPv2";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication MSCHAPv2";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication MSCHAPv2";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication MSCHAPv2";
}
}
if(this.oldL2tpObject.cachesecureid!=this.L2tpObject.cachesecureid) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(this.L2tpObject.cachesecureid) {
if(bDisplay)
commands[commands.length]="&nbsp;ppp authentication CACHE-SECURID";
else
commands[commands.length]=vpdnmodecmd+"ppp authentication CACHE-SECURID";
}
else {
if(bDisplay)
commands[commands.length]="&nbsp;no ppp authentication CACHE-SECURID";
else
commands[commands.length]=vpdnmodecmd+"no ppp authentication CACHE-SECURID";
}
}
if(this.L2tpObject.cachesecureid) {
if(isNaN(parseInt(this.L2tpObject.cachesecureidtimeout)))
{
alert("SecurID Cache persistence timeout should be an integer value");
return null;
}
if(parseInt(this.L2tpObject.cachesecureidtimeout)<15)
{
alert("SecurID Cache persistence timeout should be at least 15 minutes");
return null;
}
}
if(this.oldL2tpObject.cachesecureidtimeout!=this.L2tpObject.cachesecureidtimeout) {
if(this.L2tpObject.cachesecureid) {
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
if(bDisplay)
commands[commands.length]="&nbsp;ppp securid cache "+this.L2tpObject.cachesecureidtimeout;
else
commands[commands.length]=vpdnmodecmd+"ppp securid cache "+this.L2tpObject.cachesecureidtimeout;
}
}
if((this.L2tpObject.dnsprimaryserver.length>0)
&&(this.L2tpObject.dnsprimaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.L2tpObject.dnsprimaryserver);
if(msg.length>0) {
alert("Enter a valid DNS primary server address");
return;
}
}
if((this.L2tpObject.dnssecondaryserver.length>0)
&&(this.L2tpObject.dnssecondaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.L2tpObject.dnssecondaryserver);
if(msg.length>0) {
alert("Enter a valid DNS secondary server address");
return;
}
}
if((this.L2tpObject.winsprimaryserver.length>0)
&&(this.L2tpObject.winsprimaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.L2tpObject.winsprimaryserver);
if(msg.length>0) {
alert("Enter a valid WINS primary server address");
return;
}
}
if((this.L2tpObject.winssecondaryserver.length>0)
&&(this.L2tpObject.winssecondaryserver!='0.0.0.0'))
{
var msg=WebUtil.validateIP(this.L2tpObject.winssecondaryserver);
if(msg.length>0) {
alert("Enter a valid WINS secondary server address");
return;
}
}
if((this.L2tpObject.dnsprimaryserver=='0.0.0.0') &&
(this.L2tpObject.dnssecondaryserver=='0.0.0.0') &&
((this.oldL2tpObject.dnssecondaryserver!=this.L2tpObject.dnssecondaryserver) ||(this.oldL2tpObject.dnsprimaryserver!=this.L2tpObject.dnsprimaryserver)))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
var cmd="no client configuration dns";
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+cmd;
}
else if((this.oldL2tpObject.dnsprimaryserver!=
this.L2tpObject.dnsprimaryserver)||
(this.oldL2tpObject.dnssecondaryserver!=
this.L2tpObject.dnssecondaryserver))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
var cmd="";
if((this.L2tpObject.dnsprimaryserver.length==0) &&
(this.L2tpObject.dnssecondaryserver.length==0))
cmd="no client configuration dns";
else if((this.L2tpObject.dnsprimaryserver.length==0) &&
(this.L2tpObject.dnssecondaryserver.length!=0))
cmd="client configuration dns "+this.L2tpObject.dnssecondaryserver;
else if((this.L2tpObject.dnsprimaryserver.length!=0) &&
(this.L2tpObject.dnssecondaryserver.length==0))
cmd="client configuration dns "+this.L2tpObject.dnsprimaryserver;
else
cmd="client configuration dns "+this.L2tpObject.dnsprimaryserver+
" "+this.L2tpObject.dnssecondaryserver;
if(cmd.length!=0) {
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+" "+cmd;
}
}
if((this.L2tpObject.winsprimaryserver=='0.0.0.0') &&
(this.L2tpObject.winssecondaryserver=='0.0.0.0') &&
((this.oldL2tpObject.winssecondaryserver!=this.L2tpObject.winssecondaryserver) ||(this.oldL2tpObject.winsprimaryserver!=this.L2tpObject.winsprimaryserver)))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
var cmd="no client configuration wins";
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+cmd;
}
else if((this.oldL2tpObject.winsprimaryserver!=
this.L2tpObject.winsprimaryserver)||
(this.oldL2tpObject.winssecondaryserver!=
this.L2tpObject.winssecondaryserver))
{
if(bDisplay &&!modecmd) {
commands[commands.length]="vpdn group l2tp";
modecmd=true;
}
var cmd="";
if((this.L2tpObject.winsprimaryserver.length==0) &&
(this.L2tpObject.winssecondaryserver.length==0))
cmd="no client configuration wins";
else if((this.L2tpObject.winsprimaryserver.length==0) &&
(this.L2tpObject.winssecondaryserver.length!=0))
cmd="client configuration wins "+this.L2tpObject.winssecondaryserver;
else if((this.L2tpObject.winsprimaryserver.length!=0) &&
(this.L2tpObject.winssecondaryserver.length==0))
cmd="client configuration wins "+this.L2tpObject.winsprimaryserver;
else
cmd="client configuration wins "+this.L2tpObject.winsprimaryserver+
" "+this.L2tpObject.winssecondaryserver;
if(cmd.length!=0) {
if(bDisplay)
commands[commands.length]="&nbsp;"+cmd;
else
commands[commands.length]=vpdnmodecmd+" "+cmd;
}
}
vm = document.getElementsByName("sc-client")[0];
var selServerCert = vm.options[vm.selectedIndex].value;
if(this.L2tpObject.cert.serverCert != selServerCert) {
var cmd = "crypto-local isakmp server-certificate \"";
if(selServerCert != "--none--") {
cmd = cmd + selServerCert+"\"";
commands[commands.length] = cmd;
} else {
if(this.L2tpObject.cert.serverCert) {
cmd = "no "+cmd+this.L2tpObject.cert.serverCert+"\"";
commands[commands.length] = cmd;
}
}
}
var caCert = this.L2tpObject.cert.caCert;
var caCertCmd = "crypto-local isakmp ca-certificate ";
for(var cKey in caCert) {
if(caCert[cKey].del)
commands[commands.length] = "no "+caCertCmd+"\""+caCert[cKey].name+"\"";
else if(caCert[cKey].nadd)
commands[commands.length] = caCertCmd+"\""+caCert[cKey].name+"\"";
}
if(modecmd && bDisplay)
commands[commands.length]="!";
for(i=0;i<this.oldL2tpObject.ikepolicies.length;i++) {
var oldObj=this.oldL2tpObject.ikepolicies[i];
var bFound=false;
var modecmd="crypto isakmp policy "+oldObj.priority;
var nocmd="no crypto isakmp policy "+oldObj.priority;
for(k=0;k<this.L2tpObject.ikepolicies.length;k++) {
var nocmdAdded=false;
if(this.L2tpObject.ikepolicies[k]==null) continue;
if(this.L2tpObject.ikepolicies[k].prio==oldObj.prio)
{
bFound=true;
var bChanged=false;
if (this.L2tpObject.ikepolicies[k].lifetime!= oldObj.lifetime)
{
if(!bChanged)
{
if(this.L2tpObject.ikepolicies[k].lifetime==null){
commands[commands.length]=nocmd;
nocmdAdded=true;
}
commands[commands.length]=modecmd;
bChanged=true;
}
if(this.L2tpObject.ikepolicies[k].lifetime!=null)
{
if(!bDisplay)
{
commands[commands.length]=modecmd+
" lifetime "+this.L2tpObject.ikepolicies[k].lifetime;
}
else
commands[commands.length]="&nbsp;lifetime "+this.L2tpObject.ikepolicies[k].lifetime;
}
}
if(this.L2tpObject.ikepolicies[k].encalgo!= oldObj.encalgo||nocmdAdded)
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+ " encryption "+this.L2tpObject.ikepolicies[k].encalgo;
}
else
commands[commands.length]="&nbsp;encryption "+this.L2tpObject.ikepolicies[k].encalgo;
}
if(this.L2tpObject.ikepolicies[k].version!=
oldObj.version||nocmdAdded)
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" version "+this.L2tpObject.ikepolicies[k].version;
}
else
commands[commands.length]="&nbsp;version "+this.L2tpObject.ikepolicies[k].version;
}
if(this.L2tpObject.ikepolicies[k].dsblPlc!=oldObj.dsblPlc)
{ if(this.L2tpObject.ikepolicies[k].dsblPlc=="checked")
{  if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" disable ";
}
else
commands[commands.length]="&nbsp;disable ";
} else
{   if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" no disable ";
}
else
commands[commands.length]="&nbsp;no disable ";
}
}
if(this.L2tpObject.ikepolicies[k].authalgo == "rsa-sig")
this.L2tpObject.ikepolicies[k].authalgo = "RSA";
if(this.L2tpObject.ikepolicies[k].authalgo.toUpperCase()!=
oldObj.authalgo ||nocmdAdded)
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" authentication "+this.L2tpObject.ikepolicies[k].authalgo;
}
else
commands[commands.length]="&nbsp;authentication "+this.L2tpObject.ikepolicies[k].authalgo;
}
if(this.L2tpObject.ikepolicies[k].hashalgo.toUpperCase()!=
oldObj.hashalgo||nocmdAdded)
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" hash "+this.L2tpObject.ikepolicies[k].hashalgo;
}
else
commands[commands.length]="&nbsp;hash "+this.L2tpObject.ikepolicies[k].hashalgo;
}
if(((this.L2tpObject.ikepolicies[k].prf != oldObj.prf) && (this.L2tpObject.ikepolicies[k].version.toLowerCase() == 'v2'))
||(nocmdAdded&&this.L2tpObject.ikepolicies[k].version.toLowerCase() == 'v2'))
{
if(!bChanged) {
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay) {
commands[commands.length] = modecmd + " prf " + this.L2tpObject.ikepolicies[k].prf;
}
else
commands[commands.length]="&nbsp;prf "+this.L2tpObject.ikepolicies[k].prf;
}
if((this.L2tpObject.ikepolicies[k].dhgroup!=
oldObj.dhgroup||nocmdAdded)&& (this.L2tpObject.ikepolicies[k].dhgroup != oldObj.dhgroup.substr(6)))
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" "+this.L2tpObject.ikepolicies[k].dhgroup.toLowerCase();
}
else
commands[commands.length]="&nbsp; "+this.L2tpObject.ikepolicies[k].dhgroup.toLowerCase();
}
if(bChanged && bDisplay)
commands[commands.length]="!";
}
}
if(!bFound)
commands[commands.length]="no "+modecmd;
}
for(i=0;i<this.L2tpObject.ikepolicies.length;i++) {
var Obj=this.L2tpObject.ikepolicies[i];
if(this.L2tpObject.ikepolicies[i]==null) continue;
var modecmd="crypto isakmp policy "+Obj.prio;
var bFound=false;
for(k=0;k<this.oldL2tpObject.ikepolicies.length;k++) {
if(this.oldL2tpObject.ikepolicies[k]==null) continue;
if(this.oldL2tpObject.ikepolicies[k].prio==Obj.prio)
{
bFound=true;
}
}
if(!bFound) {
commands[commands.length]=modecmd;
if(!bDisplay)
{
commands[commands.length]=modecmd+
" version "+Obj.version;
}
else
commands[commands.length]="&nbsp;version "+Obj.version;
if(this.L2tpObject.ikepolicies[k].dsblPlc=="checked")
{
if(!bDisplay)
{
commands[commands.length]=modecmd+
" disable ";
}
else
commands[commands.length]="&nbsp;disable ";
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" encryption "+Obj.encalgo;
}
else
commands[commands.length]="&nbsp;encryption "+Obj.encalgo;
if(!bDisplay)
{
commands[commands.length]=modecmd+
" authentication "+Obj.authalgo;
}
else
commands[commands.length]="&nbsp;authentication "+Obj.authalgo;
if(!bDisplay)
{
commands[commands.length]=modecmd+
" hash "+Obj.hashalgo;
}
else
commands[commands.length]="&nbsp;hash "+Obj.hashalgo;
if(Obj.version.toLowerCase() == 'v2') {
if(!bDisplay)
{
commands[commands.length]=modecmd + " prf " + Obj.prf;
}
else
commands[commands.length]="&nbsp;prf "+Obj.prf;
}
if(!bDisplay)
{
commands[commands.length]=modecmd+
" "+Obj.dhgroup.toLowerCase();
}
else
commands[commands.length]="&nbsp;"+Obj.dhgroup.toLowerCase();
if(Obj.lifetime!=null) {
if(!bDisplay)
{
commands[commands.length]=modecmd+
" lifetime "+Obj.lifetime;
}
else
commands[commands.length]="&nbsp;lifetime "+Obj.lifetime;
}
if(bDisplay)
commands[commands.length]="!";
}
}
for(i=0;i<this.oldL2tpObject.localpools.length;i++) {
var oldObj=this.oldL2tpObject.localpools[i];
var bFound=false;
for(k=0;k<this.L2tpObject.localpools.length;k++) {
if(this.L2tpObject.localpools[k]==null) continue;
var newObj=this.L2tpObject.localpools[k];
if(oldObj.name==newObj.name) {
bFound=true;
if((oldObj.startip!=newObj.startip)||
(oldObj.endip!=newObj.endip)) {
commands[commands.length]="ip local pool \""+newObj.name+
"\" \""+newObj.startip+"\" \""+newObj.endip+"\"";
}
}
}
if(!bFound)
commands[commands.length]="no ip local pool \""+oldObj.name+
"\"";
}
for(i=0;i<this.L2tpObject.localpools.length;i++) {
var oldObj=this.L2tpObject.localpools[i];
if(oldObj==null) continue;
var bFound=false;
for(k=0;k<this.oldL2tpObject.localpools.length;k++) {
if(this.oldL2tpObject.localpools[k]==null) continue;
var newObj=this.oldL2tpObject.localpools[k];
if(oldObj.name==newObj.name) {
bFound=true;
}
}
if(!bFound)
commands[commands.length]="ip local pool \""+oldObj.name+
"\" \""+oldObj.startip+"\" \""+oldObj.endip+"\"";
}
for(i=0;i<this.oldL2tpObject.ikesecrets.length;i++) {
var oldObj=this.oldL2tpObject.ikesecrets[i];
var bFound=false;
for(k=0;k<this.L2tpObject.ikesecrets.length;k++) {
if(this.L2tpObject.ikesecrets[k]==null) continue;
var newObj=this.L2tpObject.ikesecrets[k];
if(oldObj.ip==newObj.ip) {
bFound=true;
break;
}
}
var mask=this.convertLenToMask(oldObj.masklength);
var passwd = WebUtil.fixpasswdCMD(oldObj.key);
var reptype = "key";
if(!bFound)
{
if(oldObj && oldObj.representation.toLowerCase() ==  'hex-based'){
reptype = "key-hex";
}
if(!bDisplay){
if(reptype == 'key-hex'){
passwd = "abcdef";
}
cmd="no crypto isakmp \""+reptype+"\"";
cmd2=" address \""+oldObj.ip+"\" netmask \""+mask+"\""
commands[commands.length]=cmd+" \""+passwd +"\""+cmd2;
}
else
{
commands[commands.length]="no crypto isakmp \""+reptype+"\" ***** address "+oldObj.ip+" netmask "+ mask;
}
}
else {
if(newObj.dFlag) {
if(newObj && newObj.representation.toLowerCase() ==  'hex-based'){
reptype = "key-hex";
}
var mask=this.convertLenToMask(oldObj.masklength);
if(!bDisplay){
passwd = newObj.key;
cmd="crypto isakmp \""+reptype+"\"";
cmd2=" address "+oldObj.ip+" netmask "+ mask;
commands[commands.length]=cmd+" \""+passwd +"\""+cmd2;
} else{
commands[commands.length]="crypto isakmp \""+reptype+"\" ***** address \""+oldObj.ip+"\" netmask \""+ mask+"\"";
}
}
}
}
for(i=0;i<this.L2tpObject.ikesecrets.length;i++) {
var oldObj=this.L2tpObject.ikesecrets[i];
if(oldObj==null) continue;
var bFound=false;
for(k=0;k<this.oldL2tpObject.ikesecrets.length;k++) {
if(this.oldL2tpObject.ikesecrets[k]==null) continue;
var newObj=this.oldL2tpObject.ikesecrets[k];
if(oldObj.ip==newObj.ip) {
bFound=true;
}
}
if(!bFound)
{
var reptype = "";
if(oldObj && oldObj.representation.toLowerCase() ==  'hex-based'){
reptype = "key-hex";
}
else{
reptype = "key";
}
if(!bDisplay) {
cmd="crypto isakmp \""+reptype+"\"";
cmd2=" address \""+oldObj.ip+"\" netmask \""+oldObj.masklength+"\"";
commands[commands.length]=cmd+" \""+WebUtil.fixpasswdCMD(oldObj.key) +"\""+cmd2;
}
else
commands[commands.length]="crypto isakmp \""+reptype+"\" ***** address \""+oldObj.ip+"\" netmask \""+ oldObj.masklength+"\"";
}
}
var dcmds = [];
for(i=0;i<this.oldL2tpObject.cryptodynamicmaps.length;i++)
{
var oldObj=this.oldL2tpObject.cryptodynamicmaps[i];
var bFound=false;
var modecmd="crypto dynamic-map "+oldObj.name + " " + oldObj.number;
var nocmd="no crypto dynamic-map "+oldObj.name + " " + oldObj.number;
var mapnum = {};
if (oldObj == null) continue;
for(k=0;k<this.L2tpObject.cryptodynamicmaps.length;k++)
{
if(this.L2tpObject.cryptodynamicmaps[k]==null) continue;
mapnum[this.L2tpObject.cryptodynamicmaps[k].number.toString()]=true;
if(this.L2tpObject.cryptodynamicmaps[k].name==oldObj.name && this.L2tpObject.cryptodynamicmaps[k].number==oldObj.number)
{
bFound=true;
var bChanged=false;
modecmd = "crypto dynamic-map " + oldObj.name + " " + this.L2tpObject.cryptodynamicmaps[k].number;
if(oldObj.version != this.L2tpObject.cryptodynamicmaps[k].version)
{
if(!bChanged)
{   commands[commands.length]=modecmd;
bChanged=true;
}
if(!bDisplay)
{
commands[commands.length] = modecmd + " version v" + this.L2tpObject.cryptodynamicmaps[k].version;
}
else
commands[commands.length] =  "&nbsp;version v" + this.L2tpObject.cryptodynamicmaps[k].version;
}
if(oldObj.pfs != this.L2tpObject.cryptodynamicmaps[k].pfs)
{
if(!bChanged)
{   commands[commands.length]=modecmd;
bChanged=true;
}
if(this.L2tpObject.cryptodynamicmaps[k].pfs == "")
{
if(!bDisplay)
{
commands[commands.length]= modecmd + " no set pfs";
}
else
commands[commands.length]= "&nbsp;no set pfs";
}
else
{
if(!bDisplay)
{
commands[commands.length]= modecmd + " set pfs "+ this.L2tpObject.cryptodynamicmaps[k].pfs;
}
else
commands[commands.length]= "&nbsp;set pfs "+ this.L2tpObject.cryptodynamicmaps[k].pfs;
}
}
if(oldObj.dsblDncMp != this.L2tpObject.cryptodynamicmaps[k].dsblDncMp)
{
if(!bChanged)
{
commands[commands.length]=modecmd;
bChanged=true;
}
if(this.L2tpObject.cryptodynamicmaps[k].dsblDncMp=="checked")
{if(!bDisplay)
{
commands[commands.length] = modecmd + " disable" ;
}
else
commands[commands.length] = "&nbsp;disable" ;
} else
{if(!bDisplay)
{
commands[commands.length] = modecmd + " no disable" ;
}
else
commands[commands.length] =  "&nbsp;no disable" ;
}
}
if(oldObj.transformsets != this.L2tpObject.cryptodynamicmaps[k].transformsets)
{
if(!bChanged)
{   commands[commands.length]=modecmd;
bChanged=true;
}
if(this.L2tpObject.cryptodynamicmaps[k].transformsets == null || this.L2tpObject.cryptodynamicmaps[k].transformsets == "")
{
commands[commands.length] = modecmd + " no set transform-set"
}
else
{
if(!bDisplay)
{
commands[commands.length]=modecmd + " set transform-set "+ this.getTransformSet(this.L2tpObject.cryptodynamicmaps[k].transformsets);
}
else
commands[commands.length]= "&nbsp;set transform-set "+ this.getTransformSet(this.L2tpObject.cryptodynamicmaps[k].transformsets);
}
}
if(oldObj.lifetimesecs != this.L2tpObject.cryptodynamicmaps[k].lifetimesecs)
commands[commands.length] = this.buildLifeTimeCmdOnEdit(this.L2tpObject.cryptodynamicmaps[k].lifetimesecs,"seconds",bDisplay,modecmd);
var oldLifeTime = (oldObj.lifetimekb == "N/A")?null:oldObj.lifetimekb;
var newLifeTime = (this.L2tpObject.cryptodynamicmaps[k].lifetimekb == "N/A")?null:this.L2tpObject.cryptodynamicmaps[k].lifetimekb;
if(oldLifeTime != newLifeTime)
commands[commands.length] = this.buildLifeTimeCmdOnEdit(newLifeTime,"kilobytes",bDisplay,modecmd);
}
}
if (!bFound) {
dcmds[dcmds.length] = nocmd;
if (mapnum[oldObj.number.toString()]==null) {
dcmds[dcmds.length]="no crypto map global-map "+ oldObj.number;
}
}
}
commands = commands.concat(dcmds);
for(i=0;i<this.L2tpObject.cryptodynamicmaps.length;i++)
{
var list_obj = this.L2tpObject.cryptodynamicmaps[i];
if(this.L2tpObject.cryptodynamicmaps[i]==null) continue;
var modecmd="crypto dynamic-map  " + list_obj.name;
var nocmd="no crypto dynamic-map " + list_obj.name;
var bFound=false;
for(k=0;k<this.oldL2tpObject.cryptodynamicmaps.length;k++)
{
var oldObj = this.oldL2tpObject.cryptodynamicmaps[k];
if(this.oldL2tpObject.cryptodynamicmaps[k]==null) continue;
if(this.oldL2tpObject.cryptodynamicmaps[k].name==list_obj.name && this.oldL2tpObject.cryptodynamicmaps[k].number==list_obj.number)
{
bFound=true;
}
}
if(!bFound)
{
if(list_obj.number)
{
modecmd = modecmd + " " + list_obj.number;
commands[commands.length] = modecmd;
}
if(list_obj.version)
{
if(!bDisplay)
{
commands[commands.length] = modecmd + " version v" + list_obj.version;
}
else
commands[commands.length] = "&nbsp;version v" + list_obj.version;
}
if(list_obj.dsblDncMp=="checked")
{
if(!bDisplay)
{
commands[commands.length] = modecmd + " disable"
}
else
commands[commands.length] = "&nbsp;disable" ;
}
if(list_obj.pfs)
{
if(!bDisplay)
{
commands[commands.length]= modecmd + " set pfs "+ list_obj.pfs;
}
else
commands[commands.length]="&nbsp;set pfs "+ list_obj.pfs;
}
if(list_obj.transformsets)
{
if(!bDisplay)
{
commands[commands.length]= modecmd + " set transform-set "+ this.getTransformSet(list_obj.transformsets);
}
else
commands[commands.length]="&nbsp;set transform-set "+ this.getTransformSet(list_obj.transformsets);
}
if(list_obj.lifetimesecs != null)commands[commands.length] = this.buildLifeTimeCmdOnNew(list_obj.lifetimesecs,"seconds",bDisplay,modecmd);
if(list_obj.lifetimekb != null)commands[commands.length] = this.buildLifeTimeCmdOnNew(list_obj.lifetimekb,"kilobytes",bDisplay,modecmd);
commands[commands.length]="crypto map global-map "+ list_obj.number + " ipsec-isakmp dynamic "+list_obj.name;
}
}
if(this.L2tpObject.cert_group.length >0) {
var cgroup_cmd = "crypto-local isakmp certificate-group server-certificate ";
for(i=0;i<this.L2tpObject.cert_group.length;i++) {
var list_obj = this.L2tpObject.cert_group[i];
if (list_obj == null) continue;
var bFound=false;
for(k=0;k<this.oldL2tpObject.cert_group.length;k++)
{
if(this.oldL2tpObject.cert_group[k]==null) continue;
if(this.oldL2tpObject.cert_group[k].server==list_obj.server && this.oldL2tpObject.cert_group[k].ca_cert==list_obj.ca_cert)
{
bFound=true;
}
}
if(!bFound)
{
commands[commands.length] = cgroup_cmd + list_obj.server + " ca-certificate " + list_obj.ca_cert;
}
}
}
if(this.oldL2tpObject.cert_group.length >0) {
var cgroup_cmd = "no crypto-local isakmp certificate-group server-certificate ";
for(i=0;i<this.oldL2tpObject.cert_group.length;i++) {
var list_obj = this.oldL2tpObject.cert_group[i];
if (list_obj == null) continue;
var bFound=false;
for(k=0;k<this.L2tpObject.cert_group.length;k++)
{
if(this.L2tpObject.cert_group[k]==null) continue;
if(this.L2tpObject.cert_group[k].server==list_obj.server && this.L2tpObject.cert_group[k].ca_cert==list_obj.ca_cert)
{
bFound=true;
}
}
if(!bFound)
{
commands[commands.length] = cgroup_cmd + list_obj.server
}
}
}
return commands;
}
this.getTransformSet = function(transformsets){
var newSet =  new Array();
if(transformsets != null){
var transArr = transformsets.split(',');
newSet = transArr.join(" ");
}
return newSet;
}
this.buildLifeTimeCmdOnEdit= function(lifetime,lifetimeType,bDisplay,modecmd)
{
if(lifetime == "" || lifetime == null)
return modecmd + " no set security-association lifetime "+lifetimeType;
else if(lifetime != null){
return (!bDisplay)?modecmd + " set security-association lifetime "+lifetimeType+" "+lifetime:"&nbsp;set security-association lifetime "+lifetimeType+" "+lifetime;
}
}
this.buildLifeTimeCmdOnNew =  function(lifetime,lifetimeType,bDisplay,modecmd){
if(lifetime && lifetime != null){
return (!bDisplay)?modecmd + " set security-association lifetime "+lifetimeType+" "+lifetime:"&nbsp;set security-association lifetime "+lifetimeType+" "+lifetime;
}
}
this.ToggleCommands = function(srcElt)
{
var vm=document.getElementsByName('csrcnatpool')[0];
this.L2tpObject.srcnatpool=vm.value;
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
var commands = L2tpConfig.getCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
}
if (text.length==0)
{
text += WebUtil.noChangeMsg;
}
cmdtext.innerHTML =text;
}
}
this.onAddL2tpPool = function(pname)
{
var vm=document.getElementsByName('poolname')[0];
var ip=vm.value;
if(ip.length==0 || (JsspCore.trim( ip ) == null) ) {
alert("Enter a valid poolname");
vm.select();
return;
}
var vm=document.getElementsByName('sip')[0];
var masklength=vm.value;
if( WebUtil.validateIP( masklength ) != "" ) {
alert("Enter a valid start address");
vm.select();
return;
}
var vm=document.getElementsByName('eip')[0];
var endip=vm.value;
if( WebUtil.validateIP( endip ) != "" ) {
alert( "Enter a valid end address." );
vm.select();
return;
}
if(pname!='null') {
for(n=0;n<this.L2tpObject.localpools.length;n++) {
if(this.L2tpObject.localpools[n]==null) continue;
if(this.L2tpObject.localpools[n].name==pname)
{
this.L2tpObject.localpools[n].startip=masklength;
this.L2tpObject.localpools[n].endip=endip;
L2tpConfig.getL2tpConfigHTML(null,false);
return;
}
}
}
for(n=0;n<this.L2tpObject.localpools.length;n++) {
if(this.L2tpObject.localpools[n]==null) continue;
if(this.L2tpObject.localpools[n].name==ip)
{
alert("An Address Pool with this entry is already added");
return;
}
}
var len=this.L2tpObject.localpools.length;
this.L2tpObject.localpools[len]=new Object();
this.L2tpObject.localpools[len].name=ip;
this.L2tpObject.localpools[len].startip=masklength;
this.L2tpObject.localpools[len].endip=endip;
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onAddL2tpKey = function(kip)
{
var hexReg = new RegExp( /^[0-9A-Fa-f]+$/ );
var vm=document.getElementsByName('subnet')[0];
var repTypeVal = document.getElementById("repType").value;
var ip=vm.value;
if(ip.length==0)
{
alert("Enter a valid subnet");
return;
}
var vm=document.getElementsByName('subnetmasklength')[0];
var masklength=vm.value;
if(masklength.length==0)
{
alert("Enter a valid subnet mask length");
return;
}
var vm=document.getElementsByName('key')[0];
var key=vm.value;
if(key.length <6 || key.length > 64 )
{
alert("IKE Shared Secret must be between 6-64 characters.");
vm.focus();
return;
}
if(key && repTypeVal.toLowerCase() == 'hex-based' && !hexReg.test(key) && key != '********'){
alert("Please enter valid Hex characters");
vm.focus();
return;
}
var vm=document.getElementsByName('verifykey')[0];
if(key!=vm.value)
{
alert("The IKE Shared Secret entries do not match");
return;
}
if(kip!=null) {
var len=this.L2tpObject.ikesecrets.length;
for(k=0;k<len;k++) {
if(this.L2tpObject.ikesecrets[k]==null)
continue;
if(this.L2tpObject.ikesecrets[k].ip==null)
continue;
if(kip==this.L2tpObject.ikesecrets[k].ip) {
this.L2tpObject.ikesecrets[k].masklength=masklength;
this.L2tpObject.ikesecrets[k].key=key;
this.L2tpObject.ikesecrets[k].representation=repTypeVal;
this.L2tpObject.ikesecrets[k].edit=true;
L2tpConfig.getL2tpConfigHTML(null,false);
return;
}
}
}
for(n=0;n<this.L2tpObject.ikesecrets.length;n++) {
if(this.L2tpObject.ikesecrets[n]==null)
continue;
if(this.L2tpObject.ikesecrets[n].ip==null)
continue;
if(this.L2tpObject.ikesecrets[n].ip==ip)
{
alert("A IKE Shared secret with this entry is already added");
return;
}
}
var len=this.L2tpObject.ikesecrets.length;
this.L2tpObject.ikesecrets[len]=new Object();
this.L2tpObject.ikesecrets[len].ip=ip;
this.L2tpObject.ikesecrets[len].masklength=masklength;
this.L2tpObject.ikesecrets[len].representation=repTypeVal;
this.L2tpObject.ikesecrets[len].key=key;
this.L2tpObject.ikesecrets[len].dFlag=false;
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onL2tpPoolAdd = function(pname)
{
var tableHTML = "<DIV id=titlenbuttons>";
if(pname==null)
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > IPSEC > </em> Add Address Pool</H2>";
else
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > IPSEC > </em> Edit Address Pool("+pname+")</H2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2tpConfig.getL2tpConfigHTML(null,true)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Pool Name</td>";
var startip='';
var endip='';
if(pname!=null) {
for(n=0;n<this.L2tpObject.localpools.length;n++) {
if(this.L2tpObject.localpools[n]==null) continue;
if(this.L2tpObject.localpools[n].name==pname) {
startip=this.L2tpObject.localpools[n].startip;
endip=this.L2tpObject.localpools[n].endip;
}
}
}
tableHTML +=
"<td><input type=\"text\" length=\"10\" maxlength=128 name=\'poolname\'";
if(pname!=null)
tableHTML+=" value='"+pname+"' disabled";
tableHTML += "></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Start Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'sip\'";
tableHTML +=" value='"+startip+"'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>End Address</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'eip\'";
tableHTML +=" value='"+endip+"'></td> </tr>";
tableHTML +=
"<tr class=\"darkrow\"><td colspan=\"2\" align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"L2tpConfig.onAddL2tpPool('"+pname+"')\"></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.onL2tpKeyAdd = function(ip,len,key,representationVal)
{
var tableHTML = "<DIV id=titlenbuttons>";
if(ip==null)
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > IPSEC> </em> Add IKE Secret</H2>";
else
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > IPSEC > </em> Edit IKE Secret("+ip+")</H2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick='L2tpConfig.setFlag(\""+ip+"\", false);L2tpConfig.getL2tpConfigHTML(null,true)' type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Subnet</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'subnet\'";
if(ip!=null)
tableHTML+=" value='"+ip+"' disabled";
else
tableHTML+=" value='0.0.0.0'";
tableHTML += "></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Subnet Mask</td>";
tableHTML +=
"<td><input type=\"text\" length=\"10\" name=\'subnetmasklength\'";
if((len!=null) &&(len.indexOf('.')!=-1)) {
tableHTML+=" value='"+len+"'";
}
else if(len!=null) {
value=this.convertLenToMask(parseInt(len));
tableHTML+=" disabled value='"+value+"'";
}
else if(len==null)
tableHTML+=" value='0.0.0.0'";
tableHTML +="></td> </tr>";
if(ip==null)
tableHTML+="<tr><td class='labelcell' colspan='2'><font color='blue'>(Please use the defaults 0.0.0.0 for the Subnet and Subnet mask if you do not intend to have multiple pre-shared keys)</font></td></tr>";
var repOpt = "";
var repOptArrLen = repOptArr.length;
for(var k = 0; k < repOptArrLen; k++){
if(repOptArr[k] == representationVal){
repOpt +="<option value='"+repOptArr[k]+"' selected='selected'>"+repOptArr[k]+"</option>";
}else{
repOpt +="<option value='"+repOptArr[k]+"'>"+repOptArr[k]+"</option>";
}
}
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Representation Type</td><td><select id='repType' onchange='WebUtil.clearPassword(\"key\", \"verifykey\");'>"+repOpt+"</select></td></tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IKE Shared Secret</td>";
tableHTML +=
"<td><input type=\"password\" length=\"10\" maxlength=128 name=\'key\'";
if(key!=null) {
key = unescape(key);
tableHTML+=" value='"+key+"'";
}
tableHTML +=" onFocus='WebUtil.clearPassword(\"key\", \"verifykey\");L2tpConfig.setFlag(\""+ip+"\", true);'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Verify IKE Shared Secret</td>";
tableHTML +=
"<td><input type=\"password\" length=\"10\" maxlength=128 name=\'verifykey\'";
if(key!=null)
tableHTML+=" value='"+key+"'";
tableHTML +="></td> </tr>";
tableHTML +=
"<tr class=\"darkrow\"><td colspan=\"2\" align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"L2tpConfig.onAddL2tpKey('"+ip+"')\"></td></tr>";
tableHTML += "</table>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.setFlag = function(ip, flag) {
if(!ip) return !flag;
var newObj = this.L2tpObject.ikesecrets;
var count  = 0;
for(var ab=0; ab<newObj.length; ab++) {
if(newObj[ab] && newObj[ab].ip == ip)
newObj[ab].dFlag = flag;
}
}
this.IKE_PRIORITY="Protection suite priority";
this.IKE_DEFAULT_PRIORITY="Default protection suite";
this.IKE_DEFAULT_RAP="Default RAP";
this.IKE_DEFAULT_CLUSTER="Default Cluster";
this.IKE_DEFAULT_IKEV2="Default IKEv2";
this.IKE_DEFAULT_SUITEB="Default Suite-B";
this.IKE_ENC_ALGO="encryption algorithm:";
this.IKE_HASH_ALGO="hash algorithm:";
this.IKE_AUTH_ALGO="authentication method:";
this.IKE_DH_GROUP="Diffie-Hellman Group:";
this.IKE_LIFETIME="lifetime:";
this.IKE_VERSION="Version";
this.IKE_PRF="PRF method:";
this.displayIkePolicies = function ()
{
var tableHTML= "<div class='containerheader' align='left'><h3>IKE Policies</h3></div>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody>";
tableHTML+="<tr><th>Version</th><th>Priority</th><th>Encryption</th><th>Hash</th><th>Authentication</th><th>PRF</th><th>Group</th><th>Lifetime(secs)</th><th>Action</th></tr>";
var rowOdd=true;
for(n=0;n<this.L2tpObject.ikepolicies.length;n++) {
if(this.L2tpObject.ikepolicies[n]==null) continue;
var rowClass=rowOdd?'darkrow':'lightrow';
rowOdd=!rowOdd;
tableHTML+="<tr class='"+rowClass+"'>";
tableHTML+="<td>"+this.L2tpObject.ikepolicies[n].version+"</td>";
tableHTML+="<td>"+this.L2tpObject.ikepolicies[n].prio+"</td>";
var enc=this.L2tpObject.ikepolicies[n].encalgo;
var hash=this.L2tpObject.ikepolicies[n].hashalgo;
var auth=this.L2tpObject.ikepolicies[n].authalgo;
var prf= (this.L2tpObject.ikepolicies[n].version == 'v2')?this.L2tpObject.ikepolicies[n].prf:'--';
var dhgroup=this.L2tpObject.ikepolicies[n].dhgroup;
var lifetime=this.L2tpObject.ikepolicies[n].lifetime;
if(hash=='sha') hash="SHA";
else if(hash=='md5') hash="MD5";
if(auth=='rsa-sig') auth="RSA";
else if(auth=='pre-share') auth="PRE-SHARE";
else if(auth=='ecdsa-256') auth="ECDSA-256";
else if(auth=='ecdsa-384') auth="ECDSA-384";
if(dhgroup=='2') dhgroup="GROUP 2";
else if(dhgroup=='1') dhgroup="GROUP 1";
else if(dhgroup=='14') dhgroup="GROUP 14";
if(lifetime==null) lifetime="[300 - 86400]";
tableHTML+="<td>"+this.L2tpObject.ikepolicies[n].encalgo+"</td>";
tableHTML+="<td>"+hash+"</td>";
tableHTML+="<td>"+auth+"</td>";
tableHTML+="<td>"+prf+"</td>";
tableHTML+="<td>"+dhgroup+"</td>";
tableHTML+="<td>"+lifetime+"</td>";
var dis=(this.L2tpObject.ikepolicies[n].priority > 10000)?' disabled ':'';
tableHTML+="<td><input type='button' value=' Edit ' class='button'  "+WebUtil.isMaster()+" onClick=\"L2tpConfig.onEdit('"+n+"')\""+SwitchMainTree.shouldEnable()+"> <input type='button' value=' Delete '  "+WebUtil.isMaster()+dis+" class='button' onClick=\"L2tpConfig.onDelete('"+this.L2tpObject.ikepolicies[n].prio+"')\""+SwitchMainTree.shouldEnable()+"></td></tr>";
}
tableHTML+="<tr class='darkrow datatableplaintr'><td colspan='9'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick='L2tpConfig.addNewPolicy()'"+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML+="</table></div></div><div id='add'></div>";
var vm=WebUtil.show('ike',true);
vm.innerHTML=tableHTML;
}
this.displayDynamicMap = function ()
{
this.current_dynamic_names = new Array();
this.dynamic_map_array = "";
var tableHTML= "<div class='containerheader' align='left'><h3>IPSec Dynamic Map</h3></div>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody>";
tableHTML+="<tr><th>Name</th><th>Priority</th><th>Version</th><th>PFS (Group)</th><th>Transform</th><th>Lifetime(secs)</th><th>Action</th></tr>";
this.dynamic_map_array = this.L2tpObject.cryptodynamicmaps;
var rowOdd=true;
for(n=0;n<this.dynamic_map_array.length;n++) {
if(this.dynamic_map_array[n]==null) continue;
var rowClass=rowOdd?'darkrow':'lightrow';
rowOdd=!rowOdd;
tableHTML+="<tr class='"+ rowClass +"'>";
tableHTML+="<td>"+ this.dynamic_map_array[n].name +"</td>";
tableHTML+="<td>"+ this.dynamic_map_array[n].number +"</td>";
tableHTML+="<td>"+ "V" + this.dynamic_map_array[n].version +"</td>";
var transformset=this.dynamic_map_array[n].transformsets;
transformset = (transformset != null)?transformset:"";
var dhgroup=(this.dynamic_map_array[n].pfs=='')?'No Group':this.dynamic_map_array[n].pfs;
var lifetimesecs=this.dynamic_map_array[n].lifetimesecs;
var lifetimekb=this.dynamic_map_array[n].lifetimekb;
if(lifetimesecs==null) lifetimesecs="[300 - 86400]";
tableHTML+="<td>" + dhgroup + "</td>";
tableHTML+="<td>" + transformset + "</td>";
tableHTML+="<td>" + lifetimesecs + "</td>";
var dis=(this.dynamic_map_array[n].number > 10000)?' disabled ':'';
tableHTML+="<td><input type='button' value=' Edit ' class='button'  "+WebUtil.isMaster()+" onClick=\"L2tpConfig.onDynamicEdit('"+n+"')\""+SwitchMainTree.shouldEnable()+"> <input type='button' value=' Delete '  "+WebUtil.isMaster()+dis+" class='button' onClick=\"L2tpConfig.onDynamicDelete('" + this.dynamic_map_array[n].name + "', '" + this.dynamic_map_array[n].number + "')\""+SwitchMainTree.shouldEnable()+"></td></tr>";
}
tableHTML+="<tr class='darkrow datatableplaintr'><td colspan='7'><input type='button' value=' Add '  "+WebUtil.isMaster()+" class='button' onClick='L2tpConfig.addDynamicMap()'"+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML+="</table></div></div><div id='add'></div>";
var vm=WebUtil.show('dynamic',true);
vm.innerHTML=tableHTML;
}
this.certGroup = function ()
{
this.current_cert_group = new Array();
this.cert_group_array = "";
this.getCertificateGroup();
var tableHTML= "<div class='containerheader' align='left'><h3>Certificate Groups for VPN-Clients</h3></div>";
tableHTML+="<div id='add_cacert' style='width:700px;'>";
tableHTML+="<table class='datatable'><tbody>";
tableHTML+="<tr style='width:500px;'>";
tableHTML+="<td align='left' class='labelcell'>Server Certificate</td>";
tableHTML+="<td width='5%'>";
tableHTML+="<select id='server_cert_id' name='server_cert'>";
tableHTML+="<option value=''>-- Select Server Cert--</option>";
for(var i=0;i<this.servers.length;i++) {
tableHTML+="<option value='"+ this.servers[i] +"'>" + this.servers[i] + "</option>";
}
tableHTML+="</select>";
tableHTML+="</td>";
tableHTML+="<td align='left' class='labelcell'>CA Certificate</td>";
tableHTML+="<td width='5%'>";
tableHTML+="<select id='ca_cert_id' name='ca_cert'>";
tableHTML+="<option value=''>-- Select CA Cert--</option>";
for(var i=0;i<this.ca_cert.length;i++) {
tableHTML+="<option value='"+ this.ca_cert[i] +"'>" + this.ca_cert[i] + "</option>";
}
tableHTML+="</select>";
tableHTML+="</td>";
tableHTML+="<td></td><td align='left'><input type='button' onclick='L2tpConfig.onAddCAGroup(null)' class='button' value='Add' name='addntpbtn'>&nbsp;</td>";
tableHTML+="</tr>";
tableHTML+="</tbody></table>";
tableHTML+="</div>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody>";
tableHTML+="<tr><th>Server Certificate</th><th>CA Certificate</th><th>Action</th></tr>";
this.cert_group_array = this.L2tpObject.cert_group;
var rowOdd=true;
for(n=0;n<this.cert_group_array.length;n++) {
if(this.cert_group_array[n]==null) continue;
var rowClass=rowOdd?'darkrow':'lightrow';
rowOdd=!rowOdd;
tableHTML+="<tr class='"+ rowClass +"'>";
tableHTML+="<td>"+ this.cert_group_array[n].server +"</td>";
tableHTML+="<td>"+ this.cert_group_array[n].ca_cert +"</td>";
tableHTML += "<td>";
tableHTML += "<input type='button' value=' Delete ' class='button' onClick=\"L2tpConfig.onCaCertDelete('" + this.cert_group_array[n].server + "')\"" + SwitchMainTree.shouldEnable() + "></td></tr>";
}
tableHTML+="</table></div></div>";
var vm=WebUtil.show('ca_cert',true);
vm.innerHTML=tableHTML;
}
this.getCertificateGroup = function() {
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show crypto-local pki ServerCert");
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" + WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
if(dataNode)
var rows = dataNode.getElementsByTagName('r');
this.servers = new Array();
for(n=0;n<rows.length;n++)
{
var server=rows[n].childNodes[0].firstChild.nodeValue;
var index=this.servers.length;
this.servers[index]=new Object();
this.servers[index]=server;
}
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?show crypto-local isakmp ca-certificate");
var dataNode = null;
if (xDoc != null) dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting the information:" + WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
if(dataNode)
var rows = dataNode.getElementsByTagName('r');
this.ca_cert = new Array();
for(n=0;n<rows.length;n++)
{
var ca_cert=rows[n].childNodes[0].firstChild.nodeValue;
var index=this.ca_cert.length;
this.ca_cert[index]=new Object();
this.ca_cert[index]=ca_cert;
}
}
this.onAddCAGroup = function() {
var server = document.getElementsByName('server_cert')[0].value;
var ca_cert = document.getElementById('ca_cert_id').value;
if(server==""||ca_cert==""){
alert("Both  Server Certificate and CA Certificate should be selected.");
return;
}
if(server == "" || ca_cert == "") {
alert("Please select both CA and Server Certificate");
return;
}
var is_exists = false;
var len = this.L2tpObject.cert_group.length;
for(var i=0;i<len;i++) {
if(this.L2tpObject.cert_group[i] &&
server == this.L2tpObject.cert_group[i].server) {
is_exists = true;
len = i;
break;
}
}
if(is_exists) {
this.L2tpObject.cert_group[len].ca_cert = ca_cert;
} else {
this.L2tpObject.cert_group[len] = new Object();
this.L2tpObject.cert_group[len].server = server;
this.L2tpObject.cert_group[len].ca_cert = ca_cert;
}
this.certGroup();
}
this.doesPriorityExist = function (prio)
{
for(n=0;n<this.L2tpObject.ikepolicies.length;n++) {
if(this.L2tpObject[n]==null) continue;
if(this.L2tpObject[n].prio==prio)
return true;
}
return false;
}
this.cancel = function()
{
WebUtil.show('add',false);
}
this.onDelete= function(prio)
{
if(!confirm("Are you sure you want to delete this IKE Policy ?"))
return;
for(n=0;n<this.L2tpObject.ikepolicies.length;n++) {
if(this.L2tpObject.ikepolicies[n]==null) continue;
if(this.L2tpObject.ikepolicies[n].prio==prio)
this.L2tpObject.ikepolicies[n]=null;
}
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onDynamicDelete = function(name, number)
{
if(!confirm("Are you sure you want to delete the Dynamic Map ?"))
return;
var len = this.L2tpObject.cryptodynamicmaps.length;
for(var i=0;i<len;i++) {
if(this.L2tpObject.cryptodynamicmaps[i] &&
name == this.L2tpObject.cryptodynamicmaps[i].name && number == this.L2tpObject.cryptodynamicmaps[i].number) {
is_exists = true;
len = i;
break;
}
}
if(is_exists) {
this.L2tpObject.cryptodynamicmaps[len] = null;
}
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onCaCertDelete = function(server)
{
var len = this.L2tpObject.cert_group.length;
for(var i=0;i<len;i++) {
if(server == this.L2tpObject.cert_group[i].server) {
is_exists = true;
len = i;
break;
}
}
if(is_exists) {
this.L2tpObject.cert_group[len] = null;
}
this.certGroup();
}
this.onChangeLifetimeDef = function (lifetimedef,lifetime,lifetimevalue)
{
var vm=document.getElementsByName(lifetimedef)[0];
var vm2=document.getElementsByName(lifetime)[0];
if (vm.checked)
{
WebUtil.disableTextField(vm2);
vm2.value="";
}
else
{
WebUtil.enableTextField(vm2);
if(isEdit)
vm2.value=(lifetimevalue!=null)?lifetimevalue:"";
}
}
this.onVersionChange = function(type, action, index) {
this.type = type;
if(this.type == 'policies') {
var hash_dropdown = "";
var auth_dropdown = "";
var group_dropdown = "";
var prf_dropdown = "";
var prf_arr = "";
var version = document.getElementById('policy_ver').value;
var hash_algo_arr = new Array('sha:SHA', 'md5:MD 5','sha1-96:SHA1-96','sha2-256-128:SHA2-256-128','sha2-384-192:SHA2-384-192');
var auth_arr = new Array('rsa-sig:RSA', 'pre-share:PRE-SHARE');
var group_arr = new Array('1:GROUP 1', '2:GROUP 2','14:GROUP 14');
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_BSEC)){
auth_arr.push('ecdsa-256:ECDSA-256', 'ecdsa-384:ECDSA-384');
group_arr.push('19:Group 19','20:Group 20');
}
if(JsspCore.trim(version.toLowerCase()) =='v2') {
var prf_arr = new Array('PRF-HMAC-MD5', 'PRF-HMAC-SHA1');
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_BSEC)){
prf_arr.push('PRF-HMAC-SHA256', 'PRF-HMAC-SHA384');
}
}
if(action=='add') {
hash_dropdown += "<select name='hash' id='hash_dd'>";
for(i=0;i<hash_algo_arr.length;i++) {
var hash_key_value = hash_algo_arr[i].split(":");
if(JsspCore.trim(hash_key_value[0].toLowerCase()) == 'sha') {
hash_dropdown += "<option value=\"" + hash_key_value[0] + "\" selected>" + hash_key_value[1] + "</option>";
} else {
hash_dropdown += "<option value=\"" + hash_key_value[0] + "\">" + hash_key_value[1] + "</option>";
}
}
hash_dropdown += "</select>";
document.getElementById('hash_td').innerHTML = hash_dropdown;
auth_dropdown += "<select name='auth' id='auth_id'>";
for(i=0;i<auth_arr.length;i++){
var auth_key_value = auth_arr[i].split(":");
if(JsspCore.trim(auth_key_value[0].toLowerCase()) =='pre-share') {
auth_dropdown += "<option value=\"" + auth_key_value[0] + "\" selected>" + auth_key_value[1] + "</option>";
} else {
auth_dropdown += "<option value=\"" + auth_key_value[0] + "\">" + auth_key_value[1] + "</option>";
}
}
auth_dropdown += "</select>";
document.getElementById('auth_td').innerHTML = auth_dropdown;
group_dropdown += "<select name='dhgroup' id='dhgroup_id'>";
for(i=0;i<group_arr.length;i++) {
var group_key_value = group_arr[i].split(":");
if(JsspCore.trim(group_key_value[0].toLowerCase()) =='1') {
group_dropdown += "<option value=\"" + group_key_value[0] + "\" selected>" + group_key_value[1] + "</option>";
} else {
group_dropdown += "<option value=\"" + group_key_value[0] + "\">" + group_key_value[1] + "</option>";
}
}
group_dropdown += "</select>";
document.getElementById('group_td').innerHTML = group_dropdown;
if(JsspCore.trim(version.toLowerCase()) =='v2') {
prf_dropdown += "<select name='prf' id='prf_id'>";
for(i=0;i<prf_arr.length;i++) {
var prf_key_value = JsspCore.trim(prf_arr[i]);
prf_dropdown += "<option value=\"" + prf_key_value + "\">" + prf_key_value + "</option>";
}
prf_dropdown += "</select>";
document.getElementById('prf_td').innerHTML = prf_dropdown;
document.getElementById('prf_tr').style.display = "";
} else {
document.getElementById('prf_tr').style.display = "none";
}
} else {
var old_hash = this.L2tpObject.ikepolicies[index].hashalgo;
hash_dropdown += "<select name='hash' id='hash_dd'>";
for(i=0;i<hash_algo_arr.length;i++) {
var hash_key_value = hash_algo_arr[i].split(":");
if(JsspCore.trim(old_hash.toLowerCase()) == JsspCore.trim(hash_key_value[0].toLowerCase())){
hash_dropdown += "<option value=\"" + hash_key_value[0] + "\" selected>" + hash_key_value[1] + "</option>";
} else {
hash_dropdown += "<option value=\"" + hash_key_value[0] + "\">" + hash_key_value[1] + "</option>";
}
}
hash_dropdown += "</select>";
document.getElementById('hash_td').innerHTML = hash_dropdown;
var old_algo = this.L2tpObject.ikepolicies[index].authalgo;
auth_dropdown += "<select name='auth' id='auth_id'>";
for(i=0;i<auth_arr.length;i++) {
var auth_key_value = auth_arr[i].split(":");
if(JsspCore.trim(old_algo.toLowerCase()) == JsspCore.trim(auth_key_value[0].toLowerCase())) {
auth_dropdown += "<option value=\"" + auth_key_value[0] + "\" selected>" + auth_key_value[1] + "</option>";
} else {
auth_dropdown += "<option value=\"" + auth_key_value[0] + "\">" + auth_key_value[1] + "</option>";
}
}
auth_dropdown += "</select>";
document.getElementById('auth_td').innerHTML = auth_dropdown;
var old_group = JsspCore.trim(this.L2tpObject.ikepolicies[index].dhgroup);
if(old_group.match(new RegExp("GROUP (.*)")))
old_group = RegExp.$1;
group_dropdown += "<select name='dhgroup' id='dhgroup_id'>";
for(i=0;i<group_arr.length;i++) {
var group_key_value = group_arr[i].split(":");
if(JsspCore.trim(old_group.toLowerCase()) == JsspCore.trim(group_key_value[0].toLowerCase())) {
group_dropdown += "<option value=\"" + group_key_value[0] + "\" selected>" + group_key_value[1] + "</option>";
} else {
group_dropdown += "<option value=\"" + group_key_value[0] + "\">" + group_key_value[1] + "</option>";
}
}
group_dropdown += "</select>";
document.getElementById('group_td').innerHTML = group_dropdown;
var current_version = JsspCore.trim(this.L2tpObject.ikepolicies[index].version);
if(version == 'v2') {
prf_dropdown += "<select name='prf' id='prf_id'>";
if(current_version == 'v1') {
for(i=0;i<prf_arr.length;i++) {
for(i=0;i<prf_arr.length;i++) {
var prf_key_value = JsspCore.trim(prf_arr[i]);
prf_dropdown += "<option value=\"" + prf_key_value + "\">" + prf_key_value + "</option>";
}
}
} else {
var old_prf = JsspCore.trim(this.L2tpObject.ikepolicies[index].prf);
for(i=0;i<prf_arr.length;i++) {
var prf_key_value = JsspCore.trim(prf_arr[i]);
if(JsspCore.trim(old_prf.toLowerCase()) == JsspCore.trim(prf_key_value.toLowerCase())) {
prf_dropdown += "<option value=\"" + prf_key_value + "\" selected>" + prf_key_value + "</option>";
} else {
prf_dropdown += "<option value=\"" + prf_key_value + "\">" + prf_key_value + "</option>";
}
}
}
prf_dropdown += "</select>";
document.getElementById('prf_td').innerHTML = prf_dropdown;
document.getElementById('prf_tr').style.display = "";
} else {
document.getElementById('prf_tr').style.display = "none";
}
}
} else if(this.type == 'dynamic') {
var pfs_dropdown = "";
var encp_dropdown = "";
var version = document.getElementById('policy_ver').value;
var pfs_arr = new Array('1:GROUP 1', '2:GROUP 2', '14:GROUP 14', '19:GROUP 19', '20:GROUP 20');
if(action=='add') {
pfs_dropdown += "<select name='pfsgroup' id='pfsgroup_id'>";
pfs_dropdown += "<option value=''>&nbsp;&nbsp;</option>";
for(i=0;i<pfs_arr.length;i++) {
var pfs_key_value = pfs_arr[i].split(":");
pfs_dropdown += "<option value=\"" + pfs_key_value[0] + "\">" + pfs_key_value[1] + "</option>";
}
group_dropdown += "</select>";
document.getElementById('pfs_td').innerHTML = pfs_dropdown;
} else {
var old_pfs_group = JsspCore.trim(this.dynamic_map_array[index].pfs);
pfs_dropdown += "<select name='pfsgroup' id='pfsgroup_id'>";
pfs_dropdown += "<option value=''>&nbsp;&nbsp;</option>";
for(i=0;i<pfs_arr.length;i++) {
var pfs_key_value = pfs_arr[i].split(":");
if(JsspCore.trim(pfs_key_value[1]) == old_pfs_group) {
pfs_dropdown += "<option value=\"" + pfs_key_value[0] + "\" selected>" + pfs_key_value[1] + "</option>";
} else {
pfs_dropdown += "<option value=\"" + pfs_key_value[0] + "\">" + pfs_key_value[1] + "</option>";
}
}
pfs_dropdown += "</select>";
document.getElementById('pfs_td').innerHTML = pfs_dropdown;
}
}
if(action=='edit' && type !='dynamic'){
if(this.L2tpObject.ikepolicies[index].priority > 10000)
{
document.getElementsByName('auth')[0].disabled=true;
document.getElementById('hash_dd').disabled=true;
document.getElementById('dhgroup_id').disabled=true;
if(this.L2tpObject.ikepolicies[index].version=="v2")
{
document.getElementById('prf_id').disabled=true;
};
}
} else if(action=='edit' && type =='dynamic')
{  if(this.dynamic_map_array[index].number > 10000)
{document.getElementById('pfsgroup_id').disabled=true;
}
};
}
this.addNewPolicy=function()
{
var all_dropdown = "";
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > IPSEC ></em> Add Policy</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2tpConfig.getL2tpConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Priority</td>";
tableHTML+="<td><input type='text' size='4' name='prio'></td> </tr>";
tableHTML +="<tr><td class='labelcell'>Disable Policy</td><td><input type='checkbox'  name='dsblPlc'></input></td></tr>";
tableHTML+="<tr ><td class='labelcell'>Version</td>";
tableHTML+="<td><select name='version' id='policy_ver' onChange=\"L2tpConfig.onVersionChange('policies', 'add');\">";
tableHTML+="<option value='v1'>V1</option><option value='v2'>V2</option></select>";
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td><select name='enc'>";
tableHTML+="<option value='DES'>DES</option><option value='3DES' selected>3DES</option><option value='AES128'>AES128</option><option value='AES192'>AES192</option><option value='AES256'>AES256</option></select>";
tableHTML+="<tr><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td id='hash_td'>";
tableHTML+="<tr ><td class='labelcell'>Authentication</td>";
tableHTML+="<td id='auth_td'>";
tableHTML+="<tr id='prf_tr' style='display:none;'><td class='labelcell'>PRF</td>";
tableHTML+="<td id='prf_td'>";
tableHTML+="<tr ><td class='labelcell'> Diffie Hellman Group</td>";
tableHTML+="<td id='group_td'>";
tableHTML+="<tr ><td class='labelcell'>Life Time(secs)</td>";
tableHTML+="<td><input type='text' size='6' name='lifetime' title='300 - 86400 seconds'>";
tableHTML+="<input type=checkbox name='lifetimedef' onclick='L2tpConfig.onChangeLifetimeDef(\"lifetimedef\",\"lifetime\")' checked>Default (300 - 86400 secs) ";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'><td colspan='2' align='right'><input type='button' value=' Done ' class='button' onClick='L2tpConfig.onAdd(0,null)'></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
WebUtil.sortOptions(document.getElementsByName("enc")[0]);
isEdit = false;
this.onChangeLifetimeDef("lifetimedef","lifetime");
L2tpConfig.onVersionChange('policies', 'add');
}
this.addDynamicMap = function()
{
var all_dropdown = "";
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > IPSEC ></em> Add Dynamic Map</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2tpConfig.getL2tpConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Name</td>";
tableHTML+="<td><input type='text' size='4' name='dname' id='dname_id'></td> </tr>";
tableHTML+="<tr><td class='labelcell'>Disable Dynamic map</td><td><input type='checkbox' name='dsblDncMp'></input></td></tr>";
tableHTML+="<tr ><td class='labelcell'>Priority</td>";
tableHTML+="<td><input type='text' size='6' name='prio' id='prio_id'></td> </tr>";
tableHTML+="<tr ><td class='labelcell'>Version</td>";
tableHTML+="<td><select name='version' id='policy_ver'>";
tableHTML+="<option value='1'>V1</option><option value='2'>V2</option></select>";
tableHTML+="<tr><td class='labelcell'>Set PFS</td>";
tableHTML+="<td id='pfs_td'>";
var command = "show crypto ipsec transform-set";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var datarows = dataNode.getElementsByTagName("data");
var datastr = "";
var trans_name = ""
tableHTML+="<tr><td class='labelcell'>Transform Set</td>";
tableHTML+="<td id='transform_td'><select name='transform' id='transform_id' size='5' multiple>";
for(var i=0; i<datarows.length; i++)
{
datastr = datarows[i].firstChild.nodeValue.split(":");
if(datastr[0].match(new RegExp("Transform set (.*)"))) {
trans_name = RegExp.$1;
tableHTML += "<option value=\"" + JsspCore.trim(trans_name.toLowerCase()) + "\">" + JsspCore.trim(trans_name.toUpperCase()) + "</option>";
}
}
tableHTML+="</select>";
tableHTML+="<tr ><td class='labelcell'>Life Time(seconds)</td>";
tableHTML+="<td><input type='text' size='12' name='lifetimesecs' id='lifetimesecs_id' title='300 - 86400 seconds' maxlength = '5'>";
tableHTML+="<input type=checkbox name='lifetimesecsdef' style='vertical-align: middle; border:none; margin-top: 0px;' onclick='L2tpConfig.onChangeLifetimeDef(\"lifetimesecsdef\",\"lifetimesecs\")' checked>Default (300 - 86400 secs) ";
tableHTML+="</td> </tr>";
tableHTML+="<tr ><td class='labelcell'>Life Time(kilobytes)</td>";
tableHTML+="<td><input type='text' size='12' name='lifetimekb' id='lifetimekb_id' title='1000 - 1000000000 kilobytes' maxlength = '10'>";
tableHTML+="<input type=checkbox name='lifetimekbdef' style='vertical-align: middle; border:none; margin-top: 0px;' onclick='L2tpConfig.onChangeLifetimeDef(\"lifetimekbdef\",\"lifetimekb\")' checked>Default (1000 - 1000000000 KB) ";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'><td colspan='2' align='right'><input type='button' value=' Done ' class='button' onClick='L2tpConfig.onAddDynamic(0,null)'></td></tr>";
isEdit = false;
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
this.onChangeLifetimeDef("lifetimesecsdef","lifetimesecs");
this.onChangeLifetimeDef("lifetimekbdef","lifetimekb");
L2tpConfig.onVersionChange('dynamic', 'add');
}
this.onAdd = function(okapplyflag,edit)
{
var commands=new Array();
var command="crypto isakmp policy ";
var vm=document.getElementsByName('prio')[0];
var prio=vm.value;
if(prio.indexOf("Default")==-1){
if(prio.length==0) {
alert("Enter a valid priority");
return;
}
if(isNaN(parseInt(prio))) {
alert("Enter a valid priority");
return;
}
if((parseInt(prio)<=0)||(parseInt(prio)>10000)) {
alert("Enter a valid priority. Valid Priority Values are from 1 to 10000");
return;
}
}
if(edit==null) {
if(this.doesPriorityExist(prio)) {
alert("A Policy with that priority already exists");
return;
}
}
var lt = 0;
vm2=document.getElementsByName("lifetimedef")[0];
vm=document.getElementsByName("lifetime")[0];
if (!vm2.checked && (!isFinite((lt = vm.value)) || lt < 300 || lt > 86400)) {
alert("Enter a valid life time: 300 - 86400 seconds");
return;
}
var len=this.L2tpObject.ikepolicies.length;
if(edit!=null) {
for(n=0;n<this.L2tpObject.ikepolicies.length;n++) {
if(this.L2tpObject.ikepolicies[n]==null) continue;
if(this.L2tpObject.ikepolicies[n].prio==prio)
len=n;
}
}
if(edit==null)
this.L2tpObject.ikepolicies[len]=new Object();
vm=document.getElementsByName('dsblPlc')[0];
this.L2tpObject.ikepolicies[len].dsblPlc=(vm.checked)?"checked":"";
this.L2tpObject.ikepolicies[len].prio=prio;
vm=document.getElementsByName('version')[0];
this.L2tpObject.ikepolicies[len].version=vm.value;
vm=document.getElementsByName('enc')[0];
this.L2tpObject.ikepolicies[len].encalgo=vm.value;
vm=document.getElementsByName('auth')[0];
this.L2tpObject.ikepolicies[len].authalgo=vm.value;
vm=document.getElementsByName('hash')[0];
this.L2tpObject.ikepolicies[len].hashalgo=vm.value;
if(document.getElementsByName('version')[0].value=="v2") {
vm=document.getElementsByName('prf')[0];
this.L2tpObject.ikepolicies[len].prf=vm.value;
}
vm=document.getElementsByName('dhgroup')[0];
this.L2tpObject.ikepolicies[len].dhgroup="GROUP "+vm.value;
if(lt>0)
this.L2tpObject.ikepolicies[len].lifetime=lt;
else
this.L2tpObject.ikepolicies[len].lifetime=null;
if(okapplyflag==0)
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onAddDynamic = function(okapplyflag,edit, index)
{
var vm = document.getElementById('prio_id');
var prio=vm.value;
if(prio.length==0) {
alert("Enter a valid priority");
return;
}
if(prio<10000){
if(isNaN(parseInt(prio))) {
alert("Enter a valid priority");
return;
}
if((parseInt(prio)<=0)||(parseInt(prio)>10000)) {
alert("Enter a valid priority. Valid Priority Values are from 1 to 10000");
return;
}
}
var name=document.getElementsByName('dname')[0].value;
if(edit==null) {
this.current_dynamic_names[this.current_dynamic_names.length] = name;
}
var ltsecs = 0;
vm2=document.getElementsByName("lifetimesecsdef")[0];
vm=document.getElementsByName("lifetimesecs")[0];
if (!vm2.checked && (!isFinite((ltsecs = vm.value)) || ltsecs < 300 || ltsecs > 86400)) {
alert("Enter a valid life time: 300 - 86400 seconds");
return;
}
var ltkb = 0;
vm2=document.getElementsByName("lifetimekbdef")[0];
vm=document.getElementsByName("lifetimekb")[0];
if (!vm2.checked && (!isFinite((ltkb = vm.value)) || ltkb < 1000 || ltkb > 1000000000)) {
alert("Enter a valid life time: 1000 - 1000000000 KB");
return;
}
var len=this.L2tpObject.cryptodynamicmaps.length;
if(edit!=null) {
for(n=0;n<this.L2tpObject.cryptodynamicmaps.length;n++) {
if(this.L2tpObject.cryptodynamicmaps[n]==null) continue;
if(this.L2tpObject.cryptodynamicmaps[n].name==name && this.L2tpObject.cryptodynamicmaps[n].number==prio)
len=n;
}
}
if(edit==null) {
this.L2tpObject.cryptodynamicmaps[len]=new Object();
vm=document.getElementsByName('dsblDncMp')[0];
this.L2tpObject.cryptodynamicmaps[len].dsblDncMp=(vm.checked)?"checked":"";
this.L2tpObject.cryptodynamicmaps[len].name=name;
this.L2tpObject.cryptodynamicmaps[len].number=prio;
vm=document.getElementsByName('version')[0];
this.L2tpObject.cryptodynamicmaps[len].version=vm.value;
vm=document.getElementsByName('pfsgroup')[0];
if(vm.value != "")
this.L2tpObject.cryptodynamicmaps[len].pfs= "GROUP " + vm.value;
else
this.L2tpObject.cryptodynamicmaps[len].pfs= "";
vm=document.getElementsByName('transform')[0];
var selected_trans_opt = "";
for(var i=0; i<vm.options.length; i++) {
if(vm.options[i].selected) {
selected_trans_opt += vm.options[i].value + ", ";
}
}
selected_trans_opt = JsspCore.trim(selected_trans_opt.substring(0, selected_trans_opt.lastIndexOf(",")));
this.L2tpObject.cryptodynamicmaps[len].transformsets=selected_trans_opt;
this.L2tpObject.cryptodynamicmaps[len].lifetimesecs = (ltsecs > 0)?ltsecs:null;
this.L2tpObject.cryptodynamicmaps[len].lifetimekb = (ltkb > 0)?ltkb:null;
} else
{
vm=document.getElementsByName('dsblDncMp')[0];
this.L2tpObject.cryptodynamicmaps[len].dsblDncMp=(vm.checked)?"checked":"";
this.L2tpObject.cryptodynamicmaps[index].name=name;
this.L2tpObject.cryptodynamicmaps[index].number=prio;
vm=document.getElementsByName('version')[0];
this.L2tpObject.cryptodynamicmaps[index].version=vm.value;
vm=document.getElementsByName('pfsgroup')[0];
if(vm.value != "")
this.L2tpObject.cryptodynamicmaps[index].pfs= "GROUP " + vm.value;
else
this.L2tpObject.cryptodynamicmaps[index].pfs= "";
vm=document.getElementsByName('transform')[0];
var selected_trans_opt = "";
for(var i=0; i<vm.options.length; i++) {
if(vm.options[i].selected) {
selected_trans_opt += vm.options[i].value + ", ";
}
}
selected_trans_opt = JsspCore.trim(selected_trans_opt.substring(0, selected_trans_opt.lastIndexOf(",")));
this.L2tpObject.cryptodynamicmaps[index].transformsets=selected_trans_opt;
this.L2tpObject.cryptodynamicmaps[index].lifetimesecs = (ltsecs > 0)?ltsecs:null;
this.L2tpObject.cryptodynamicmaps[index].lifetimekb = (ltkb > 0)?ltkb:null;
}
if(okapplyflag==0)
L2tpConfig.getL2tpConfigHTML(null,false);
}
this.onDynamicEdit = function(index) {
var dis=(this.dynamic_map_array[index].number>10000?"disabled":"")
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > IPSEC ></em> Edit Dynamic Map (" + this.dynamic_map_array[index].name + ")</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2tpConfig.getL2tpConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Name</td>";
tableHTML+="<td><input type='text' name='dname' id='dname_id'"+dis+" value='" + this.dynamic_map_array[index].name+"' readonly></td> </tr>";
tableHTML+="<tr><td class='labelcell'>Disable Dynamic map</td><td><input type='checkbox' name='dsblDncMp'"+this.dynamic_map_array[index].dsblDncMp+" ></input></td></tr>";
tableHTML+="<tr ><td class='labelcell'>Priority</td>";
tableHTML+="<td><input type='text' size='6' name='prio' id='prio_id'"+dis+" value='" + this.dynamic_map_array[index].number + "' readonly></td> </tr>";
tableHTML+="<tr ><td class='labelcell'>Version</td>";
tableHTML+="<td><select name='version' id='policy_ver'"+dis+" >";
if(this.dynamic_map_array[index].version == '1')
tableHTML+="<option value='1' selected>V1</option><option value='2'>V2</option></select>";
else
tableHTML+="<option value='1'>V1</option><option value='2' selected>V2</option></select>";
tableHTML+="<tr><td class='labelcell'>Set PFS</td>";
tableHTML+="<td id='pfs_td'>";
var command = "show crypto ipsec transform-set";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+command);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var datarows = dataNode.getElementsByTagName("data");
var datastr = "";
var trans_name_str = ""
var trans_names_arr = new Array();
var current_trans = this.dynamic_map_array[index].transformsets;
if(current_trans)var current_trans_arr = current_trans.split(",");
tableHTML+="<tr><td class='labelcell'>Transform Set</td>";
tableHTML+="<td id='transform_td'><select name='transform' id='transform_id' "+dis+" size='5' multiple>";
for(var i=0; i<datarows.length; i++) {
datastr = datarows[i].firstChild.nodeValue.split(":");
if(datastr[0].match(new RegExp("Transform set (.*)"))) {
trans_name = RegExp.$1;
if(current_trans_arr && this.in_array(current_trans_arr, trans_name)) {
tableHTML += "<option value=\"" + JsspCore.trim(trans_name.toLowerCase()) + "\" selected>" + JsspCore.trim(trans_name.toUpperCase()) + "</option>";
} else {
tableHTML += "<option value=\"" + JsspCore.trim(trans_name.toLowerCase()) + "\">" + JsspCore.trim(trans_name.toUpperCase()) + "</option>";
}
}
}
tableHTML+="</select>";
isEdit = true;
var lifetimesecsdef="";
lifetimesecs=this.dynamic_map_array[index].lifetimesecs;
if(lifetimesecs!=null) {
if(lifetimesecs.charAt(0)==' ') { lifetimesecs=lifetimesecs.substring(1);}
if(lifetimesecs.charAt(0)=='[') lifetimesecs='';
}
else {
lifetimesecs='';
lifetimesecsdef="checked";
}
var secsfncallparam = (lifetimesecs == '')?")":"," +lifetimesecs+")";
var secsfncall = "L2tpConfig.onChangeLifetimeDef(\"lifetimesecsdef\",\"lifetimesecs\""+secsfncallparam;
tableHTML+="<tr ><td class='labelcell'>Life Time(seconds)</td>";
tableHTML+="<td><input type='text' "+dis+" size='12' name='lifetimesecs' id='lifetimesecs_id' value='"+lifetimesecs+"' title='300 - 86400 seconds' maxlength = '5'>";
tableHTML+="<input onclick='"+secsfncall+"' type=checkbox name='lifetimesecsdef'"+dis+" style='vertical-align: middle; border:none; margin-top: 0px;'" + lifetimesecsdef + ">Default (300 - 86400 secs) ";
tableHTML+="</td></tr>";
var lifetimekbdef="";
lifetimekb=this.dynamic_map_array[index].lifetimekb;
if((lifetimekb!=null && lifetimekb.length>0 && lifetimekb =="N/A")||(lifetimekb ==  null)) {
lifetimekb='';
lifetimekbdef="checked";
}
var kbfncallparam = (lifetimekb == '')?")":"," +lifetimekb+")";
var kbfncall = "L2tpConfig.onChangeLifetimeDef(\"lifetimekbdef\",\"lifetimekb\""+kbfncallparam;
tableHTML+="<tr ><td class='labelcell'>Life Time(kilobytes)</td>";
tableHTML+="<td><input type='text'"+dis+" size='12' name='lifetimekb' id='lifetimekb_id' value='"+lifetimekb+"' title='1000 - 1000000000 kilobytes'  maxlength = '10'>";
tableHTML+="<input type=checkbox name='lifetimekbdef'"+dis+" style='vertical-align: middle; border:none; margin-top: 0px;' onclick='"+kbfncall+"'" + lifetimekbdef + ">Default (1000 - 1000000000 KB) ";
tableHTML+="</td></tr>";
tableHTML+="<tr class='darkrow'><td colspan='2' align='right'><input type='button' value=' Done ' class='button' onClick=\"L2tpConfig.onAddDynamic(0,1,"+index+")\"></td></tr>";
tableHTML+="</table>";
var vm=WebUtil.show('displayArea',true);
vm.innerHTML=tableHTML;
this.onChangeLifetimeDef('lifetimesecsdef','lifetimesecs',lifetimesecs);
this.onChangeLifetimeDef('lifetimekbdef','lifetimekb',lifetimekb);
L2tpConfig.onVersionChange('dynamic', 'edit', index);
}
this.onEdit =function(index)
{
tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > IPSEC ></em> Edit(" + this.L2tpObject.ikepolicies[index].prio + ") </h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"L2tpConfig.getL2tpConfigHTML(null,false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
tableHTML+="<tr ><td class='labelcell'>Priority</td>";
var tsize = (this.L2tpObject.ikepolicies[index].priority > 10000)?'20':'5';
tableHTML+="<td><input type='text' size="+tsize+" name='prio' value='"+this.L2tpObject.ikepolicies[index].prio+"' disabled></td> </tr>";
tableHTML +="<tr><td class='labelcell'>Disable Policy</td><td><input type='checkbox' name='dsblPlc' "+this.L2tpObject.ikepolicies[index].dsblPlc+"></td></tr>";
tableHTML+="<tr ><td class='labelcell'>Version</td>";
tableHTML+="<td><select name='version' id='policy_ver' onChange=\"L2tpConfig.onVersionChange('policies', 'edit', '" + index + "');\">";
if(this.L2tpObject.ikepolicies[index].version=='v1') {
tableHTML+="<option value='v1' selected>V1</option><option value='v2'>V2</option></select>";
} else {
tableHTML+="<option value='v1'>V1</option><option value='v2' selected>V2</option></select>";
}
tableHTML+="<tr ><td class='labelcell'>Encryption</td>";
tableHTML+="<td><select name='enc'>";
var seldes='';
var sel3des='';
var selaes128='';
var selaes192='';
var selaes256='';
if(this.L2tpObject.ikepolicies[index].encalgo=='DES')
seldes=' selected ';
else if(this.L2tpObject.ikepolicies[index].encalgo=='3DES')
sel3des=' selected ';
else if(this.L2tpObject.ikepolicies[index].encalgo=='AES128')
selaes128=' selected ';
else if(this.L2tpObject.ikepolicies[index].encalgo=='AES192')
selaes192=' selected ';
else if(this.L2tpObject.ikepolicies[index].encalgo=='AES256')
selaes256=' selected ';
tableHTML+="<option value='DES' "+seldes+" >DES</option><option value='3DES' "+sel3des+" >3DES</option><option value='AES128' "+selaes128+" >AES128</option><option value='AES192' "+selaes192+">AES192</option><option value='AES256'"+selaes256+">AES256</option></select>";
tableHTML+="<tr ><td class='labelcell'>Hash Algorithm</td>";
tableHTML+="<td id='hash_td'>";
tableHTML+="<tr ><td class='labelcell'>Authentication</td>";
tableHTML+="<td id='auth_td'>";
tableHTML+="<tr ><td class='labelcell'>Diffie Hellman Group</td>";
tableHTML+="<td id='group_td'>";
tableHTML+="<tr id='prf_tr' style='display:block;'><td class='labelcell'>PRF</td>";
tableHTML+="<td id='prf_td'>";
tableHTML+="<tr ><td class='labelcell'>Life Time(secs)</td>";
var lifetime=this.L2tpObject.ikepolicies[index].lifetime;
if(lifetime!=null) {
if(lifetime.charAt(0)==' ') lifetime=lifetime.substring(1);
if(lifetime.charAt(0)=='[') lifetime='';
}
else
lifetime='';
var lifetimedef="";
if (lifetime.length==0)
lifetimedef="checked";
var fncallparam = (lifetime == '')?")":"," +lifetime+")";
var fncall = "L2tpConfig.onChangeLifetimeDef(\"lifetimedef\",\"lifetime\""+fncallparam;
tableHTML+="<td><input type='text' size='6' name='lifetime' value='"+lifetime+"' title='300 - 86400 seconds'>";
tableHTML+="<input type=checkbox name='lifetimedef' onclick='"+fncall+"' " + lifetimedef + ">Default (300 - 86400 secs) ";
tableHTML+="</td> </tr>";
tableHTML+="<tr class='darkrow'><td colspan='2' align='right'><input type='button' value=' Done ' class='button' onClick='L2tpConfig.onAdd(0,1)'> </td></tr>";
tableHTML+="</table>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML=tableHTML;
if(this.L2tpObject.ikepolicies[index].priority > 10000)
{
document.getElementsByName('version')[0].disabled=true;
document.getElementsByName('enc')[0].disabled=true;
document.getElementsByName('lifetime')[0].disabled=true;
document.getElementsByName('lifetimedef')[0].disabled=true;
};
WebUtil.sortOptions(document.getElementsByName("enc")[0]);
isEdit = true;
this.onChangeLifetimeDef("lifetimedef","lifetime",lifetime);
L2tpConfig.onVersionChange('policies', 'edit', index);
}
this.cancelEdit = function(index) {
var vm=document.getElementById("Policy_"+index);
vm.firstChild.innerHTML='';
vm.style.display='none';
}
this.in_array = function(array, p_val) {
for(var i = 0, l = array.length; i < l; i++) {
if(JsspCore.trim(array[i]) == p_val) {
return true;
}
}
return false;
}
}
L2tpConfig = new L2tpConfig();
function L2tpCert() {
this.init = function() {
this.obj = new Object();
this.obj.xauth = true;
this.obj.caCert = new Array();
}
this.getData = function(isReturn) {
this.init();
var xDoc = WebUtil.execXml(WebUtil.getRunningConfigXml+"?"+8231);
var node = (xDoc) ? WebUtil.getResult(xDoc) : null;
var rows = node.getElementsByTagName("cmd");
for(var i=0; i<rows.length; i++) {
var str = rows[i].hasChildNodes() ? rows[i].firstChild.nodeValue : "";
if(str.match(new RegExp("(.*) crypto-local isakmp xauth"))) {
var isEnabled = RegExp.$1;
if(isEnabled != null)
this.obj.xauth = false;
} else if(str.match(new RegExp("crypto-local isakmp server-certificate \"(.*)\""))) {
this.obj.serverCert = RegExp.$1;
} else if(str.match(new RegExp("crypto-local isakmp server-certificate-v2 \"(.*)\""))) {
this.obj.serverCertV2 = RegExp.$1;
} else if(str.match(new RegExp("crypto-local isakmp ca-certificate \"(.*)\""))) {
var cLen = this.obj.caCert.length;
var cName = RegExp.$1;
if(!this.obj.caCert[cName]) {
this.obj.caCert[cName] = new Object();
this.obj.caCert[cName].name = cName;
this.obj.caCert[cName].del = false;
this.obj.caCert[cName].nadd = false;
}
}
}
if(isReturn)
return this.obj;
}
}
var L2tpCert = new L2tpCert();
function Dialer ()
{
this.dialers=new Array();
var oldikepasswd;
this.display = function ()
{
this.dialers=new Array();
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> Dialers</h2>";
tableHTML+= L2tpConfig.getHeaderHTML ('VPN Dialers');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>Name</th><th>Action</th></tr>";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "? show vpn-dialer");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting dialer information:"+WebUtil.isError(dataNode));
return;
}
for(n=0;n<dataNode.childNodes.length;n++)
{
var dialerTableNode=dataNode.childNodes[n];
var name=dialerTableNode.getAttribute('tn');
if (name==null)
continue;
var length=this.dialers.length;
this.dialers[length]=new Object();
this.dialers[length].name=name;
this.dialers[length].data=dialerTableNode;
}
var rowOdd=true;
for(n=0;n<this.dialers.length;n++) {
var rowClass=rowOdd?'darkrow':'lightrow';
rowOdd=!rowOdd;
tableHTML +=
"<tr class=\""+rowClass+"\"><td>"+this.dialers[n].name+"</td>";
{
tableHTML += "<td><input type=\"button\" value=\" Edit \" class=\"button\" onClick=\"Dialer.onEditDialer('"+this.dialers[n].name+"','"+(n+1)+"')\"> <input type=\"button\" value=\" Delete \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"Dialer.onDeleteDialer('"+this.dialers[n].name+"')\"></td> </tr><tr id=\"Server_"+(n+1)+"\" style=\"display:none\" class='detailsrow'><td class='detailscell' colspan='5'></td></tr>";
}
}
tableHTML +=
"<tr class=\"darkrow datatableplaintr\"><td colspan=\"6\"><input type=\"button\" value=\"Add \" "+WebUtil.isMaster()+" class=\"button\" onClick=\"Dialer.addNewDialer()\""+SwitchMainTree.shouldEnable()+"></td></tr>";
tableHTML += "</table></div></div><div id=\"add\"></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.onDeleteDialer = function (dialer)
{
if(!confirm("Are you sure you want to delete the VPN Dialer "+dialer+"?"))
return;
var command = "no vpn-dialer \""+dialer+"\"";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + command);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error deleting dialer:" +
WebUtil.isError (dataNode));
return;
}
Dialer.display ();
}
this.cancel = function ()
{
WebUtil.show ('add', false);
}
this.verifyPSK = function()
{
var val = document.getElementsByName("ikeauthpass")[0];
var s =this.checkSpecialChars(val.value, "\"");
var s =this.checkSpecialChars(s, "\+");
document.getElementsByName("ikeauthpass")[0].value = escape(s);
var val = document.getElementsByName("ikeauthpass")[0];
}
this.showDetail = function (dialerName,index)
{
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > Dialers> </em> Dialer Details("+dialerName+")</H2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"Dialer.display()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
var rowOdd=true;
var dataNode=this.dialers[index-1].data;
for(n=1;n<dataNode.childNodes.length;n++) {
var rowClass=rowOdd?'darkrow':'lightrow';
tableHTML += "<tr class=\""+rowClass+"\">";
tableHTML += "<td class='labelcell'>"+this.dialers[index-1].data.childNodes[n].childNodes[0].firstChild.nodeValue+"</td>";
tableHTML += "<td>"+this.dialers[index-1].data.childNodes[n].childNodes[1].firstChild.nodeValue+"</td>";
n++;
if((n)<dataNode.childNodes.length)
{
tableHTML += "<td class='labelcell'>"+this.dialers[index-1].data.childNodes[n].childNodes[0].firstChild.nodeValue+"</td>";
tableHTML += "<td>"+this.dialers[index-1].data.childNodes[n].childNodes[1].firstChild.nodeValue+"</td>";
}
}
tableHTML +="</tr>";
tableHTML += "</table></div>";
var vm = WebUtil.show ("displayArea", true);
vm.innerHTML = tableHTML;
}
this.onEditDialer = function (dialername,index)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+"?show vpn-dialer");
var tableNode = null;
this.dataNode = null;
if (xDoc != null)
this.dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (this.dataNode))
{
alert ("Error getting VPN Dialer");
return;
}
if(dataNode) {
var tnode = dataNode.getElementsByTagName("t");
for(var tni=0; tni<tnode.length; tni++) {
var tn_attr = tnode[tni].getAttribute("tn");
if(tn_attr && tn_attr.match(dialername)) {
tableNode = tnode[tni];
break;
}
}
}
if(tableNode == null) {
alert("Error accessing vpn-dialer information.");
return;
}
var pptp=WebUtil.getValuePair(tableNode, "PPTP");
var l2tp=WebUtil.getValuePair(tableNode, "L2TP");
var dnetclear=WebUtil.getValuePair(tableNode, "DNETCLEAR");
var wirednowifi=WebUtil.getValuePair(tableNode, "WIREDNOWIFI");
var newpin=WebUtil.getValuePair(tableNode, "SECURID_NEWPINMODE");
var pap=WebUtil.getValuePair(tableNode, "PAP");
var chap=WebUtil.getValuePair(tableNode, "CHAP");
var mschap=WebUtil.getValuePair(tableNode, "MSCHAP");
var mschapv2=WebUtil.getValuePair(tableNode, "MSCHAPV2");
var cachesecurid=WebUtil.getValuePair(tableNode, "CACHE-SECURID");
var ikesecs=WebUtil.getValuePair(tableNode, "IKESECS");
var ikeenc=WebUtil.getValuePair(tableNode, "IKEENC");
var ikegroup=WebUtil.getValuePair(tableNode, "IKEGROUP");
var ikehash=WebUtil.getValuePair(tableNode, "IKEHASH");
var ikeauth=WebUtil.getValuePair(tableNode, "IKEAUTH");
var ikepasswd=WebUtil.getValuePair(tableNode, "IKEPASSWD");
var ipsecsecs=WebUtil.getValuePair(tableNode, "IPSECSECS");
var ipsecgroup=WebUtil.getValuePair(tableNode, "IPSECGROUP");
var ipsecenc=WebUtil.getValuePair(tableNode, "IPSECENC");
var ipsecauth=WebUtil.getValuePair(tableNode, "IPSECAUTH");
oldikepasswd =ikepasswd;
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+="<h2 class='sectiontitle' align='left'><em> VPN Settings > Dialers > </em> Edit( " + dialername +" )</h2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"Dialer.display()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML+="<div class='genericcontainer'>";
tableHTML += "<table class=\"datatable\"><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Dialer Name</td>";
tableHTML += "<td><input type=\"text\" length=\"10\"  "+WebUtil.isMaster()+" name='dialername' value=" + dialername+ " disabled></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Enable PPTP</td>";
if(pptp=='enabled')
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'  "+WebUtil.isMaster()+" name='pptp' checked></td> </tr>";
else
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='pptp'  "+WebUtil.isMaster()+" ></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Enable L2TP</td>";
if(l2tp=='enabled')
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'  "+WebUtil.isMaster()+" name='l2tp' checked></td> </tr>";
else
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'  "+WebUtil.isMaster()+" name='l2tp' ></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Send Direct Network Traffic in Clear(Split Tunneling)</td>";
if(dnetclear=='enabled')
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='dnetclear'  "+WebUtil.isMaster()+" checked></td> </tr>";
else
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'  "+WebUtil.isMaster()+" name='dnetclear'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Disable Wireless Devices When Client is Wired</td>";
if(wirednowifi=="enabled")
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'"+WebUtil.isMaster()+" name='wirednowifi' checked></td> </tr>";
else
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'"+WebUtil.isMaster()+" name='wirednowifi' ></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Enable SecurID New and Next Pin Mode</td>";
if(newpin=="enabled")
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'"+WebUtil.isMaster()+" name='newpin' checked></td> </tr>";
else
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox'"+WebUtil.isMaster()+" name='newpin' ></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Authentication</td><td>";
if(pap=='enabled')
tableHTML += "<input type=\"checkbox\" name='pap' class='radiocheckbox'  "+WebUtil.isMaster()+" checked>PAP";
else
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='pap'  "+WebUtil.isMaster()+" >PAP";
if(chap=='enabled')
tableHTML += "<input type=\"checkbox\" name='chap' class='radiocheckbox' "+WebUtil.isMaster()+"  checked>CHAP";
else
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='chap'  "+WebUtil.isMaster()+" >CHAP";
if(mschap=='enabled')
tableHTML += "<input type=\"checkbox\" name='mschap'  "+WebUtil.isMaster()+" class='radiocheckbox' checked>MSCHAP";
else
tableHTML += "<input type=\"checkbox\" name='mschap' class='radiocheckbox' "+WebUtil.isMaster()+" >MSCHAP";
if(mschapv2=='enabled')
tableHTML += "<input type=\"checkbox\" name='mschapv2' class='radiocheckbox'  "+WebUtil.isMaster()+" checked>MSCHAPv2";
else
tableHTML += "<input type=\"checkbox\" name='mschapv2' class='radiocheckbox' "+WebUtil.isMaster()+" >MSCHAPv2";
if(cachesecurid=='enabled')
tableHTML += "<input type=\"checkbox\" name='secureid'  "+WebUtil.isMaster()+" class='radiocheckbox' checked>Cache SecurID Token";
else
tableHTML += "<input type=\"checkbox\" name='secureid'  "+WebUtil.isMaster()+" class='radiocheckbox'>Cache SecurID Token";
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE lifetime</td>";
tableHTML += "<td><input type=\"text\" name='ikelifetime' size='7'  "+WebUtil.isMaster()+" value=" + ikesecs+ ">(secs)</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IKE encryption</td><td>";
if(ikeenc=='DES')
{
tableHTML += "<input type=\"radio\" name='ikeenc' value='3des'  "+WebUtil.isMaster()+" class='radiocheckbox'>3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ikeenc' value='des'  "+WebUtil.isMaster()+" class='radiocheckbox' checked>DES";
}
}
else
{
tableHTML += "<input type=\"radio\" name='ikeenc' class='radiocheckbox'  "+WebUtil.isMaster()+" value='3des' checked>3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ikeenc' class='radiocheckbox'  "+WebUtil.isMaster()+" value='des'>DES";
}
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE Diffie Hellman Group</td><td>";
if(ikegroup=='TWO')
{
tableHTML += "<input type=\"radio\" name='ikegroup' value='group2' class='radiocheckbox'  "+WebUtil.isMaster()+" checked>2";
tableHTML += "<input type=\"radio\" name='ikegroup' value='group1' class='radiocheckbox' "+WebUtil.isMaster()+" >1";
}
else
{
tableHTML += "<input type=\"radio\" name='ikegroup' value='group2'  "+WebUtil.isMaster()+" class='radiocheckbox'>2";
tableHTML += "<input type=\"radio\" name='ikegroup' value='group1'  "+WebUtil.isMaster()+" class='radiocheckbox' checked>1";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IKE Hash Algorithm</td><td>";
if(ikehash=='SHA')
{
tableHTML += "<input type=\"radio\" name='ikehash' value='sha' class='radiocheckbox'  "+WebUtil.isMaster()+" checked>SHA";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ikehash' value='md5' class='radiocheckbox' "+WebUtil.isMaster()+" >MD5";
}
}
else
{
tableHTML += "<input type=\"radio\" name='ikehash' class='radiocheckbox'  "+WebUtil.isMaster()+" value='sha' >SHA";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ikehash' class='radiocheckbox'  "+WebUtil.isMaster()+" value='md5'checked>MD5";
}
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE Authentication</td><td>";
if(ikeauth=='RSA-SIG')
{
tableHTML += "<input type=\"radio\" name='ikeauth' value='rsasig' class='radiocheckbox'  "+WebUtil.isMaster()+" checked>RSA Signatures";
tableHTML += "<input type=\"radio\" name='ikeauth' class='radiocheckbox'  "+WebUtil.isMaster()+" value='psk' >Preshared Key  Password <input type=\"password\" name='ikeauthpass' size='7'>";
}
else
{
tableHTML += "<input type=\"radio\" name='ikeauth' class='radiocheckbox' "+WebUtil.isMaster()+"  value='rsasig' >RSA Signatures";
tableHTML += "<input type=\"radio\" name='ikeauth' class='radiocheckbox'  "+WebUtil.isMaster()+" value='psk' checked>Preshared Key  Password <input type=\"password\" name='ikeauthpass' size='7' value='"+oldikepasswd+"' >";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IPSEC lifetime</td>";
tableHTML += "<td><input type=\"text\" name='ipseclifetime' size='7'  "+WebUtil.isMaster()+" value="+ ipsecsecs+ ">(secs)</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'> IPSEC Mode Group</td><td>";
if(ipsecgroup=='GROUP2')
{
tableHTML += "<input type=\"radio\" name='ipsecgroup' class='radiocheckbox'  "+WebUtil.isMaster()+" value='group2' checked>2";
tableHTML += "<input type=\"radio\" name='ipsecgroup' class='radiocheckbox'  "+WebUtil.isMaster()+" value='group1' >1";
}
else
{
tableHTML += "<input type=\"radio\" name='ipsecgroup' class='radiocheckbox'  "+WebUtil.isMaster()+" value='group2'>2";
tableHTML += "<input type=\"radio\" name='ipsecgroup' class='radiocheckbox'  "+WebUtil.isMaster()+" value='group1' checked>1";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IPSEC Encryption</td><td>";
if(ipsecenc=='ESP-3DES')
{
tableHTML += "<input type=\"radio\" name='ipsecenc' class='radiocheckbox' value='psk' checked "+WebUtil.isMaster()+" >ESP-3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ipsecenc' class='radiocheckbox' value='sig'  "+WebUtil.isMaster()+" >ESP-DES";
}
}
else
{
tableHTML += "<input type=\"radio\" name='ipsecenc' class='radiocheckbox' value='psk' "+WebUtil.isMaster()+" >ESP-3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ipsecenc' class='radiocheckbox' value='sig' checked "+WebUtil.isMaster()+" >ESP-DES";
}
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IPSEC Hash Algorithm</td><td>";
if(ipsecauth!='ESP-MD5-HMAC')
{
tableHTML += "<input type=\"radio\" name='ipsechash' class='radiocheckbox' value='psk' checked "+WebUtil.isMaster()+" >ESP-SHA-HMAC";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ipsechash' class='radiocheckbox' value='sig'  "+WebUtil.isMaster()+" >ESP-MD5-HMAC";
}
}
else
{
tableHTML += "<input type=\"radio\" name='ipsechash' class='radiocheckbox'  "+WebUtil.isMaster()+" value='psk'>ESP-SHA-HMAC";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" name='ipsechash' class='radiocheckbox'  "+WebUtil.isMaster()+" value='sig' checked>ESP-MD5-HMAC";
}
}
tableHTML += "</td> </tr>";
tableHTML += "</table>";
tableHTML +=
"<p> </p><div align=\"right\"><input type=\"button\" value=\" Cancel \" class=\"button\"  "+WebUtil.isMaster()+" onClick=\"Dialer.cancelEdit()\">&nbsp;<input type=\"button\" value=\" Update \"  "+WebUtil.isMaster()+" class=\"button\" onClick='Dialer.onAddDialer(0)'></div>";
var vm = WebUtil.show ("displayArea", true);
vm.innerHTML = tableHTML;
}
this.oneditDialer=function(index)
{
}
this.cancelEdit = function(index)
{
this.display();
}
this.addNewDialer = function ()
{
var tableHTML = "<DIV id=titlenbuttons>";
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > Dialers> </em> Add Dialer</H2>";
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"Dialer.display()\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody><tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Dialer Name</td>";
tableHTML += "<td><input type=\"text\" length=\"10\" name='dialername'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Enable PPTP</td>";
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='pptp'></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>Enable L2TP</td>";
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='l2tp' checked></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Send Direct Network Traffic In Clear(Split Tunneling)</td>";
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='dnetclear'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Disable Wireless Devices When Client is Wired</td>";
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='wirednowifi'></td> </tr>";
tableHTML += "<tr><td class='labelcell'>Enable SecurID New and Next Pin Mode</td>";
tableHTML += "<td><input type=\"checkbox\" class='radiocheckbox' name='newpin' ></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>Authentication</td><td>";
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='pap' checked>PAP";
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='chap' checked>CHAP";
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='mschap' checked>MSCHAP";
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='mschapv2' checked>MSCHAPv2";
tableHTML += "<input type=\"checkbox\" class='radiocheckbox' name='secureid'>Cache SecurID Token";
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE Lifetime (secs)</td>";
tableHTML += "<td><input type=\"text\" name='ikelifetime' size='7' value='28800'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IKE Encryption</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikeenc' value='3des' checked>3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikeenc' value='des'>DES";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE Diffie Hellman Group</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikegroup' value='group2' checked>2";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikegroup' value='group1'>1";
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IKE Hash Algorithm</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikehash' value='sha' checked>SHA";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikehash' value='md5'>MD5";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IKE Authentication</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikeauth' value='rsasig' >RSA Signatures";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ikeauth' value='psk' checked>Preshared Key  Password <input type=\"password\" name='ikeauthpass' size='7'>";
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IPSEC Lifetime (secs)</td>";
tableHTML += "<td><input type=\"text\" name='ipseclifetime' size='7' value='7200'></td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IPSEC Mode Group</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsecgroup' value='group2' checked>2";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsecgroup' value='group1'>1";
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell'>IPSEC Encryption</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsecenc' value='psk' checked>ESP-3DES";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsecenc' value='sig'>ESP-DES";
}
tableHTML += "</td> </tr>";
tableHTML += "<tr class=\"darkrow\"><td class='labelcell'>IPSEC Hash Algorithm</td><td>";
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsechash' value='psk' checked>ESP-SHA-HMAC";
if(L2tpConfig.fips_mode == "disabled") {
tableHTML += "<input type=\"radio\" class='radiocheckbox' name='ipsechash' value='sig'>ESP-MD5-HMAC";
}
tableHTML += "</td> </tr>";
tableHTML += "</table>";
tableHTML +=
"<p> </p><div align=\"right\"> <input type=\"button\" value=\" Done \" class=\"button\" onClick=\"Dialer.onAddDialer(0)\"></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.checkSpecialChars = function(p, spch)
{
var ind = 0;
var str = p;
var tmp = "";
while(-1 != (ind = str.indexOf(spch))) {
tmp += str.substr(0, ind);
if("\+" == spch) {
tmp += "&plus;";
}
else {
tmp += "\\"+spch;
}
if(ind+1 < str.length)
str = str.substr(ind+1, str.length);
else {
str = "";
break;
}
}
tmp += str;
return tmp;
}
this.onAddDialer = function(okapplyflag)
{
var commands=new Array();
var vm=document.getElementsByName('dialername')[0];
if(vm.value.length==0) {
alert("Enter a valid dialer name");
return;
}
var dialername=vm.value;
var maincmd="vpn-dialer \""+dialername+"\"";
commands[commands.length]=maincmd;
var vm=document.getElementsByName('pptp')[0];
var vm2=document.getElementsByName('l2tp')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" enable pptp";
}
else
commands[commands.length]=maincmd+" no enable pptp";
if(vm2.checked) {
commands[commands.length]=maincmd+" enable l2tp";
}
else
commands[commands.length]=maincmd+" no enable l2tp";
var vm=document.getElementsByName('dnetclear')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" enable dnetclear";
}
else
commands[commands.length]=maincmd+" no enable dnetclear";
var vm=document.getElementsByName('wirednowifi')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" enable wirednowifi";
}
else
commands[commands.length]=maincmd+" no enable wirednowifi";
var vm=document.getElementsByName('newpin')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" enable securid_newpinmode";
}
else
commands[commands.length]=maincmd+" no enable securid_newpinmode";
var vm=document.getElementsByName('pap')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" ppp authentication PAP";
}
else
commands[commands.length]=maincmd+" no ppp authentication PAP";
var vm=document.getElementsByName('chap')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" ppp authentication CHAP";
}
else
commands[commands.length]=maincmd+" no ppp authentication CHAP";
var vm=document.getElementsByName('mschap')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" ppp authentication MSCHAP";
}
else
commands[commands.length]=maincmd+" no ppp authentication MSCHAP";
var vm=document.getElementsByName('mschapv2')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" ppp authentication MSCHAPv2";
}
else
commands[commands.length]=maincmd+" no ppp authentication MSCHAPv2";
var vm=document.getElementsByName('secureid')[0];
if(vm.checked) {
commands[commands.length]=maincmd+" ppp authentication CACHE-SECURID";
}
else
commands[commands.length]=maincmd+" no ppp authentication CACHE-SECURID";
var vm=document.getElementsByName('ikelifetime')[0];
var k=parseInt(vm.value);
if(isNaN(k)) {
alert("Enter a valid value for IKE life time");
return;
}
if((k<300) ||(k>86400)) {
alert("Enter a valid value for IKE life time between 300 and 86400 seconds");
return;
}
commands[commands.length]=maincmd+" ike lifetime "+vm.value;
var vm=document.getElementsByName('ikeenc');
if(vm[0].checked)
commands[commands.length]=maincmd+" ike encryption 3DES";
else
commands[commands.length]=maincmd+" ike encryption DES";
var vm=document.getElementsByName('ikegroup');
if(vm[0].checked)
commands[commands.length]=maincmd+" ike group 2";
else
commands[commands.length]=maincmd+" ike group 1";
var vm=document.getElementsByName('ikehash');
if(vm[0].checked)
commands[commands.length]=maincmd+" ike hash sha";
else
commands[commands.length]=maincmd+" ike hash md5";
var vm=document.getElementsByName('ikeauth');
if(vm[0].checked)
commands[commands.length]=maincmd+" ike authentication rsa-sig";
else {
var ikeauthpass=document.getElementsByName('ikeauthpass')[0];
var p = ikeauthpass.value;
if (oldikepasswd != p){
if(ikeauthpass.value.length<6)
{
alert("Enter a valid preshared key password");
return;
} else if (WebUtil.checkInvalidPasswd(ikeauthpass)) {
return;
}
commands[commands.length]=maincmd+" ike authentication pre-share \""+WebUtil.fixpasswdCMD(p)+"\"";
}
}
var vm=document.getElementsByName('ipseclifetime')[0];
var k=parseInt(vm.value);
if(isNaN(k)) {
alert("Enter a valid value for IPSEC life time");
return;
}
if((k<300) ||(k>86400)) {
alert("Enter a valid value for IPSEC life time between 300 and 86400 seconds");
return;
}
commands[commands.length]=maincmd+" ipsec lifetime "+vm.value;
var vm=document.getElementsByName('ipsecgroup');
if(vm[0].checked)
commands[commands.length]=maincmd+" ipsec pfs group2";
else
commands[commands.length]=maincmd+" ipsec pfs group1";
var vm=document.getElementsByName('ipsecenc');
if(vm[0].checked)
commands[commands.length]=maincmd+" ipsec encryption esp-3des";
else
commands[commands.length]=maincmd+" ipsec encryption esp-des";
var vm=document.getElementsByName('ipsechash');
if(vm[0].checked)
commands[commands.length]=maincmd+" ipsec hash esp-sha-hmac";
else
commands[commands.length]=maincmd+" ipsec hash esp-md5-hmac";
for(n=0;n<commands.length;n++)
{
WebUtil.printDebug(commands[n]);
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error adding IPSEC configuration:"+WebUtil.isError(dataNode));
WebUtil.printDebug("Error executing command "+commands[n]);
}
}
if(okapplyflag==0)
Dialer.display ();
}
}
Dialer = new Dialer ();
function EmulateVPN ()
{
this.addresses=new Array();
this.displayPage = function ()
{
this.addresses=new Array();
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> Emulate VPN Servers</h2>";
tableHTML+= L2tpConfig.getHeaderHTML ('E');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable zebrastrip'><tbody><tr>";
tableHTML +=
"<th>IP Address</th><th>Action</th></tr>";
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show rights logon");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting logon information:"+WebUtil.isError(dataNode));
return;
}
var index=-1;
for(n=0;n<dataNode.childNodes.length;n++)
{
var dialerTableNode=dataNode.childNodes[n];
if(dialerTableNode.nodeName=='t')
{
index=n;
break;
}
}
var sAclTable=dataNode.childNodes[index];
var bFound=false;
for(n=1;n<sAclTable.childNodes.length;n++) {
var aclname=JsspCore.trim(sAclTable.childNodes[n].childNodes[1].firstChild.nodeValue);
if(aclname=='vpn-dst-nat')
bFound=true;
}
if(bFound)  {
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?show ip access-list vpn-dst-nat");
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting logon information:"+WebUtil.isError(dataNode));
return;
}
var aceTable=null;
for(n=0;n<dataNode.childNodes.length;n++) {
var d=dataNode.childNodes[n];
if(d.nodeName=='t') aceTable=d;
}
var k=1;
while(k<aceTable.childNodes.length)
{
var src=JsspCore.trim(aceTable.childNodes[k].childNodes[1].firstChild.nodeValue);
var dest=JsspCore.trim(aceTable.childNodes[k].childNodes[2].firstChild.nodeValue);
var service=JsspCore.trim(aceTable.childNodes[k].childNodes[3].firstChild.nodeValue);
var action=JsspCore.trim(aceTable.childNodes[k].childNodes[4].firstChild.nodeValue);
if((src=='any')&&(service=='svc-ike')&&
(action=='dst-nat'))
{
this.addresses[this.addresses.length]=dest;
}
k++;
}
}
for(n=0;n<this.addresses.length;n++) {
tableHTML +=
"<tr><td>"+this.addresses[n]+"</td><td><input type=\"button\" value=\" Delete \"  "+WebUtil.isMaster()+" class=\"button\" onClick=\"EmulateVPN.onDeleteAddress('"+this.addresses[n]+"')\"></td> </tr>";
}
tableHTML +=
"<tr class='datatableplaintr'><td colspan=\"2\"><div id='add'><input type=\"button\" value=\"Add \" "+WebUtil.isMaster()+" class=\"button\" onClick=\"EmulateVPN.addNewAddress()\""+SwitchMainTree.shouldEnable()+"></div></td></tr>";
tableHTML +="</table></div>"
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.addNewAddress = function()
{
var tableHTML="IP Address</td><td><input type='textbox' name='ipaddr' size='10'> <input class='button' type='button' value='Add' OnClick='EmulateVPN.onAddAddress()'> <input class='button' type='button' value='Cancel' OnClick='EmulateVPN.displayPage()'>";
var vm=WebUtil.show('add',true);
vm.innerHTML=tableHTML;
}
this.onDeleteAddress = function(addr)
{
var commands=new Array();
var maincmd="ip access-list session vpn-dst-nat";
commands[commands.length]=maincmd+" no any host "+addr+" svc-ike dst-nat";
commands[commands.length]=maincmd+" no any host "+addr+" svc-esp dst-nat";
commands[commands.length]=maincmd+" no any host "+addr+" svc-l2tp dst-nat";
commands[commands.length]=maincmd+" no any host "+addr+" svc-natt dst-nat";
commands[commands.length]=maincmd+" no any host "+addr+" udp 4500 dst-nat";
commands[commands.length]=maincmd+" no host "+addr+" user 50 permit";
for(n=0;n<commands.length;n++)
{
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
WebUtil.printDebug("Error executing command "+commands[n]);
}
}
EmulateVPN.displayPage ();
}
this.onAddAddress = function()
{
var commands=new Array();
var vm=document.getElementsByName('ipaddr')[0];
if(vm.value.length==0) {
alert("Enter a valid ip address");
return;
}
if(WebUtil.validateIP(vm.value).length>0)
{
alert("Enter a valid ip address");
return;
}
var maincmd="ip access-list session vpn-dst-nat";
commands[commands.length]=maincmd;
commands[commands.length]=maincmd+" any host "+vm.value+" svc-ike dst-nat";
commands[commands.length]=maincmd+" any host "+vm.value+" svc-esp dst-nat";
commands[commands.length]=maincmd+" any host "+vm.value+" svc-l2tp dst-nat";
commands[commands.length]=maincmd+" any host "+vm.value+" svc-natt dst-nat";
commands[commands.length]=maincmd+" any host "+vm.value+" udp 4500 dst-nat";
commands[commands.length]=maincmd+" host "+vm.value+" user 50 permit";
commands[commands.length]="user-role \"logon\" session-acl vpn-dst-nat position 1";
for(n=0;n<commands.length;n++)
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?"+commands[n]);
dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
alert ("Error adding address:"+WebUtil.isError(dataNode));
WebUtil.printDebug("Error executing command "+commands[n]);
}
EmulateVPN.displayPage ();
}
}
EmulateVPN = new EmulateVPN ();
function isLoggedIn() {
var obj = WebUtil.getShowVersion();
return (obj.model != "");
}
function VIA ()
{
this.displayPage = function ()
{
var xDoc = WebUtil.execXml("/screens/cmnutil/via_version.xml?os=win32");
var ver_win32 = "";
var ver_win64 = "";
var ver_mac = "";
var ver_ios = "";
var win32_custom = 0;
var win64_custom = 0;
var osx_custom = 0;
var ios_custom = 0;
if (xDoc != null) {
var via_tag = xDoc.getElementsByTagName("via");
ver_win32 = via_tag[0].getElementsByTagName("version")[0].firstChild.nodeValue;
var custom = via_tag[0].getElementsByTagName("custom");
if (custom.length) {
win32_custom = 1;
}
}
xDoc = WebUtil.execXml("/screens/cmnutil/via_version.xml?os=win64");
if (xDoc != null) {
var via_tag = xDoc.getElementsByTagName("via");
var node = via_tag[0].getElementsByTagName("version");
if (node.length) {
ver_win64 = via_tag[0].getElementsByTagName("version")[0].firstChild.nodeValue;
}
var custom = via_tag[0].getElementsByTagName("custom");
if (custom.length) {
win64_custom = 1;
}
}
xDoc = WebUtil.execXml("/screens/cmnutil/via_version.xml?os=osx");
if (xDoc != null) {
var via_tag = xDoc.getElementsByTagName("via");
var node = via_tag[0].getElementsByTagName("version");
if (node.length) {
ver_mac = via_tag[0].getElementsByTagName("version")[0].firstChild.nodeValue;
}
var custom = via_tag[0].getElementsByTagName("custom");
if (custom.length) {
osx_custom = 1;
}
}
xDoc = WebUtil.execXml("/screens/cmnutil/via_version.xml?os=ios");
if (xDoc != null) {
var via_tag = xDoc.getElementsByTagName("via");
var node = via_tag[0].getElementsByTagName("version");
if (node.length) {
ver_ios = via_tag[0].getElementsByTagName("version")[0].firstChild.nodeValue;
}
var custom = via_tag[0].getElementsByTagName("custom");
if (custom.length) {
osx_custom = 1;
}
}
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> VIA</h2>";
tableHTML+= L2tpConfig.getHeaderHTML ('V');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'>";
tableHTML += "<table class='datatable zebrastrip'><tbody><tr>";
tableHTML += "<colgroup>";
tableHTML += "<col width='15%'/><col width='5%'/><col width='80%'/>";
tableHTML += "</colgroup>";
tableHTML += "<th colspan=3 align='left'>VIA installers for various platforms</th></tr>";
tableHTML += "<tr><td colspan=3>&nbsp;</td></tr>";
tableHTML += "<tr><td>Windows 32-bit</td>";
tableHTML += "<td><a title='Download' href='/screens/cmnutil/viadownload?os=win32'>ansetup.msi</a></td>";
tableHTML += "<td>(Version:&nbsp;<a href='/screens/cmnutil/via_version.xml?os=win32'>" + ver_win32 + "</a>)&nbsp;";
if (win32_custom) {
tableHTML += "<a href='/screens/cmnutil/via_default.html?os=win32' onclick='return isLoggedIn()' target='via_upload'>Delete</a>";
} else {
tableHTML += "Built-in";
}
tableHTML += "</td></tr>";
if (ver_win64 != "") {
tableHTML += "<tr><td>Windows 64-bit</td>";
tableHTML += "<td><a title='Download' href='/screens/cmnutil/viadownload?os=win64'>ansetup64.msi</a></td>";
tableHTML += "<td>(Version:&nbsp;<a href='/screens/cmnutil/via_version.xml?os=win64'>" + ver_win64 + "</a>)&nbsp;";
if (win64_custom) {
tableHTML += "<a href='/screens/cmnutil/via_default.html?os=win64' onclick='return isLoggedIn()' target='via_upload'>Delete</a>";
}
tableHTML += "</td></tr>";
}
if (ver_mac != "") {
tableHTML += "<tr><td>Mac OSX</td>";
tableHTML += "<td><a title='Download' href='/screens/cmnutil/viadownload?os=osx'>anviainstaller.pkg</a></td>";
tableHTML += "<td>(Version:&nbsp;<a href='/screens/cmnutil/via_version.xml?os=osx'>" + ver_mac + "</a>)&nbsp;";
if (osx_custom) {
tableHTML += "<a href='/screens/cmnutil/via_default.html?os=osx' onclick='return isLoggedIn()' target='via_upload'>Delete</a>";
}
tableHTML += "</td></tr>";
}
if (ver_ios != "") {
tableHTML += "<tr><td>Apple iOS</td>";
tableHTML += "<td><a title='Download' href='/screens/cmnutil/viadownload?os=ios'>viaplugin.ipa</a></td>";
tableHTML += "<td>(Version:&nbsp;<a href='/screens/cmnutil/via_version.xml?os=ios'>" + ver_ios + "</a>)&nbsp;";
if (osx_custom) {
tableHTML += "<a href='/screens/cmnutil/via_default.html?os=osx' onclick='return isLoggedIn()' target='via_upload'>Delete</a>";
}
tableHTML += "</td></tr>";
}
tableHTML += "</table>";
tableHTML += "<p><div>";
tableHTML += "<form method='post' action='/screens/cmnutil/via_upload.html' onSubmit='return isLoggedIn()' enctype='multipart/form-data' target='via_upload'>";
tableHTML +=  "<table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=2 align='left'>Upload new VIA installers</th></tr>";
tableHTML += "<tr><td colspan=2>&nbsp;</td></tr>";
tableHTML += "<tr><td colspan=2><input type='file' name='viainstaller' /></td></tr>";
tableHTML += "<tr><td colspan='2'><input class='gold button' type=SUBMIT name='Upload' value='Upload' ></tr>";
tableHTML +=  "</tbody></table>";
tableHTML += "<input type='hidden' name='cmd' value='installer'>";
tableHTML += "</form></div></p>";
tableHTML += "<p>";
tableHTML += "<div><form method='post' action='/screens/cmnutil/via_upload.html' onSubmit='return isLoggedIn()' enctype='multipart/form-data' target='via_upload'>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<colgroup>";
tableHTML += "<col width='40%'/><col width='10%'/><col width='5%'/><col width='5%'/><col width='40%'/>";
tableHTML += "</colgroup>";
tableHTML += "<tr><th colspan=5 align='left'>Customize Logo</th></tr>";
tableHTML += "<tr><td colspan=5>&nbsp;</td></tr>";
tableHTML += "<tr><td align='left'>Upload your own logo: (Max size 128k)<br/>(Logo dimensions must be 176px wide by 46px high or smaller.)</td>";
tableHTML += "<td align='left'><input type='file' name='vialogo' id='vialogo' size='35'/></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='upload' value='Upload'></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='reset' value='Reset'></td>";
tableHTML += "<td align='left'><img src='/via/na/via_logo' width='200' height='51'/></td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "<input type='hidden' name='cmd' value='logo'>";
tableHTML += "</form></div></p>";
tableHTML += "<p>";
tableHTML += "<form method='post' action='/screens/cmnutil/via_upload.html' onSubmit='return isLoggedIn()' enctype='multipart/form-data' target='via_upload'>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<colgroup>";
tableHTML += "<col width='20%'/><col width='10%'/><col width='5%'/><col width='5%'/><col width='60%'/>";
tableHTML += "</colgroup>";
tableHTML += "<tr><th colspan=5 align='left'>Customize Welcome HTML</th></tr>";
tableHTML += "<tr><td colspan=5>&nbsp;</td></tr>";
tableHTML += "<tr><td align='left'>File to be imported:</td>";
tableHTML += "<td align='left'><input type='file' name='customhtml' id='customhtml' size='35'/></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='upload' value='Upload'></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='reset' value='Reset'></td>";
tableHTML += "<td></td>";
tableHTML += "</tr>";
tableHTML += "<tr><td></td>";
tableHTML += "<td align='left'><a href='/screens/cmnutil/via_custom_html?type=view' target='via_custom_html'>View</a>&nbsp;|&nbsp;<a href='/screens/cmnutil/via_custom_html?type=download'>Download</a></td></tr>";
tableHTML += "</table>";
tableHTML += "<input type='hidden' name='cmd' value='customhtml'>";
tableHTML += "</form>";
tableHTML += "<p>";
tableHTML += "<form method='post' action='/screens/cmnutil/via_upload.html' onSubmit='return isLoggedIn()' enctype='multipart/form-data' target='via_upload'>";
tableHTML += "<table class='datatable'><tbody>";
tableHTML += "<colgroup>";
tableHTML += "<col width='20%'/><col width='10%'/><col width='5%'/><col width='5%'/><col width='60%'/>";
tableHTML += "</colgroup>";
tableHTML += "<tr><th colspan=5 align='left'>Upload VIA Login Banner</th></tr>";
tableHTML += "<tr><td colspan=5>&nbsp;</td></tr>";
tableHTML += "<tr><td align='left'>File to be imported:</td>";
tableHTML += "<td align='left'><input type='file' name='vialoginbanner' id='vialoginbanner' size='35'/></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='upload' value='Upload'></td>";
tableHTML += "<td align='left'><input class='button' type=SUBMIT name='reset' value='Reset'></td>";
tableHTML += "<td></td>";
tableHTML += "</tr>";
tableHTML += "<tr><td></td>";
tableHTML += "<td align='left'><a href='/upload/bannervia.txt?type=view' target='bannervia'>View</a></td></tr>";
tableHTML += "</table>";
tableHTML += "<input type='hidden' name='cmd' value='vialoginbanner'>";
tableHTML += "</form>";
tableHTML += WebUtil.showApplyCommandBar("", "", "");
tableHTML += "<iframe id='via_upload' name='via_upload' style='display: none;' src='/images/arubalogo.gif'></iframe>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
this.displayPageOld = function ()
{
var xDoc = WebUtil.execXml("/screens/cmnutil/via_version.xml");
var ver = "";
if (xDoc != null) {
var via_tag = xDoc.getElementsByTagName("via");
ver = via_tag[0].getElementsByTagName("version")[0].firstChild.nodeValue;
}
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> VIA</h2>";
tableHTML+= L2tpConfig.getHeaderHTML ('V');
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'>";
tableHTML += "<table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=3 align='left'>VIA installers for various platforms</th></tr>";
tableHTML += "<tr><td colspan=3>&nbsp;</td></tr>";
tableHTML += "<tr><td width='30%'>Win32 (Windows XP, Windows Vista, Windows 7)</td>";
tableHTML += "<td width='15%'><a title='Download' href='/screens/cmnutil/viadownload?os=win32'>ansetup.msi</a></td>";
tableHTML += "<td>Version:&nbsp;" + ver + "</td></tr>";
tableHTML += "</table>";
tableHTML += "<p>";
tableHTML += "<form method='post' action='/screens/cmnutil/via_upload.html' onSubmit='return isLoggedIn()' enctype='multipart/form-data' target='via_upload'>";
tableHTML += "<table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=2 align='left'>Upload new VIA installers</th></tr>";
tableHTML += "<tr><td colspan=2>&nbsp;</td></tr>";
tableHTML += "<tr><td colspan=2><input type='file' name='viainstaller' /></td></tr>";
tableHTML += "<tr><td colspan='2'><select name='os'>";
tableHTML += "<option value='win32'>Win32</option>";
tableHTML += "</select></tr>";
tableHTML += "<tr><td colspan='2'><input class='gold button' type=SUBMIT name='Upload' value='Upload' ></tr>";
tableHTML += "</table>";
tableHTML += "<input type='hidden' name='cmd' value='installer'>";
tableHTML += "</form>";
tableHTML += "<p>";
tableHTML += "<form method='post' action='/screens/cmnutil/via_default.html' onSubmit='return isLoggedIn()' target='via_upload'>";
tableHTML += "<table class='datatable'><tbody><tr>";
tableHTML += "<th colspan=2 align='left'>Restore Default VIA installers</th></tr>";
tableHTML += "<tr><td colspan=2>&nbsp;</td></tr>";
tableHTML += "<tr><td colspan='2'><input class='gold button' type=SUBMIT name='Restore' value='Restore' ></tr>";
tableHTML += "</table>";
tableHTML += "</form>";
tableHTML += "<iframe id='via_upload' name='via_upload' style='display: none;' src='/images/arubalogo.gif'></iframe>";
tableHTML += "</div>";
tableHTML += "</div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
}
}
VIA = new VIA ();
function SiteToSite ()
{
this.showdpd =function (){
var enableDpd = document.getElementById("enabledpd");
var style_display = (enableDpd.checked) ? "" : "none";
var vm = document.getElementById('dpd_Tab');
if(vm)
vm.style.display = style_display;
if(enableDpd.checked){
var dpd = document.getElementsByName("dpd");
if (dpd[0].value == "")
dpd[0].value = 22;
if(dpd[1].value == "")
dpd[1].value = 2;
if(dpd[2].value == "")
dpd[2].value = 3;
}
}
this.dFlag = false;
this.displayPage = function (errorstr, refresh)
{
var dapcfg = "", dapcfgstr = "";
var tableHTML= "<h2 class='sectiontitle' align='left'><em> Advanced Services > VPN Services > </em> Site-To-Site</h2>";
tableHTML+= L2tpConfig.getHeaderHTML ('S');
if(refresh)
this.getCryptoLocalData();
tableHTML += "<div id='tabcontentscontainer'>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable'><tbody>";
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SW)) {
tableHTML+="<tr><td><div class='containerheader' align='left'><h3>IPSec Maps</h3></div>";
tableHTML+="<table class='datatable zebrastrip' cellspacing=0 cellpadding=10 >" ;
tableHTML+="<tr><th>Name</th><th>Subnet</th><th>Netmask</th><th>Dynamically Addressed<br />Peer Config</th><th width=20%>Actions</th></tr>";
for(n=0;n<this.cryptObject.ipsecmaps.length;n++) {
if(this.cryptObject.ipsecmaps[n]==null) continue;
dapcfg = "", dapcfgstr = "";
tableHTML+="<tr>";
tableHTML+="<td>"+this.cryptObject.ipsecmaps[n].name+"</td>";
tableHTML+="<td>"+this.cryptObject.ipsecmaps[n].dest+"</td>";
tableHTML+="<td>"+this.cryptObject.ipsecmaps[n].destmask+"</td>";
if(this.cryptObject.ipsecmaps[n].local_fqdn) {
dapcfgstr = "Initiator (";
dapcfgstr += this.cryptObject.ipsecmaps[n].local_fqdn+")";
} else if(this.cryptObject.ipsecmaps[n].peer_fqdn) {
dapcfgstr = "Responder";
if(this.cryptObject.ipsecmaps[n].peer_fqdn.match("any")) {
dapcfgstr += " (Any)";
} else {
dapcfgstr += " ("+this.cryptObject.ipsecmaps[n].peer_fqdn+")";
}
}
tableHTML+="<td>"+dapcfgstr+"</td>";
if (this.cryptObject.ipsecmaps[n].name == "default-local-master-ipsecmap" ||
this.cryptObject.ipsecmaps[n].number == "9999")
tableHTML+="<td>&nbsp</td>";
else
{
tableHTML+="<td><input class='button' type='button' value='Edit' OnClick=\"SiteToSite.onIPSecMapAdd('"+
this.cryptObject.ipsecmaps[n].name+"','"+
this.cryptObject.ipsecmaps[n].number+"')"+
"\"> <input class='button' type='button' value='Delete' OnClick=\"SiteToSite.onIPSecMapDelete('"+this.cryptObject.ipsecmaps[n].name+"','"+
this.cryptObject.ipsecmaps[n].number+"')\"></td>";
}
tableHTML+="</tr>";
}
tableHTML+="<tr class='datatableplaintr'><td colspan='5' align='left'><input class='button' type='button' value='Add' OnClick='SiteToSite.onIPSecMapAdd()'></td>";
tableHTML+="</tr>";
tableHTML+="</table></td></tr>";
}
tableHTML+="<tr><td>";
tableHTML += "<div class='containerheader' align='left'><h3> DPD Parameters </h3></div>";
tableHTML += "<table class='datatable' cellspacing=0 cellpadding=0 >" ;
tableHTML += "<tr><td class='labelcell' width='30%'>Enable DPD</td>";
tableHTML += "<td><input type='checkbox' id='enabledpd' ";
tableHTML += (this.olddpd[0] != "") ? "checked" : "";
tableHTML += " onClick='SiteToSite.showdpd()' /></td></tr></table>";
tableHTML += "<table class='datatable' cellspacing=0 cellpadding=0 id='dpd_Tab'>";
tableHTML += "<tr><td class='labelcell' width='30%'>Idle timeout </td>";
tableHTML += "<td><input class='textbox'  type='textbox' name='dpd'  size='10' value='"+this.olddpd[0]+"'></td></tr>";
tableHTML += "<tr><td class='labelcell' width='30%'>Retry timeout </td>";
tableHTML += "<td><input class='textbox'  type='textbox' name='dpd'  size='10' value='"+this.olddpd[1]+"'></td></tr>";
tableHTML += "<tr><td class='labelcell' width='30%'>Retry attempts </td>";
tableHTML += "<td><input class='textbox'  type='textbox' name='dpd'  size='10' value='"+this.olddpd[2]+"'></td></tr></table>";
tableHTML+="<table class='datatable' cellspacing=0 cellpadding=0 ><tr><td colspan ='2'>"
tableHTML+=WebUtil.showApplyCommandBar("","SiteToSite.ToggleCommands(this)", "SiteToSite.onCryptoApply()");
tableHTML+="</tr></td>"
tableHTML+="</table></div></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
if(errorstr!=null) {
var vm=WebUtil.show('result',true);
vm.innerHTML=errorstr;
}
this.showdpd();
}
this.clearKeys = function (index) {
WebUtil.clearPassword("key", "verifykey");
this.setFlag(index, true);
}
this.onFocusGateway = function (index) {
if(index == null) return;
if (index < this.cryptObject.ipsecmaps.length) {
dFlag=this.cryptObject.ipsecmaps[index].dFlag;
if (!dFlag) {
this.clearKeys(index);
}
}
}
this.getIkevPolicies = function (policyver) {
L2tpConfig.getL2tpConfigData();
this.S2SObject=new Object;
this.S2SObject.ikepolicies=new Array();
this.S2SObject.des_ikepolicies=new Array();
for (var i=0; i<L2tpConfig.L2tpObject.ikepolicies.length; i++) {
var ikePolicy = L2tpConfig.L2tpObject.ikepolicies[i];
if(ikePolicy.version == policyver){
var val = ikePolicy.prio;
if(val.indexOf("Protection")!=-1)
{
if(val.match(new RegExp("Protection ([0-9]*)"))) {
var value = RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default protection")!=-1)
{
if(val.match(new RegExp("Default protection ([0-9]*)"))) {
var value = "Default - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default RAP")!=-1)
{
if(val.match(new RegExp("Default RAP ([0-9]*)"))) {
var value = "Default RAP - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default Cluster")!=-1)
{
if(val.match(new RegExp("Default Cluster ([0-9]*)"))) {
var value = "Default Cluster - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default IKEV2")!=-1)
{
if(val.match(new RegExp("Default IKEV2 ([0-9]*)"))) {
var value = "Default IKEV2 - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default IKEV1")!=-1){
if(val.match(new RegExp("Default IKEV1 ([0-9]*)"))) {
var value = "Default IKEV1 - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
else if(val.indexOf("Default Suite-B")!=-1)
{
if(val.match(new RegExp("Default Suite-B ([0-9]*)"))) {
var value = "Default Suite-B - " + RegExp.$1;
this.S2SObject.ikepolicies.push(value);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
} else {
this.S2SObject.ikepolicies.push(val);
this.S2SObject.des_ikepolicies.push(ikePolicy);
}
}
}
}
this.hostTypeSelected = function(){
var vm = document.getElementsByName('SrcType');
if(vm){
var vm1 = document.getElementById('SrcTypeIp');
var vm2 = document.getElementById('SrcTypeVlan');
if(vm1.checked){
WebUtil.show('srcNatRow', true);
WebUtil.show('srcNatMaskRow', true);
WebUtil.show('srcNatVlanRow', false);
} else if (vm2.checked){
WebUtil.show('srcNatRow', false);
WebUtil.show('srcNatMaskRow', false);
WebUtil.show('srcNatVlanRow', true);
} else {
WebUtil.show('srcNatRow', false);
WebUtil.show('srcNatMaskRow', false);
WebUtil.show('srcNatVlanRow', false);
}
}
}
this.destTypeSelected = function(){
var vm = document.getElementsByName('DestType');
if(vm){
var vm1 = document.getElementById('DestTypeIp');
var vm2 = document.getElementById('DestTypeAny');
if(vm1.checked){
WebUtil.show('destMaskRow', true);
WebUtil.show('destNatRow', true);
} else {
WebUtil.show('destMaskRow', false);
WebUtil.show('destNatRow', false);
}
}
}
this.OnChangeVersion = function(version, ikev_policies) {
var vm = document.getElementsByName('version')[0].value;
this.getIkevPolicies(vm);
var str = "";
str += "<select name=\'ikev_policies\'><option value=\"\">None</option>";
for(var i=0;i<this.S2SObject.ikepolicies.length;i++)
{
var value=null;
var indexDash = this.S2SObject.ikepolicies[i].lastIndexOf("-");
if(indexDash!=-1)
{
value = this.S2SObject.ikepolicies[i].substring(indexDash+2);
}
else
{
value = this.S2SObject.ikepolicies[i];
}
if(ikev_policies == value) {
str += "<option value='"+ value +"' selected>" + this.S2SObject.ikepolicies[i] + "</option>";
} else {
str += "<option value='"+ value +"'>" + this.S2SObject.ikepolicies[i] + "</option>";
}
}
str += "</select>";
document.getElementById('ikev2_tr').style.display = "";
document.getElementById('ikev2_td').innerHTML = str;
document.getElementById('ikev2_tr_ip').style.display = (vm== "v2")?"":"none";
document.getElementById('ikev2_factoryCertAuthRow').style.display = (vm== "v2")?"":"none";
}
this.onIPSecMapAdd = function(name, number)
{
var source=null;
var sourcevlan=null;
var sourcetype=null;
var dsblIPsecMap="";
var sourcemask=null;
var representation = "";
var dest=null;
var destmask=null;
var desttype="ip";
var peer=null;
var peer_cert_dn=null;
var vlan=null;
var ikev_policies=null
var pfs=null;
var acl = null;
var lifetimesecs=null;
var lifetimekb=null;
var preconnect=null;
var forcednatt=null;
var forceTunnelMode=null;
var ipcompressionVpn = null;
var factoryCertAuthRowVpn = null;
var trusted=null;
var transformset=null;
var key=null;
var caCert = null;
var serverCert = null;
var index=null;
var version=null;
CertMgr.getAllCerts();
var cList = CertMgr.cList;
var tableHTML = "<DIV id=titlenbuttons>";
if(name==null) {
isEdit= false;
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > Site-To-Site> </em> Add IPSec Map</H2>";
} else {
isEdit= true;
tableHTML+= "<H2 class=sectiontitle align=\"left\"><em>Advanced Services > VPN Services > Site-To-Site > </em> Edit IPSec Map("+name+")</H2>";
index=this.findCryptoLocalData(name,number);
if (index>=0)
{
var cObj = this.cryptObject.ipsecmaps[index];
dsblIPsecMap = cObj.dsblIPsecMap;
source = cObj.source;
sourcevlan = cObj.sourcevlan;
sourcetype = cObj.sourcetype;
sourcemask = cObj.sourcemask;
representation = cObj.representation;
desttype=cObj.desttype;
dest=cObj.dest;
destmask=cObj.destmask;
peer=cObj.peer;
peer_cert_dn=cObj.peer_cert_dn;
vlan=cObj.vlan;
version=cObj.version;
ikev_policies=cObj.ikev_policies;
pfs=cObj.pfs;
acl = cObj.acl;
lifetimesecs=cObj.lifetimesecs;
lifetimekb=cObj.lifetimekb;
preconnect=cObj.preconnect;
forcednatt=cObj.forcednatt;
forceTunnelMode=cObj.forceTunnelMode;
ipcompressionVpn=cObj.ipcompressionVpn;
factoryCertAuthRowVpn = cObj.factoryCertAuthRowVpn;
trusted=cObj.trusted;
transformset=cObj.transformset;
key=cObj.key;
caCert=(cObj.caCert) ? cObj.caCert : null;
serverCert=(cObj.serverCert) ? cObj.serverCert : null;
this.setFlag(index, false);
}
}
tableHTML += "<DIV id=toppagebuttons><INPUT class=button onclick=\"SiteToSite.displayPage(null, false)\" type=button value=\"&laquo; Back\"></DIV></DIV>";
tableHTML += "<div id='sectioncontent' class='genericcontainer'><table class='datatable' id='addIPSecMapTbl'><tbody><tr>";
tableHTML +="<tr><td class=\"\"></td></tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Name</td>";
tableHTML += "<td><input type=\"text\" maxlength=\"63\" name=\'name\'";
if(name!=null)
tableHTML+=" value='"+name+"' disabled";
else
tableHTML+=" value=''";
tableHTML += "></td> </tr>";
tableHTML +="<tr class=\"darkrow\"><td class='labelcell' colspan='2'>Disable IPSec Map</td><td><input type=\"checkbox\" name=\'dsblIPsecMap\'";
if(name!=null)
tableHTML += ""+dsblIPsecMap+"></input></td></tr>";
else
tableHTML +="></input></td></tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Priority</td>";
tableHTML += "<td><input type=\"text\" length=\"10\" name=\'number\'";
if(number!=null) {
tableHTML+=" disabled value='"+number+"'";
} else {
tableHTML+=" value='100'";
}
tableHTML +="></td> </tr>";
var selectedSrctypeIp = (source||(!isEdit))?"checked":"";
var selectedSrctypeVlan = (sourcevlan)?"checked":"";
var selectedSrctypeAny = (sourcetype=="any")?"checked":"";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Source Network Type</td>";
tableHTML +="<td><input type='radio' name='SrcType' class='radiocheckbox' id = 'SrcTypeIp' onclick ='SiteToSite.hostTypeSelected()'"+selectedSrctypeIp+" >IP Address";
tableHTML +="&nbsp;&nbsp;<input type='radio' name='SrcType' class='radiocheckbox' id = 'SrcTypeVlan' onclick ='SiteToSite.hostTypeSelected()' "+selectedSrctypeVlan+">VLAN";
tableHTML +="&nbsp;&nbsp;<input type='radio' name='SrcType' class='radiocheckbox' id = 'SrcTypeAny' onclick ='SiteToSite.hostTypeSelected()' "+selectedSrctypeAny+">Any</td></tr>";
var displaySrctypeIp = (source||(!isEdit))?"":"style='display:none'";
var displaySrctypeVlan = (sourcevlan)?"":"style='display:none'";
var vlanArr = WebUtil.getConfiguredVlan();
tableHTML +="<tr class=\"lightrow\" "+displaySrctypeVlan+" id='srcNatVlanRow'><td class='labelcell' colspan='2'>Source Network VLAN</td><td><select id='selectSrcNatVlan'><option value=''>None</option>";
var configuredSrcVlan = "";
for (var i = 0; i<vlanArr.length ;i++){
configuredSrcVlan =(sourcevlan ==vlanArr[i])?"selected=selected":"";
tableHTML+="<option value ="+vlanArr[i]+" "+configuredSrcVlan+">"+vlanArr[i]+"</option>";
}
tableHTML +="</select></td></tr>";
tableHTML +="<tr class=\"lightrow\" "+displaySrctypeIp+" id='srcNatRow'><td class='labelcell' colspan='2'>Source Network</td>";
tableHTML +=
"<td><input type=\"text\" length=\"15\" maxlength=15 name=\'source\'";
if(source!=null) {
tableHTML+=" value='"+source+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\" "+displaySrctypeIp+" id='srcNatMaskRow'><td class='labelcell' colspan='2'>Source Subnet Mask</td>";
tableHTML +=
"<td><input type=\"text\" length=\"15\" maxlength=15 name=\'sourcemask\'";
if(sourcemask!=null) {
tableHTML+=" value='"+sourcemask+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="></td> </tr>";
var selectedDesttypeIp = (!isEdit)?"checked":desttype!=="any"?"checked":"";
var selectedDesttypeAny = (desttype=="any")?"checked":"";
var displayDesttypeIp = (desttype=="ip")?"":"style='display:none'";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Destination Network Type</td>";
tableHTML +="<td><input type='radio' name='DestType' class='radiocheckbox' id = 'DestTypeIp' onclick ='SiteToSite.destTypeSelected()'"+selectedDesttypeIp+" >IP Address";
tableHTML +="&nbsp;&nbsp;<input type='radio' name='DestType' class='radiocheckbox' id = 'DestTypeAny' onclick ='SiteToSite.destTypeSelected()' "+selectedDesttypeAny+">Any</td></tr>";
tableHTML +="<tr "+displayDesttypeIp+" id = 'destNatRow'class=\"lightrow\"><td class='labelcell' colspan='2'>Destination Network</td>";
tableHTML +=
"<td><input type=\"text\" length=\"15\" maxlength=15 name=\'dest\'";
if(dest!=null) {
tableHTML+=" value='"+dest+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr "+displayDesttypeIp+" id ='destMaskRow' class=\"lightrow\"><td class='labelcell' colspan='2'>Destination Subnet Mask</td>";
tableHTML +="<td><input type=\"text\" length=\"15\" maxlength=15 name=\'destmask\'";
if(destmask!=null) {
tableHTML+=" value='"+destmask+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="></td> </tr>";
var selectedPeerIp = ((!isEdit)||WebUtil.validateIP(peer, null, true).length == 0)?"checked":"";
var selectedPeerFqdn = (selectedPeerIp=="")?"checked":"";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Peer Gateway Type</td>";
tableHTML +="<td><input type='radio' name='PeerType' class='radiocheckbox' id = 'PeerTypeIp' "+selectedPeerIp+">IP";
tableHTML +="&nbsp;&nbsp;<input type='radio' name='PeerType' class='radiocheckbox' id = 'PeerTypeFqdn' "+selectedPeerFqdn+">FQDN</td></tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Peer Gateway</td>";
tableHTML +="<td><input type=\"text\" length=\"15\" maxlength=15 name=\'peer\' ";
if(peer!=null) {
tableHTML+=" value='"+peer+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="onclick='SiteToSite.onFocusGateway("+index+")' onfocus='SiteToSite.onFocusGateway()' onchange='SiteToSite.onFocusGateway("+index+")'";
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Peer Certificate Subject Name</td>";
tableHTML +="<td><input type=\"text\" length=\"15\" name=\'peer_cert_dn\' ";
if(peer_cert_dn!=null) {
tableHTML+=" value='"+peer_cert_dn+"'";
} else {
tableHTML+=" value=''";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Security Association Lifetime(seconds)</td>";
tableHTML +=
"<td><input type=\"text\" length=\"15\" maxlength=5 name=\'lifetimesecs\'";
var lifetimesecschecked = "";
if(lifetimesecs!=null && lifetimesecs.length>0) {
tableHTML+=" value='"+lifetimesecs+"' ";
} else {
tableHTML+=" value='' ";
lifetimesecschecked = "checked";
}
var secsfncallparam = (lifetimesecs == '')?")":"," +lifetimesecs+")";
var secsfncall = "L2tpConfig.onChangeLifetimeDef(\"lifetimesecsdef\",\"lifetimesecs\""+secsfncallparam;
tableHTML +="><input type=checkbox name='lifetimesecsdef' style='vertical-align: middle; border:none; margin-top: 0px;' onclick='"+secsfncall+"' ";
tableHTML +=lifetimesecschecked + "><label> Default (300 - 86400 secs)</label>";
tableHTML +="</td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Security Association Lifetime(Kilobytes)</td>";
tableHTML +=
"<td><input type=\"text\" length=\"15\" maxlength=10 name=\'lifetimekb\'";
var lifetimekbchecked = "";
if(lifetimekb!=null && lifetimekb.length>0 && lifetimekb!=" N/A") {
lifetimekb = lifetimekb.replace(/\s/g, "");
tableHTML+=" value='"+lifetimekb+"' ";
} else {
tableHTML+=" value='' ";
lifetimekbchecked = "checked";
lifetimekb = '';
}
var kbfncallparam = (lifetimekb == '')?")":"," +lifetimekb+")";
var kbfncall = "L2tpConfig.onChangeLifetimeDef(\"lifetimekbdef\",\"lifetimekb\""+kbfncallparam;
tableHTML +="><input type=checkbox name='lifetimekbdef' style='vertical-align: middle; border:none; margin-top: 0px;' onclick='"+kbfncall+"' ";
tableHTML +=lifetimekbchecked + "><label> Default (1000 - 1000000000 KB)</label>";
tableHTML +="</td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Version</td>";
tableHTML +="<td><select name=\'version\' style='width:75' onChange=\"SiteToSite.OnChangeVersion('" + version + "');\"><option value=\"\">None</option>";
tableHTML +="<option value=\"v1\"";
if(version!=null && version=="v1")
tableHTML+=" SELECTED";
tableHTML +=" >v1</option>";
tableHTML +="<option value=\"v2\"";
if(version!=null && version=="v2")
tableHTML+=" SELECTED";
tableHTML +=" >v2</option>";
tableHTML +="></td> </tr>";
var display = "";
if(version == null || version == "v1") {
display = "display:none";
} else if (version == "v2") {
display = "";
}
tableHTML +="<tr id='ikev2_tr' class=\"lightrow\" style='" + display + "'><td class='labelcell' colspan='2'>IKEv Policies</td>";
tableHTML +="<td id='ikev2_td'></td></tr>";
tableHTML +="<tr id='ikev2_tr_ip' style='" + display + "' class=\"lightrow\"><td class='labelcell' colspan='2'>IP Compression</td>";
tableHTML +=
"<td><input type=\"checkbox\" id=\'ipcompressionvpn\'";
if(ipcompressionVpn!=null && ipcompressionVpn) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr id='ikev2_factoryCertAuthRow'  style='" + display + "' class=\"lightrow\"><td class='labelcell' colspan='2'>Factory Certificate Authentication</td>";
tableHTML +="<td><input type=\"checkbox\" id=\'factory-cert-auth-row-vpn\'";
if(factoryCertAuthRowVpn!=null && factoryCertAuthRowVpn) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>VLAN</td>";
tableHTML += "<td><select name='vlan' style='width:75'>";
tableHTML += "<option value=\"0\">None</option>";
var myDoc1 = WebUtil.execXml(WebUtil.execCommandContextXml +"?show vlan");
var dataNode1 = null;
if (myDoc1 != null)
dataNode1 = WebUtil.getResult(myDoc1);
if (WebUtil.isError(dataNode1)) {
alert("Error getting VLAN information: " + WebUtil.isError(dataNode1));
return ;
}
var tableNode1 = dataNode1.childNodes[0];
var m = 0;
for (m = 1; m < tableNode1.childNodes.length; m++) {
myVlanId =JsspCore.trim(tableNode1.childNodes[m].firstChild.firstChild.nodeValue);
tableHTML += "<option value=\"" + myVlanId + "\"";
if (vlan!=null && vlan == myVlanId)
tableHTML += "SELECTED";
tableHTML += ">" + myVlanId + "</option>";
}
tableHTML += "</select></td></tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>PFS</td>";
tableHTML +=
"<td><select name=\'pfs\' style='width:75'><option value=\"\">None</option>";
tableHTML +="<option value=\"group1\"";
if(pfs!=null && pfs=="group1")
tableHTML+=" SELECTED";
tableHTML +=" >group1</option>";
tableHTML +="<option value=\"group2\"";
if(pfs!=null && pfs=="group2")
tableHTML+=" SELECTED";
tableHTML +=" >group2</option>";
tableHTML +="<option value=\"group14\"";
if(pfs!=null && pfs=="group14")
tableHTML+=" SELECTED";
tableHTML +=" >group14</option>";
tableHTML +="<option value=\"group19\"";
if(pfs!=null && pfs=="group19")
tableHTML+=" SELECTED";
tableHTML +=" >group19</option>";
tableHTML +="<option value=\"group20\"";
if(pfs!=null && pfs=="group20")
tableHTML+=" SELECTED";
tableHTML +=" >group20</option>";
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Route ACL name</td>";
tableHTML += "<td><select name='accessGroupTxt'>";
tableHTML += "<option value=''>none</option>";
var acls=new Array();
if(WebUtil.isLicenseKeyInstalled(WebUtil.WLAN_SGW)){
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml +"?show route-access-list");
var dataNode = null;
if (xDoc != null)
dataNode =  WebUtil.parseCliTable(xDoc);
var len = dataNode[0].rows.length;
for (var i = 0;i<len;i++) {
if(dataNode[0].rows[i][0]) {
acls.push(JsspCore.trim(dataNode[0].rows[i][0]));
}
}
}
for (m = 0; m < acls.length; m++) {
tableHTML += "<option value='"+acls[m]+"' ";
tableHTML += (acl == acls[m]) ? "selected" : "";
tableHTML += 	">"+acls[m]+"</option>";
}
tableHTML += "</select> in</td></tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Pre-Connect</td>";
tableHTML +=
"<td><input type=\"checkbox\" name=\'preconnect\'";
if(preconnect!=null && preconnect) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Trusted Tunnel</td>";
tableHTML +=
"<td><input type=\"checkbox\" name=\'trusted\'";
if(trusted!=null && trusted) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Enforce NATT</td>";
tableHTML +=
"<td><input type=\"checkbox\" name=\'forcednatt\'";
if(forcednatt!=null && forcednatt) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +="<tr class=\"lightrow\"><td class='labelcell' colspan='2'>Force Tunnel Mode</td>";
tableHTML +=
"<td><input type=\"checkbox\" name=\'forceTunnelMode\'";
if(forceTunnelMode!=null && forceTunnelMode) {
tableHTML+=" CHECKED";
} else {
tableHTML+=" ";
}
tableHTML +="></td> </tr>";
tableHTML +=
"<tr class=\"lightrow\" align=\"left\"><td align=\"top\" class=labelcell colspan='2'>Tranform Sets</td><td align=\"left\"><input type=\"text\" name=\"transformset\" value=\"";
if (transformset!=null)
tableHTML += transformset
tableHTML += "\" length=\"15\" maxlength=\"60\">&nbsp;<input type=\"button\" name=\"addtransformset\" value=\"<--\" class=\"button\" onclick=\"SiteToSite.addTransformSet()\">&nbsp;<select name='selecttransformset' onClick = ''>";
var xDoc = WebUtil.execXml (WebUtil.execCommandContextXml+
"?show crypto ipsec transform-set");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting IPSec Transform Sets:"+WebUtil.isError(dataNode));
return;
}
for(n=0;n<dataNode.childNodes.length;n++)
{
var val=dataNode.childNodes[n].firstChild.nodeValue;
if (val.match(/Transform set (.*):/))
tableHTML += "<option value=\"" + RegExp.$1 + "\">" + RegExp.$1 + "</option>";
}
tableHTML += "</select></td></tr>";
tableHTML += "<tr class='lightrow'><td colspan='3' class='labelcell'><label id='dyn_addr_peer'><input type='checkbox' class='radiocheckbox' name='dynmically_addr_peer' onClick='SiteToSite.onChangeDynamicAddressedPeer()' />&nbsp;Dynamically Addressed Peer</label></td></tr>";
tableHTML += "<tr id='initresp_radio_row' class='lightrow'><td class='labelcell'>&nbsp;</td>";
tableHTML += "<td  class='labelcell'><label id='fdqn_init'><input type='radio' class='radiocheckbox' name='fqdn_opts' onClick='SiteToSite.onChangeFqdnPeerType();' />Initiator</label>&nbsp;<label id='fqdn_resp'><input type='radio' class='radiocheckbox' name='fqdn_opts' onClick='SiteToSite.onChangeFqdnPeerType()' />Responder</label></td></tr>";
tableHTML += "<tr class='lightrow' id='fqdn_init_row'><td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>FQDN</td>";
tableHTML += "<td><input type='text' name='fqdn_init_id' value='' /></td></tr>";
tableHTML += "<tr class='lightrow' id='fqdn_resp_row1'><td class='labelcell'>&nbsp;</td>";
tableHTML += "<td class='labelcell'>FQDN</td>";
tableHTML += "<td><label id='fqdn_all'><input type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='SiteToSite.onChangeFqdnRespPeer("+index+")' />All Peers</label></td></tr>";
tableHTML += "<tr class='lightrow' id='fqdn_resp_row2'><td class='labelcell' colspan='2'>&nbsp;</td>";
tableHTML += "<td><label id='fqdn_perpeer'><input type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='SiteToSite.onChangeFqdnRespPeer("+index+")' />Per Peer ID:</label>&nbsp;<input type='text' name='fqdn_resp_peer' onChange='SiteToSite.onChangeResponderFqdnVal("+index+")' /></td></tr>";
var isCertificate = (name != null && serverCert != null && caCert != null) ? true : false;
var isConventional = !isCertificate;
tableHTML += "<tr class='lightrow'><td colspan='3' class='labelcell'><label id='assocTypeConv'><input type='radio' class='radiocheckbox' name='assocType' onClick='SiteToSite.onChangeAssocType(true)' ";
tableHTML += (isConventional) ? "checked" : "";
tableHTML += "/>Pre-Shared Key</label></td></tr>";
var repOptArr = ['Text-based', 'Hex-based'];
var repOpt = "";
var repOptArrLen = repOptArr.length;
for(var k = 0; k < repOptArrLen; k++){
if(repOptArr[k] == representation){
repOpt +="<option value='"+repOptArr[k]+"' selected='selected'>"+repOptArr[k]+"</option>";
}else{
repOpt +="<option value='"+repOptArr[k]+"'>"+repOptArr[k]+"</option>";
}
}
tableHTML += "<tr class=\"lightrow\"><td class='labelcell' width='15px'>&nbsp;</td><td class='labelcell'>Representation Type</td><td><select id='repType_site' onchange='WebUtil.clearPassword(\"key\", \"verifykey\");'>"+repOpt+"</select></td></tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell' width='15px'>&nbsp;</td><td class='labelcell'>IKE Shared Secret</td>";
tableHTML += "<td><input type=\"password\" length=\"15\" maxlength=128 name=\'key\'";
if(key!=null) {
key = unescape(key);
tableHTML+=" value='"+key+"'";
}
tableHTML += " onFocus='SiteToSite.clearKeys("+index+");'></td> </tr>";
tableHTML += "<tr class=\"lightrow\"><td class='labelcell' width='15px'>&nbsp;</td><td class='labelcell'>Verify IKE Shared Secret</td>";
tableHTML += "<td><input type=\"password\" length=\"15\" maxlength=128 name=\'verifykey\'";
if(key!=null)
tableHTML+=" value='"+key+"'";
tableHTML +="></td> </tr>";
tableHTML += "<tr class='lightrow'><td colspan='3' class='labelcell'><label id='assocTypeLabelCert'><input type='radio' class='radiocheckbox' name='assocType' onClick='SiteToSite.onChangeAssocType(true)' ";
tableHTML += (isCertificate) ? "checked" : "";
tableHTML += "/>Certificate</label></td></tr>";
tableHTML += "<tr class='lightrow'><td class='labelcell' width='15px'>&nbsp;</td><td class='labelcell'>Server Certificate</td><td><select name='ike_serverCert'>";
tableHTML += "<option value='--none--'>--NONE--</option>";
for(var sKey in cList) {
if(sKey.match("ServerCert")) {
var sSelected = (serverCert && (serverCert == cList[sKey].name)) ? "selected" : "";
tableHTML += "<option value='"+cList[sKey].name+"' "+sSelected+">"+cList[sKey].name+"</option>";
}
}
tableHTML += "</select></td></tr>";
tableHTML += "<tr class='lightrow'><td class='labelcell' width='15px'>&nbsp;</td><td class='labelcell'>CA Certificate</td><td><select name='ike_caCert'>";
tableHTML += "<option value='--none--'>--NONE--</option>";
for(var caKey in cList) {
if(caKey.match("TrustedCA")) {
var caSelected = (caCert && (caCert == cList[caKey].name)) ? "selected" : "";
tableHTML += "<option value='"+cList[caKey].name+"' "+caSelected+">"+cList[caKey].name+"</option>";
}
}
tableHTML += "</select></td></tr>";
tableHTML += "</table>";
tableHTML +="<p> </p><div align=\"right\"><input type=\"button\" value=\" Done\" class=\"button\" onClick=\"SiteToSite.onAddIPSecMap("+index+")\"></div>";
var vm = WebUtil.show ('displayArea', true);
vm.innerHTML = tableHTML;
WebUtil.sortOptions(document.getElementsByName("vlan")[0]);
WebUtil.sortOptions(document.getElementsByName("pfs")[0]);
WebUtil.sortOptions(document.getElementsByName("selecttransformset")[0]);
L2tpConfig.onChangeLifetimeDef("lifetimesecsdef","lifetimesecs",lifetimesecs);
L2tpConfig.onChangeLifetimeDef("lifetimekbdef","lifetimekb",lifetimekb);
this.onChangeAssocType();
this.popDynamicAddressedPeer(index);
this.onChangeDynamicAddressedPeer();
SiteToSite.OnChangeVersion(version, ikev_policies);
}
this.popDynamicAddressedPeer = function(ix) {
if(ix == null) {
return;
}
var x = document.getElementsByName("dynmically_addr_peer")[0];
var fqdn_opts = document.getElementsByName("fqdn_opts");
var fqdn_init_id = document.getElementsByName("fqdn_init_id");
var fqdn_resp_opts = document.getElementsByName("fqdn_resp_opts");
var fqdn_resp_peer = document.getElementsByName("fqdn_resp_peer");
var o = this.cryptObject.ipsecmaps[ix];
var lfqdn=(o.local_fqdn?o.local_fqdn:""), pfqdn=(o.peer_fqdn?o.peer_fqdn:"");
x.checked = (lfqdn.length > 0 || pfqdn.length > 0) ? true : false;
if(lfqdn.length > 0) {
fqdn_opts[0].checked = true;
fqdn_init_id[0].value = lfqdn;
} else if(pfqdn.length > 0) {
fqdn_opts[1].checked = true;
if(pfqdn.match("any")) {
fqdn_resp_opts[0].checked = true;
} else {
fqdn_resp_opts[1].checked = true;
fqdn_resp_peer[0].value = pfqdn;
}
}
this.onChangeFqdnRespPeer();
}
this.onChangeDynamicAddressedPeer = function() {
this.onChangeFqdnPeerType();
}
this.onChangeFqdnPeerType = function() {
var i = 0, f = false, vm = null, x = document.getElementsByName("fqdn_opts");
var y = document.getElementsByName("dynmically_addr_peer")[0];
var idlist = new Array("fqdn_init_row", "fqdn_resp_row1", "fqdn_resp_row2");
var keyword = (x && x[0].checked) ? "init" : "resp";
var bgColor = (y.checked) ? WebUtil.disabledColor : WebUtil.enabledColor;
var z = document.getElementsByName("fqdn_resp_opts");
keyword = (y && !y.checked) ? "initresp" : keyword;
for(i=0; i<x.length; i++) {
if(f == false) {
f = x[i].checked;
}
x[i].disabled = !y.checked;
x[i].style.backgroundColor = bgColor;
}
if(f == false) {
x[0].checked = true;
f = false;
for(i=0; i<z.length; i++) {
if(f == false) {
f = z[i].checked;
}
}
if(f == false) {
z[0].checked = true;
this.onChangeFqdnRespPeer();
}
}
var radObj = document.getElementsByName("fqdn_opts");
if (y.checked) {
if (radObj[0].checked) {
this.addRemovePerPeerIDOncheck("remove");
this.addRemoveFQDNOncheck("add");
} else {
this.addRemoveFQDNOncheck("remove");
this.addRemovePerPeerIDOncheck("add");
}
}else {
this.addRemoveFQDNOncheck("remove");
this.addRemovePerPeerIDOncheck("remove");
}
if(x[0].checked ==  true){
var ipsecIndex=this.getIndex();
if(ipsecIndex != -1 && this.ocryptObject.ipsecmaps[ipsecIndex]){
if(this.ocryptObject.ipsecmaps[ipsecIndex].local_fqdn != "")
document.getElementsByName("fqdn_init_id")[0].value = this.ocryptObject.ipsecmaps[ipsecIndex].local_fqdn;
}
}
}
this.getIndex = function(){
var name = document.getElementsByName('name')[0].value;
var number = document.getElementsByName('number')[0].value;
return this.findCryptoLocalData(name,number);
}
this.addRemoveFQDNOncheck = function(act) {
var elem             = document.getElementById("fqdn_init_row");
var fqdn_init_id     = document.getElementsByName("fqdn_init_id")[0];
var fqdn_init_idVAl  = "";
if(fqdn_init_id){
fqdn_init_idVAl = fqdn_init_id.value;
}
if (elem) {
elem.parentNode.removeChild(elem);
}
if (act == "add") {
var target = document.getElementById("initresp_radio_row");
var row1 = document.createElement('tr');
row1.id = "fqdn_init_row";
row1.className = "lightrow";
var cell0 = row1.insertCell(0);
cell0.setAttribute("class", "labelcell");
cell0.innerHTML = "&nbsp;";
var cell1 = row1.insertCell(1);
cell1.setAttribute("class", "labelcell");
cell1.innerHTML = "FQDN";
var cell2 = row1.insertCell(2);
cell2.innerHTML = "<input type='text' name='fqdn_init_id' value='"+fqdn_init_idVAl+"' />";
target.parentNode.insertBefore(row1, target.nextSibling );
}
}
this.addRemovePerPeerIDOncheck = function(act) {
var elem              = document.getElementById("fqdn_resp_row1");
var fqdn_resp_opts    = document.getElementsByName("fqdn_resp_opts")[0];
var fqdn_resp_optsSt  = true;
var fqdn_resp_peer   = document.getElementsByName("fqdn_resp_peer")[0];
var fqdn_resp_peerVl = "";
if(fqdn_resp_peer){
fqdn_resp_peerVl  =fqdn_resp_peer.value;
}
if(fqdn_resp_opts){
fqdn_resp_optsSt = fqdn_resp_opts.checked;
}
else{
var ipsecIndex=this.getIndex();
if(ipsecIndex != -1 && this.ocryptObject.ipsecmaps[ipsecIndex]){
if(this.ocryptObject.ipsecmaps[ipsecIndex].peer_fqdn == "any")
fqdn_resp_optsSt = true;
else if(this.ocryptObject.ipsecmaps[ipsecIndex].peer_fqdn != "any" && this.ocryptObject.ipsecmaps[ipsecIndex].peer_fqdn != ""){
fqdn_resp_optsSt = false;
fqdn_resp_peerVl = this.ocryptObject.ipsecmaps[ipsecIndex].peer_fqdn;
}
}
}
if (elem) {
elem.parentNode.removeChild(elem);
}
var elem = document.getElementById("fqdn_resp_row2");
if (elem) {
elem.parentNode.removeChild(elem);
}
if (act == "add") {
var index = null;
var target = document.getElementById("initresp_radio_row");
var row1   = document.createElement('tr');
row1.id    = "fqdn_resp_row1";
row1.className = "lightrow";
var cell0 = row1.insertCell(0);
cell0.setAttribute("class", "labelcell");
cell0.innerHTML = "&nbsp;";
var cell1 = row1.insertCell(1);
cell1.setAttribute("class", "labelcell");
cell1.innerHTML = "FQDN";
var cell2 = row1.insertCell(2);
var chk = '';
var chk1 = '';
if (fqdn_resp_optsSt){
chk = "checked";
} else {
chk1 = "checked";
}
cell2.innerHTML = "<label id='fqdn_all'><input "+chk+" type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='SiteToSite.onChangeFqdnRespPeer("+index+")' />All Peers</label>";
target.parentNode.insertBefore(row1, target.nextSibling );
var target = document.getElementById("fqdn_resp_row1");
var row1   = document.createElement('tr');
row1.id    = "fqdn_resp_row2";
row1.className = "lightrow";
var cell0 = row1.insertCell(0);
cell0.setAttribute("class", "labelcell");
cell0.innerHTML = "&nbsp;";
var cell1 = row1.insertCell(1);
cell1.setAttribute("class", "labelcell");
cell1.innerHTML = "FQDN";
var cell2 = row1.insertCell(2);
cell2.innerHTML = "<label id='fqdn_perpeer'><input "+chk1+" type='radio' class='radiocheckbox' name='fqdn_resp_opts' onClick='SiteToSite.onChangeFqdnRespPeer("+index+")' />Per Peer ID:</label>&nbsp;<input value='"+fqdn_resp_peerVl+"' type='text' name='fqdn_resp_peer' onChange='SiteToSite.onChangeResponderFqdnVal("+index+")' />";
target.parentNode.insertBefore(row1, target.nextSibling );
if(fqdn_resp_peerVl == "")
document.getElementsByName("fqdn_resp_peer")[0].disabled = true;
}
}
this.onChangeFqdnRespPeer = function(ix) {
var x = document.getElementsByName("fqdn_resp_opts");
var y = document.getElementsByName("fqdn_resp_peer");
if(!x[0].checked && !x[1].checked) {
x[0].checked = true;
}
y[0].disabled = x[0].checked;
y[0].style.backgroundColor = (x[0].checked) ? WebUtil.disabledColor : WebUtil.enabledColor;
var ipsecIndex=this.getIndex();
if(ipsecIndex != -1 && this.ocryptObject.ipsecmaps[ipsecIndex]){
var peerFqdn = this.ocryptObject.ipsecmaps[ipsecIndex].peer_fqdn;
if(peerFqdn != "any" && peerFqdn != ""){
y[0].value = peerFqdn;
}
}
y[0].value = x[0].checked ? "" : y[0].value;
this.onChangeResponderFqdnVal(ix);
}
this.onChangeResponderFqdnVal = function(ix) {
if(ix == null || ix >= this.cryptObject.ipsecmaps.length) return;
var dFlag = this.cryptObject.ipsecmaps[ix].dFlag;
if(!dFlag) {
this.clearKeys(ix);
}
}
this.onChangeAssocType = function(trigggerFromRadio) {
var vm     = document.getElementsByName("assocType");
var ike    = document.getElementsByName("key")[0];
var cike   = document.getElementsByName("verifykey")[0];
var sCert  = document.getElementsByName("ike_serverCert")[0];
var caCert = document.getElementsByName("ike_caCert")[0];
var peerCert = document.getElementsByName("peer_cert_dn")[0];
var repType = document.getElementById("repType_site");
if(vm[0].checked) {
ike.style.backgroundColor = WebUtil.enabledColor;
repType.removeAttribute("disabled");
cike.style.backgroundColor = WebUtil.enabledColor;
sCert.style.backgroundColor = WebUtil.disabledColor;
caCert.style.backgroundColor = WebUtil.disabledColor;
peerCert.style.backgroundColor = WebUtil.disabledColor;
if(trigggerFromRadio){
peerCert.value = "";
}
sCert.options[0].selected = true;
caCert.options[0].selected = true;
} else if(vm[1].checked) {
WebUtil.clearPassword('key', 'verifykey');
ike.style.backgroundColor = WebUtil.disabledColor;
repType.setAttribute("disabled","disabled");
cike.style.backgroundColor = WebUtil.disabledColor;
sCert.style.backgroundColor = WebUtil.enabledColor;
caCert.style.backgroundColor = WebUtil.enabledColor;
peerCert.style.backgroundColor = WebUtil.enabledColor;
if(trigggerFromRadio){
var index=this.getIndex();
var indexAvaiable = this.ocryptObject.ipsecmaps[index] ? true : false;
if(parseInt(index) != -1){
peerCert.value = (indexAvaiable && this.ocryptObject.ipsecmaps[index].peer_cert_dn)?this.ocryptObject.ipsecmaps[index].peer_cert_dn:"";
if(indexAvaiable && this.ocryptObject.ipsecmaps[index].serverCert)
sCert.value = this.ocryptObject.ipsecmaps[index].serverCert;
else
sCert.options[0].selected = true;
if(indexAvaiable && this.ocryptObject.ipsecmaps[index].caCert)
caCert.value = this.ocryptObject.ipsecmaps[index].caCert;
else
caCert.options[0].selected = true;
}
}
}
ike.disabled = vm[1].checked;
cike.disabled = vm[1].checked;
sCert.disabled = vm[0].checked;
caCert.disabled = vm[0].checked;
peerCert.disabled = vm[0].checked;
}
this.setFlag = function(index, input) {
if(index!=null)
this.cryptObject.ipsecmaps[index].dFlag=input;
}
this.addTransformSet = function ()
{
var vm1=document.getElementsByName('transformset')[0];
var transformset=vm1.value;
if (transformset=="")
tsets=new Array();
else
tsets=transformset.split(",");
if (tsets.length>=4) {
alert("Cannot add more than 4 Transform-sets")
vm1.select();
return;
}
var vm=document.getElementsByName('selecttransformset')[0];
nval=vm.options[vm.selectedIndex].value;
for (var i=0; i<tsets.length; i++)
{
if (tsets[i]==nval)
return;
}
tsets[tsets.length]=vm.options[vm.selectedIndex].value;
vm1.value=tsets.toString();
}
this.onAddIPSecMap = function (index)
{
var dsblIPsecMap=null;
var name=null;
var number=null;
var source=null;
var sourcemask=null;
var sourcevlan=null;
var sourcetype=null;
var representation = "";
var desttype=null;
var dest=null;
var destmask=null;
var peer=null;
var peer_cert_dn=null;
var vlan=null;
var ikev_policies=null;
var version=null;
var acl = null;
var pfs=null;
var lifetimesecs=null;
var lifetimekb=null;
var preconnect=null;
var forcednatt=null;
var forceTunnelMode=null;
var ipcompressionVpn=null;
var factoryCertAuthRowVpn=null;
var trusted=null;
var transformset=null;
var key=null;
var assocType=null;
var serverCert=null;
var caCert=null, fqdn_iid=null, fqdn_rpeer=null;
var dynAddrPeer=null, fqdn_opts=null, fqdn_ropts=null, lfqdn=null, pfqdn=null;
var vm=document.getElementsByName('dsblIPsecMap')[0];
dsblIPsecMap=(vm.checked)?"checked":"";
representation = document.getElementById('repType_site').value;
var vm=document.getElementsByName('name')[0];
if(vm.value.length==0) {
alert("Enter a valid name");
vm.select();
return;
}else if(vm.value.match(new RegExp(/[+\"$&`<>?']+/))) {
alert("The following characters are not allowed +\"$&`<>?' in the ipsec map name.");
vm.select();
return;
}
name=vm.value;
vm=document.getElementsByName('number')[0];
number=vm.value;
if(isNaN(number) || parseInt(number)>9998 || parseInt(number)<1) {
alert("Enter a valid priority");
vm.select();
return;
}
vm=document.getElementsByName('source')[0];
source=vm.value;
var sourcetype=document.getElementById('SrcTypeIp').checked ?"ip":document.getElementById('SrcTypeVlan').checked?"vlan":"any";
var srctypevlan =document.getElementById('selectSrcNatVlan');
if(sourcetype=="ip"){
if(WebUtil.validateIP(vm.value).length>0)
{
alert("Enter a valid ip address");
vm.select();
return;
}
vm=document.getElementsByName('sourcemask')[0];
if(WebUtil.validateIP(vm.value).length>0)
{
alert("Enter a valid mask");
vm.select();
return;
}
sourcemask=vm.value;
}else if(sourcetype=="vlan"){
if(srctypevlan.value==""){
alert("Please select a vlan id for source network.");
return;
}
sourcevlan= srctypevlan.value;
}
var desttype=document.getElementById('DestTypeIp').checked ?"ip":"any";
vm=document.getElementsByName('dest')[0];
if(desttype!=="any" && WebUtil.validateIP(vm.value, 'v4', true).length>0)
{
alert("Enter a valid ip address");
vm.select();
return;
}
dest=vm.value;
vm=document.getElementsByName('destmask')[0];
if(desttype!=="any" && WebUtil.validateIP(vm.value, 'v4', true).length>0)
{
alert("Enter a valid mask");
vm.select();
return;
}
destmask=vm.value;
var ptypeFqdn =document.getElementById('PeerTypeFqdn').checked;
vm=document.getElementsByName('peer')[0];
if(!ptypeFqdn && vm.value.length >= 0 && vm.value != "0.0.0.0" && WebUtil.validateIP(vm.value).length>0) {
alert("Enter a valid Peer Gateway IP.");
vm.select();
return;
} else if(ptypeFqdn && (vm.value.trim()=="" || WebUtil.validateIP(vm.value).length==0)){
alert("Enter a valid Peer Gateway FQDN.");
vm.select();
return;
}
peer=vm.value;
vm=document.getElementsByName('peer_cert_dn')[0];
peer_cert_dn=vm.value;
vm2=document.getElementsByName('lifetimesecsdef')[0];
vm=document.getElementsByName('lifetimesecs')[0];
if(!vm2.checked && (isNaN(vm.value) || vm.value<300 || vm.value>86400)) {
alert("Enter a valid lifetime between 300 and 86400");
vm.select();
return;
}
lifetimesecs=vm.value;
vm2=document.getElementsByName('lifetimekbdef')[0];
vm=document.getElementsByName('lifetimekb')[0];
if(!vm2.checked && (isNaN(vm.value) || vm.value<1000 || vm.value>1000000000)) {
alert("Enter a valid lifetime between 1000 and 1000000000");
vm.select();
return;
}
lifetimekb=vm.value;
vm=document.getElementsByName('vlan')[0];
vlan=vm.options[vm.selectedIndex].value;
vm=document.getElementsByName('version')[0];
version=vm.options[vm.selectedIndex].value;
if(version!=='v2' && ptypeFqdn) {
alert("peer-ip fqdn is only supported on version v2.");
return;
}
vm=document.getElementsByName('ikev_policies')[0];
ikev_policies=vm.options[vm.selectedIndex].value;
vm=document.getElementsByName('pfs')[0];
pfs=vm.options[vm.selectedIndex].value;
vm 	= document.getElementsByName('accessGroupTxt')[0];
acl = vm.options[vm.selectedIndex].value;
vm=document.getElementsByName('preconnect')[0];
preconnect=vm.checked;
vm=document.getElementsByName('trusted')[0];
trusted=vm.checked;
vm=document.getElementsByName('forcednatt')[0];
forcednatt=vm.checked;
vm=document.getElementsByName('forceTunnelMode')[0];
forceTunnelMode=vm.checked;
if(version=='v2') {
vm=document.getElementById('ipcompressionvpn');
ipcompressionVpn=vm.checked;
vm=document.getElementById('factory-cert-auth-row-vpn');
factoryCertAuthRowVpn=vm.checked;
}
vm=document.getElementsByName('transformset')[0];
if (vm.value.length==0)
transformset=new Array();
else
transformset=vm.value.split(",");
if(transformset.length>4) {
alert("Maximum number of transform set is 4");
vm.select();
return;
}
dynAddrPeer = document.getElementsByName("dynmically_addr_peer")[0];
if(dynAddrPeer.checked) {
fqdn_opts = document.getElementsByName("fqdn_opts");
var peer_vm=document.getElementsByName('peer')[0];
if(fqdn_opts[0].checked) {
peer_vm=document.getElementsByName('peer')[0];
if(peer_vm.value.length == 0 || peer_vm.value == "0.0.0.0") {
alert("Please provide a valid Peer Gateway IP Address");
peer_vm.select();
return;
}
fqdn_iid = document.getElementsByName("fqdn_init_id");
if(fqdn_iid[0].value.length < 3 || fqdn_iid[0].value.length > 160) {
alert("Please provide a valid FQDN ID");
fqdn_iid[0].select();
return;
}
lfqdn = (fqdn_iid[0]) ? fqdn_iid[0].value : "";
} else {
if(peer_vm.value.length > 0 && peer_vm.value != "0.0.0.0") {
alert("Peer Gateway IP Address needs to be set 0.0.0.0");
peer_vm.select();
return;
}
fqdn_ropts = document.getElementsByName("fqdn_resp_opts");
fqdn_rpeer = document.getElementsByName("fqdn_resp_peer");
if(fqdn_ropts[1].checked && (fqdn_rpeer[0].value.length < 3 ||
fqdn_rpeer[0].value.length > 160)) {
alert("Please provide a valid FQDN ID");
fqdn_rpeer[0].select();
return;
}
pfqdn = (fqdn_ropts[0].checked) ? "any" : fqdn_rpeer[0].value;
}
}
assocType = document.getElementsByName("assocType");
var hexReg = new RegExp( /^[0-9A-Fa-f]+$/ );
var repTypeVal = document.getElementById("repType_site");
var factAuth = document.getElementById("factory-cert-auth-row-vpn");
if(assocType[0].checked && !ptypeFqdn && !factAuth.checked) {
var vm1=vm=document.getElementsByName('key')[0];
if (vm.value.length<6 || vm.value.length>64) {
alert("Please enter valid value for key (6-64 chars)");
vm.select();
return;
}
if(vm && repTypeVal && repTypeVal.value.toLowerCase() == 'hex-based' && !hexReg.test(vm.value) && vm.value != '********'){
alert("Please enter valid Hex characters");
vm.focus();
return;
}
if (WebUtil.checkInvalidPasswd(vm)) {
return;
}
key=vm.value;
vm=document.getElementsByName('verifykey')[0];
if (vm.value!=key) {
alert("The IKE Shared Secret entries do not match");
vm1.select();
return;
}
} else if(assocType[1].checked) {
var tcs = document.getElementsByName("ike_serverCert")[0];
var tcac = document.getElementsByName("ike_caCert")[0];
if(tcs.options[tcs.selectedIndex].value == "--none--") {
alert("Please choose a valid Server Certificate.");
return;
}
if(tcac.options[tcac.selectedIndex].value == "--none--") {
alert("Please choose a valid CA Certificate.");
return;
}
serverCert = tcs.value;
caCert = tcac.value;
}
var maps=this.cryptObject.ipsecmaps;
var idx=index;
if (idx==null) {
maps[maps.length]= new Object();
idx=maps.length-1;
}
maps[idx].dsblIPsecMap=dsblIPsecMap;
maps[idx].representation = representation;
maps[idx].name=name;
maps[idx].number=number;
maps[idx].sourcetype=sourcetype;
maps[idx].source=source;
maps[idx].sourcemask=sourcemask;
maps[idx].sourcevlan=sourcevlan;
maps[idx].desttype=desttype;
maps[idx].dest=dest;
maps[idx].destmask=destmask;
maps[idx].peer=peer;
maps[idx].peer_cert_dn=peer_cert_dn;
maps[idx].peer_fqdn=pfqdn;
maps[idx].local_fqdn=lfqdn;
maps[idx].vlan=vlan;
maps[idx].version=version;
maps[idx].ikev_policies=ikev_policies;
maps[idx].pfs=pfs;
maps[idx].acl=acl;
maps[idx].lifetimesecs=lifetimesecs;
maps[idx].lifetimekb = lifetimekb;
maps[idx].preconnect=preconnect;
maps[idx].forcednatt=forcednatt;
maps[idx].forceTunnelMode=forceTunnelMode;
maps[idx].ipcompressionVpn=ipcompressionVpn;
maps[idx].factoryCertAuthRowVpn=factoryCertAuthRowVpn;
maps[idx].trusted=trusted;
maps[idx].transformset=transformset;
maps[idx].key=key;
maps[idx].serverCert=serverCert;
maps[idx].caCert=caCert;
SiteToSite.displayPage(null, false);
}
this.onIPSecMapDelete = function(name, number)
{
if(!confirm("Are you sure you want to delete the IPSec Map "+name+" ?"))
return;
for(n=0;n<this.cryptObject.ipsecmaps.length;n++) {
if(this.cryptObject.ipsecmaps[n]==null) continue;
if(this.cryptObject.ipsecmaps[n].name==name &&
this.cryptObject.ipsecmaps[n].number==number)
this.cryptObject.ipsecmaps[n]=null;
}
SiteToSite.displayPage(null, false);
}
this.cryptObject=new Object();
this.ocryptObject=new Object();
this.getIsakmpSharedKeysTbl = function(tblname, tblsrc) {
var i = 0;
for(i=0; i<tblsrc.length; i++) {
if(WebUtil.trimString(tblsrc[i].name) == tblname) {
return tblsrc[i];
}
}
return new Array();
}
this.convertIkeSecretsStruct = function(o) {
var i=0, j=0, tmp = {"ip":"", "masklength":"", "key":"", "representation":""};
var ret_o = new Array();
for(i=0; i<o.rows.length; i++) {
tmp = {"ip":"", "masklength":"", "key":"", "representation":""};
tmp.ip = o.rows[i][0];
tmp.masklength = o.rows[i][1];
tmp.key = o.rows[i][2];
tmp.representation = o.rows[i][3];
ret_o.push(tmp);
}
return ret_o;
}
this.getFqdnKey = function(o, fqdnkey) {
var i=0;
for(i=0; i<o.length; i++) {
if(fqdnkey == "any") {
if(o[i][0].length)
return o[i][0];
} else {
if(o[i][0] == fqdnkey)
return o[i][1];
}
}
return null;
}
this.getFqdnResp = function(o, fqdnkey) {
var i=0;
for(i=0; i<o.length; i++) {
if(fqdnkey == "any") {
if(o[i][0].length) {
return o[i][1];
}
} else {
if(o[i][0] == fqdnkey) {
return o[i][2];
}
}
}
return null;
}
this.getCryptoLocalData = function()
{
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto isakmp key");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting ISAKMP Keys:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var kdata=this.cryptObject.ikesecrets=new Array();
var xdata = this.cryptObject.fqdn = new Array();
var ydata = this.cryptObject.anyfqdn = new Array();
var isakmp_tbls = WebUtil.parseCliTable(xDoc);
var tblnames = new Array("ISAKMP Local Pre-Shared keys configured for ANY FQDN",
"ISAKMP Local Pre-Shared keys configured by FQDN",
"ISAKMP Local Pre-Shared keys configured by Address",
"ISAKMP Global Pre-Shared keys configured by Address");
for(var isk=0; isk<tblnames.length; isk++) {
var isakmp_o = this.getIsakmpSharedKeysTbl(tblnames[isk], isakmp_tbls);
if(isk == 0) {
xdata = isakmp_o;
} else if(isk == 1) {
ydata = isakmp_o;
} else if(isk == 2) {
kdata = this.convertIkeSecretsStruct(isakmp_o);
}
}
var mdata=this.cryptObject.ipsecmaps=new Array();
var omdata=this.ocryptObject.ipsecmaps=new Array();
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto-local ipsec-map");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (dataNode != null) {
if (WebUtil.isError (dataNode)) {
alert ("Error getting ip sec map:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
var val="";
for(n=0;n<dataNode.childNodes.length;n++) {
val=JsspCore.trim(dataNode.childNodes[n].firstChild.nodeValue);
if (val.match(new RegExp("Crypto Map Template\"(.*)\" (.*)")))
{
mdata[mdata.length]=new Object;
mdata[mdata.length-1].name=RegExp.$1;
mdata[mdata.length-1].number=RegExp.$2;
mdata[mdata.length-1].dsblIPsecMap="";
mdata[mdata.length-1].version="";
mdata[mdata.length-1].ikev_policies="";
mdata[mdata.length-1].pfs="";
mdata[mdata.length-1].acl="";
mdata[mdata.length-1].peer_cert_dn="";
mdata[mdata.length-1].peer_fqdn="";
mdata[mdata.length-1].local_fqdn="";
mdata[mdata.length-1].factoryCertAuthRowVpn=false;
omdata[omdata.length]=new Object;
omdata[omdata.length-1].name=RegExp.$1;
omdata[omdata.length-1].number=RegExp.$2;
omdata[omdata.length-1].dsblIPsecMap="";
omdata[omdata.length-1].version="";
omdata[omdata.length-1].pfs="";
omdata[omdata.length-1].acl="";
omdata[mdata.length-1].peer_cert_dn="";
omdata[mdata.length-1].peer_fqdn="";
omdata[mdata.length-1].local_fqdn="";
omdata[omdata.length-1].factoryCertAuthRowVpn=false;
}
if (val.match(new RegExp("IKE Version: (.*)")))
{
if(RegExp.$1=="1") {
version="v1";
} else {
version="v2";
}
mdata[mdata.length-1].version=version;
omdata[omdata.length-1].version=version;
}
if (val.match(new RegExp("IKEv1 Policy: (.*)")))
{
mdata[mdata.length-1].ikev_policies=RegExp.$1;
omdata[omdata.length-1].ikev_policies=RegExp.$1;
}
if (val.match(new RegExp("IKEv2 Policy: (.*)")))
{
if(RegExp.$1 == "DEFAULT"){
mdata[mdata.length-1].ikev_policies = "10006";
omdata[omdata.length-1].ikev_policies = "10006";
}
else{
mdata[mdata.length-1].ikev_policies=RegExp.$1;
omdata[omdata.length-1].ikev_policies=RegExp.$1;
}
}
if(val.match(new RegExp("DISABLED")))
{  mdata[mdata.length-1].dsblIPsecMap="checked";
omdata[omdata.length-1].dsblIPsecMap="checked";
}
if (val.match(new RegExp("PFS (.*): (.*)Use the (.*)-bit (.*)")))
{
if(RegExp.$3=="768") {
pfs="group1";
} else if(RegExp.$3=="1024") {
pfs="group2";
} else if(RegExp.$3=="2048") {
pfs="group14";
} else if(RegExp.$3=="256") {
pfs="group19";
} else if(RegExp.$3=="384") {
pfs="group20";
}
mdata[mdata.length-1].pfs=pfs;
omdata[omdata.length-1].pfs=pfs;
}
if (val.match(new RegExp("Peer gateway: (.*)")))
{
mdata[mdata.length-1].peer=RegExp.$1;
mdata[mdata.length-1].key=null;
omdata[omdata.length-1].peer=RegExp.$1;
omdata[omdata.length-1].key=null;
for (var i=0; i<kdata.length; i++)
{
if (kdata[i].ip==RegExp.$1) {
mdata[mdata.length-1].key=kdata[i].key;
omdata[omdata.length-1].key=kdata[i].key;
mdata[mdata.length-1].representation=kdata[i].representation;
omdata[omdata.length-1].representation=kdata[i].representation;
}
}
}
if (val.match(new RegExp("Peer certificate DN: (.*)"))) {
var peer_cert = RegExp.$1;
peer_cert = peer_cert.replace(/\"/gi, "");
mdata[mdata.length-1].peer_cert_dn=peer_cert;
omdata[omdata.length-1].peer_cert_dn=peer_cert;
}
if(val.match(new RegExp(/Peer FQDN: (.*)/))) {
var pfqdn_val = RegExp.$1;
mdata[mdata.length-1].peer_fqdn = pfqdn_val;
omdata[mdata.length-1].peer_fqdn = pfqdn_val;
if(mdata[mdata.length-1].key == null) {
var fqdnKey = this.getFqdnKey(ydata.rows, pfqdn_val);
mdata[mdata.length-1].key = fqdnKey;
omdata[omdata.length-1].key = fqdnKey;
var representation = this.getFqdnResp(ydata.rows,pfqdn_val);
mdata[mdata.length-1].representation = representation;
omdata[mdata.length-1].representation = representation;
}
}
if(val.match(new RegExp(/Peer ANY FQDN/))) {
mdata[mdata.length-1].peer_fqdn = "any";
omdata[omdata.length-1].peer_fqdn = "any";
if(mdata[mdata.length-1].key == null) {
var fqdnKey = this.getFqdnKey(xdata.rows, "any");
mdata[mdata.length-1].key = fqdnKey;
omdata[omdata.length-1].key = fqdnKey;
var representation = this.getFqdnResp(xdata.rows,"any");
mdata[mdata.length-1].representation = representation;
omdata[mdata.length-1].representation = representation;
}
}
if(val.match(new RegExp(/Local FQDN: (.*)/))) {
var lfqdn_val = RegExp.$1;
mdata[mdata.length-1].local_fqdn = lfqdn_val;
omdata[omdata.length-1].local_fqdn = lfqdn_val;
}
if (val.match(new RegExp("Interface: VLAN (.*)")))
{
mdata[mdata.length-1].vlan=RegExp.$1;
omdata[omdata.length-1].vlan=RegExp.$1;
}
if (val.match(new RegExp("ip access-group (.*) (.*)")))
{
mdata[mdata.length-1].acl=RegExp.$1;
omdata[omdata.length-1].acl=RegExp.$1;
}
if (val.match(new RegExp("Source network: (.*)/(.*)")))
{
mdata[mdata.length-1].source=RegExp.$1;
mdata[mdata.length-1].sourcemask=RegExp.$2;
mdata[mdata.length-1].sourcetype="ip";
omdata[omdata.length-1].source=RegExp.$1;
omdata[omdata.length-1].sourcemask=RegExp.$2;
omdata[omdata.length-1].sourcetype="ip";
} else if(val.match(new RegExp("Source network: vlan(.*)")))
{
mdata[mdata.length-1].sourcevlan=RegExp.$1.trim();
mdata[mdata.length-1].sourcetype="vlan";
omdata[omdata.length-1].sourcevlan=RegExp.$1.trim();
omdata[omdata.length-1].sourcetype="vlan";
} else if  (val.match(new RegExp("Source network: ANY"))){
mdata[mdata.length-1].sourcetype="any";
omdata[omdata.length-1].sourcetype="any";
mdata[mdata.length-1].source="";
mdata[mdata.length-1].sourcemask="";
omdata[omdata.length-1].source="";
omdata[omdata.length-1].sourcemask="";
}
if (val.match(new RegExp("Destination network: (.*)/(.*)")))
{
mdata[mdata.length-1].dest=RegExp.$1;
mdata[mdata.length-1].destmask=RegExp.$2;
omdata[omdata.length-1].dest=RegExp.$1;
omdata[omdata.length-1].destmask=RegExp.$2;
mdata[mdata.length-1].desttype="ip";
omdata[omdata.length-1].desttype="ip";
} else if (val.match(new RegExp("Destination network: ANY")))
{
mdata[mdata.length-1].desttype="any";
omdata[omdata.length-1].desttype="any";
mdata[mdata.length-1].dest="";
mdata[mdata.length-1].destmask="";
omdata[omdata.length-1].dest="";
omdata[omdata.length-1].destmask="";
}
if (val.match(new RegExp("Security association lifetime seconds: (.*)")))
{
mdata[mdata.length-1].lifetimesecs=RegExp.$1;
omdata[omdata.length-1].lifetimesecs=RegExp.$1;
}
if (val.match(new RegExp("Security association lifetime kilobytes:(.*)")))
{
mdata[mdata.length-1].lifetimekb=RegExp.$1;
omdata[omdata.length-1].lifetimekb=RegExp.$1;
}
if (val.match(new RegExp("Pre-Connect (.*): (.*)")))
{
mdata[mdata.length-1].preconnect=(RegExp.$2=="Y");
omdata[omdata.length-1].preconnect=(RegExp.$2=="Y");
}
if (val.match(new RegExp("Tunnel Trusted (.*): (.*)")))
{
mdata[mdata.length-1].trusted=(RegExp.$2=="Y");
omdata[omdata.length-1].trusted=(RegExp.$2=="Y");
}
if (val.match(new RegExp("Forced NAT-T (.*): (.*)")))
{
mdata[mdata.length-1].forcednatt=(RegExp.$2=="Y");
omdata[omdata.length-1].forcednatt=(RegExp.$2=="Y");
}
if (val.match(new RegExp("Force-Tunnel-Mode (.*): (.*)")))
{
mdata[mdata.length-1].forceTunnelMode=(RegExp.$2=="Y");
omdata[omdata.length-1].forceTunnelMode=(RegExp.$2=="Y");
}
if (val.match(new RegExp("IP Compression (.*): (.*)")))
{
mdata[mdata.length-1].ipcompressionVpn=(RegExp.$2=="Y");
omdata[omdata.length-1].ipcompressionVpn=(RegExp.$2=="Y");
}
if (val.match("Factory Certificate"))
{
mdata[mdata.length-1].factoryCertAuthRowVpn=true;
omdata[omdata.length-1].factoryCertAuthRowVpn=true;
}
if (val.match(new RegExp("CA certificate: (.*)")))
{
mdata[mdata.length-1].caCert=RegExp.$1;
omdata[omdata.length-1].caCert=RegExp.$1;
mdata[mdata.length-1].key=null;
omdata[omdata.length-1].key=null;
}
if (val.match(new RegExp("Server certificate: (.*)")))
{
mdata[mdata.length-1].serverCert=RegExp.$1;
omdata[omdata.length-1].serverCert=RegExp.$1;
mdata[mdata.length-1].key=null;
omdata[omdata.length-1].key=null;
}
if (val.match(new RegExp("Transform sets=\\{ (.*), (.*), (.*), (.*) \}")))
{
mdata[mdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2, RegExp.$3, RegExp.$4);
omdata[omdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2, RegExp.$3, RegExp.$4);
} else if (val.match(new RegExp("Transform sets=\\{ (.*), (.*), (.*) \}")))
{
mdata[mdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2, RegExp.$3);
omdata[omdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2, RegExp.$3);
} else if (val.match(new RegExp("Transform sets=\\{ (.*), (.*) \}")))
{
mdata[mdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2);
omdata[omdata.length-1].transformset=new Array(RegExp.$1, RegExp.$2);
} else if (val.match(new RegExp("Transform sets=\\{ (.*) \}")))
{
mdata[mdata.length-1].transformset=new Array(RegExp.$1);
omdata[omdata.length-1].transformset=new Array(RegExp.$1);
}
}
}
var xDoc =WebUtil.execXml (WebUtil.execCommandContextXml +
"?show crypto-local isakmp dpd");
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
if (WebUtil.isError (dataNode))
{
alert ("Error getting DPD parameters:" +
WebUtil.isError (dataNode));
WebUtil.stopWait();
return;
}
re = /\s+\d+/g;
var val=dataNode.childNodes[0].firstChild.nodeValue;
var dpdval = val.match(re);
var dpdcount;
this.olddpd=new Array();
this.dpdchanged = true;
if(dpdval != null){
for (dpdcount=0;dpdcount<dpdval.length;dpdcount++)
{
this.olddpd[dpdcount]=parseInt(dpdval[dpdcount]);
}
}else{
this.dpdchanged = false;
var dpdval = new Array();
for (dpdcount=0;dpdcount<3;dpdcount++)
{
this.olddpd[dpdcount]="";
}
}
return;
}
this.findCryptoLocalData = function(name, number)
{
for (var i=0; i<this.cryptObject.ipsecmaps.length; i++) {
if (this.cryptObject.ipsecmaps[i]==null)
continue;
if (name==this.cryptObject.ipsecmaps[i].name &&
number==this.cryptObject.ipsecmaps[i].number) {
return i;
}
}
return -1;
}
this.getObjectCommands = function(isDisplay, ndata, odata)
{
var name=null;
var dsblIPsecMap="";
var number=null;
var sourcetype=null;
var source=null;
var sourcemask=null;
var sourcevlan=null;
var dest=null;
var desttype="ip";
var destmask=null;
var peer=null;
var vlan=null;
var version=null;
var ikev_policies=null;
var peer_cert_dn=null;
var pfs=null;
var acl=null;
var lifetimesecs=null;
var lifetimekb=null;
var preconnect=null;
var forcednatt=null;
var forceTunnelMode=null;
var ipcompressionVpn=null;
var factoryCertAuthRowVpn = null;
var trusted=null;
var transformset=null;
var key=null;
var kcmd=new Array();
var isNew=(odata==null);
var cmd="crypto-local ipsec-map \""+ ndata.name + "\" " + ndata.number+" ";
var cmdmode=cmd+"$"+cmd;
var aCmd=new Array(cmd);
var cmds=new Array();
if(isNew || odata.dsblIPsecMap !=ndata.dsblIPsecMap)
{ if(ndata.dsblIPsecMap=="checked")
{ cmds[cmds.length]=cmdmode + " disable";
}
else
{ cmds[cmds.length]=cmdmode + " no disable";
}
}
if ((isNew || odata.source != ndata.source ||
odata.sourcemask != ndata.sourcemask) && ndata.sourcetype=="ip") {
cmds[cmds.length]=cmdmode + " src-net " + ndata.source + " " + ndata.sourcemask;
} else if ((isNew || odata.sourcevlan != ndata.sourcevlan) && ndata.sourcetype=="vlan"){
cmds[cmds.length]=cmdmode + " src-net vlan " + ndata.sourcevlan;
} else if(ndata.sourcetype == "any" &&(isNew || ndata.sourcetype!==odata.sourcetype)){
cmds[cmds.length]=cmdmode + " src-net any";
}
if (isNew || odata.dest != ndata.dest ||
odata.destmask != ndata.destmask || odata.desttype !=ndata.desttype) {
if(ndata.desttype=="ip"){
cmds[cmds.length]=cmdmode + " dst-net " + ndata.dest + " " + ndata.destmask;
} else if(ndata.desttype =="any"){
cmds[cmds.length]=cmdmode + " dst-net any";
}
}
if (isNew || odata.peer != ndata.peer) {
if(!isNew && ((ndata.peer.length > 0 && ndata.peer == "0.0.0.0") ||
ndata.peer.length == 0)) {
cmds[cmds.length]=cmdmode + " peer-ip 0.0.0.0";
}
}
if (isNew || odata.vlan != ndata.vlan) {
cmds[cmds.length]=cmdmode + " vlan " + ndata.vlan;
}
if (isNew || odata.version != ndata.version) {
if(odata && odata.ipcompressionVpn && (ndata.version!=="v2"))
cmds[cmds.length]=cmdmode + " ip-compression disable";
if(odata && odata.factoryCertAuthRowVpn && (ndata.version!=="v2"))
cmds[cmds.length]=cmdmode + " factory-cert-auth disable";
if (ndata.version!=0)
cmds[cmds.length]=cmdmode + " version " + ndata.version;
}
if(ndata.version=='v2') {
if (isNew || odata.ikev_policies != ndata.ikev_policies) {
if (ndata.ikev_policies=="") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set ikev2-policy";
}
else
cmds[cmds.length]=cmdmode + " set ikev2-policy " + ndata.ikev_policies;
}
if (isNew ||odata.ipcompressionVpn != ndata.ipcompressionVpn) {
buf="disable";
if (ndata.ipcompressionVpn)
buf="enable";
cmds[cmds.length]=cmdmode + " ip-compression " + buf;
}
if (isNew ||odata.factoryCertAuthRowVpn != ndata.factoryCertAuthRowVpn) {
buf="disable";
if (ndata.factoryCertAuthRowVpn)
buf="enable";
cmds[cmds.length]=cmdmode + " factory-cert-auth " + buf;
}
}
if(ndata.version=='v1'){
if (isNew || odata.ikev_policies != ndata.ikev_policies) {
if (ndata.ikev_policies=="") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set ikev1-policy";
}
else
cmds[cmds.length]=cmdmode + " set ikev1-policy " + ndata.ikev_policies;
}
}
if (isNew || odata.pfs != ndata.pfs) {
if (ndata.pfs=="") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set pfs";
}
else
cmds[cmds.length]=cmdmode + " set pfs " + ndata.pfs;
}
if (isNew || odata.acl != ndata.acl) {
if (ndata.acl == "") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no ip access-group";
}
else
cmds[cmds.length]=cmdmode + " ip access-group \"" + ndata.acl + "\" in";
}
if(odata && odata.lifetimesecs)var oldlifetimesecs = (odata.lifetimesecs == undefined)?"":odata.lifetimesecs;
if (isNew || oldlifetimesecs != ndata.lifetimesecs) {
if (ndata.lifetimesecs=="") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set security-association lifetime seconds";
}
else if(ndata.lifetimesecs != undefined)
cmds[cmds.length]=cmdmode + " set security-association lifetime seconds " + ndata.lifetimesecs;
}
if(odata && odata.lifetimekb)var oldLifetimekb = (odata.lifetimekb.replace(/\s/g, "") == "N/A")?null:odata.lifetimekb.replace(/\s/g, "");
var newlifetimekb = (ndata.lifetimekb.replace(/\s/g, "") == "N/A" || ndata.lifetimekb =="")?null:ndata.lifetimekb.replace(/\s/g, "");
if (isNew || oldLifetimekb != newlifetimekb) {
if (newlifetimekb == null) {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set security-association lifetime kilobytes";
}
else if(newlifetimekb != null)
cmds[cmds.length]=cmdmode + " set security-association lifetime kilobytes " + newlifetimekb;
}
if (isNew || odata.peer_cert_dn != ndata.peer_cert_dn) {
if (ndata.peer_cert_dn=="") {
if (!isNew)
cmds[cmds.length]=cmdmode + " no peer-cert-dn";
}
else
cmds[cmds.length]=cmdmode + " peer-cert-dn " + '"' + ndata.peer_cert_dn + '"';
}
if (isNew || odata.transformset.toString() != ndata.transformset.toString()) {
if (ndata.transformset.length==0) {
if (!isNew)
cmds[cmds.length]=cmdmode + " no set transform-set";
}
else {
buf=" set transform-set";
for (var i=0; i<ndata.transformset.length; i++)
{
buf+= " \"" + ndata.transformset[i] + "\"";
}
cmds[cmds.length]=cmdmode + buf;
}
}
if (isNew || odata.preconnect != ndata.preconnect) {
buf="disable";
if (ndata.preconnect)
buf="enable";
cmds[cmds.length]=cmdmode + " pre-connect " + buf;
}
if (isNew || odata.trusted != ndata.trusted) {
buf = "disable";
if (ndata.trusted)
buf = "enable";
cmds[cmds.length]=cmdmode + " trusted " + buf;
}
if (isNew || odata.peer_fqdn != ndata.peer_fqdn) {
if(!isNew && odata.peer_fqdn != ndata.peer_fqdn) {
cmds[cmds.length]=cmdmode + " no peer-fqdn";
}
if(!isNew && ndata.peer_fqdn && odata.local_fqdn && odata.local_fqdn.length > 0) {
cmds[cmds.length]=  cmdmode + "no local-fqdn";
}
if(ndata.peer_fqdn != "any") {
if(ndata.peer_fqdn && ndata.peer_fqdn.length > 0)
cmds[cmds.length]=cmdmode + " peer-fqdn fqdn-id " + ndata.peer_fqdn;
} else {
cmds[cmds.length]=cmdmode + " peer-fqdn any-fqdn";
}
}
if (isNew || odata.local_fqdn != ndata.local_fqdn) {
if(!isNew && (ndata.local_fqdn != odata.local_fqdn)) {
cmds[cmds.length]=  cmdmode + "no local-fqdn";
}
if(!isNew && ndata.local_fqdn && odata.peer_fqdn && odata.peer_fqdn.length > 0) {
cmds[cmds.length]=  cmdmode + "no peer-fqdn";
}
if(ndata.local_fqdn && ndata.local_fqdn.length > 0)
cmds[cmds.length] = cmdmode + "local-fqdn "+ ndata.local_fqdn;
}
if (isNew || odata.peer != ndata.peer) {
if(ndata.peer.length > 0 && ndata.peer != "0.0.0.0") {
cmds[cmds.length]=cmdmode + " peer-ip " + ndata.peer;
}
}
if (isNew || odata.forcednatt != ndata.forcednatt) {
buf="disable";
if (ndata.forcednatt)
buf="enable";
cmds[cmds.length]=cmdmode + " force-natt " + buf;
}
if (isNew || odata.forceTunnelMode != ndata.forceTunnelMode) {
buf="disable";
if (ndata.forceTunnelMode)
buf="enable";
cmds[cmds.length]=cmdmode + " force-tunnel-mode " + buf;
}
if(isNew || odata.caCert != ndata.caCert) {
var tcmd = "set ca-certificate ";
if(ndata.caCert)
buf=tcmd + ndata.caCert;
else
buf= "no "+tcmd;
cmds[cmds.length] = cmdmode + buf;
}
if(isNew || odata.serverCert != ndata.serverCert) {
var tcmd ="set server-certificate ";
if(ndata.serverCert)
buf = tcmd +ndata.serverCert;
else
buf = "no "+tcmd;
cmds[cmds.length] = cmdmode + buf;
}
if (isNew || ndata.dFlag || odata.peer != ndata.peer || odata.key != ndata.key) {
re = /[\s\S]/g;
if(!isNew && ((odata.peer != ndata.peer) || (odata.key != ndata.key)))
{
if (odata.peer.length>0 || !ndata.key) {
if(odata.key) {
var okey = odata.key;
var OrepreType = "";
OrepreType = odata.representation.toLowerCase() == 'hex-based' ? "key-hex" : "key";
cmd="no crypto-local isakmp " + OrepreType+" ";
cmd2=" address " + odata.peer +" netmask 255.255.255.255";
if (isDisplay) {
okey = odata.key.replace(re, "\*");
kcmd[kcmd.length]=cmd + okey + cmd2;
} else {
var passwd = WebUtil.fixpasswdCMD(okey)
if(odata.representation.toLowerCase() == 'hex-based'){
passwd = 'abcdef';
}
kcmd[kcmd.length]=cmd + passwd + cmd2 ;
}
}
}
}
var isFqdnCfg = false, fqdnVal = "";
if(ndata.peer_fqdn && ndata.peer_fqdn.length > 0) {
isFqdnCfg = true;
fqdnVal = ndata.peer_fqdn;
}
if(ndata.key) {
var nkey = ndata.key;
var repreType = ndata.representation;
var repreType = "";
var passwd = WebUtil.fixpasswdCMD(ndata.key);
if(ndata.representation.toLowerCase() == 'hex-based'){
repreType = "key-hex";
}else{
repreType = "key";
}
cmd = "crypto-local isakmp " + repreType + " \"";
cmd2 = " address " + ndata.peer + " netmask 255.255.255.255";
if (isDisplay) {
nkey = ndata.key.replace(re, "\*");
if(isFqdnCfg) {
kcmd[kcmd.length] = cmd + nkey + "\" fqdn" + (fqdnVal.match("any") ? "-any" : " " + fqdnVal);
} else {
kcmd[kcmd.length] = cmd + nkey + "\""+ cmd2;
}
} else {
if(isFqdnCfg) {
kcmd[kcmd.length] = cmd + nkey + "\" fqdn" + (fqdnVal.match("any") ? "-any" : " " + fqdnVal);
} else {
kcmd[kcmd.length] = cmd + passwd + "\"" + cmd2;
}
}
}
}
if (cmds.length>0)
cmds=aCmd.concat(cmds,kcmd);
else {
if (kcmd.length>0)
cmds=kcmd;
}
return cmds;
}
this.getDeleteCommands = function(ndata, isDisplay)
{
var cmds = [],
repreType = "key",
passwd;
cmds[cmds.length] = "no crypto-local ipsec-map \"" + ndata.name + "\" " + ndata.number;
if (ndata.peer.length > 0 && ndata.key) {
passwd = WebUtil.fixpasswdCMD(ndata.key);
if(ndata.representation && ndata.representation.toLowerCase() == 'hex-based') {
passwd = 'abcdef';
repreType = "key-hex";
}
cmd = "no crypto-local isakmp " + repreType + " ";
cmd2 = " address " + ndata.peer + " netmask 255.255.255.255";
if (isDisplay) {
cmds[cmds.length] = cmd + "****" + cmd2;
} else {
cmds[cmds.length] = cmd + passwd + cmd2;
}
}
return cmds;
}
this.getCommands = function(isDisplay)
{
odata=this.ocryptObject.ipsecmaps;
ndata=this.cryptObject.ipsecmaps;
var cmds=new Array();
for (var j=0; j<odata.length; j++)
{
var found=false;
for (var i=0; i<ndata.length; i++)
{
if (ndata[i]==null) continue;
if (ndata[i].name==odata[j].name &&
ndata[i].number==odata[j].number) {
found=true;
break;
}
}
if (!found) {
var ncmds=this.getDeleteCommands(odata[j], isDisplay);
cmds=cmds.concat(ncmds);
}
}
for (var i=0; i<ndata.length; i++)
{
if (ndata[i]==null) continue;
var found=false;
for (var j=0; j<odata.length; j++)
{
if (ndata[i].name==odata[j].name &&
ndata[i].number==odata[j].number) {
var ncmds=this.getObjectCommands(isDisplay, ndata[i], odata[j]);
if (ncmds != null)
cmds=cmds.concat(ncmds);
found=true;
break;
}
}
if (!found) {
var ncmds=this.getObjectCommands(isDisplay, ndata[i]);
if (ncmds != null)
cmds=cmds.concat(ncmds);
}
}
var dpd =document.getElementsByName("dpd");
var dpdcmd="crypto-local isakmp dpd";
var reexp =/^\d+$/;
var chk=false;
if(document.getElementById('enabledpd').checked != true){
if (this.dpdchanged == true)
cmds[cmds.length] = " no " +dpdcmd;
}else {
if(JsspCore.trim(dpd[0].value) != this.olddpd[0] ||JsspCore.trim(dpd[1].value) != this.olddpd[1] ||JsspCore.trim(dpd[2].value) != this.olddpd[2]){
if (dpd[0].value != "" || dpd[1].value != "" || dpd[2].value != "" ){
if (!reexp.test(JsspCore.trim(dpd[0].value))){
alert("Please Enter a valid Idle timeout");
dpd[0].select();
return;
}else if (!(10 <= (parseInt(dpd[0].value)) && (parseInt(dpd[0].value))<3601)){
alert("Idle timeout should be equal to 10 or less than 3601");
dpd[0].select();
return;
}else
dpdcmd +=" idle-timeout \""+parseInt(dpd[0].value) +"\"";
if (!reexp.test(JsspCore.trim(dpd[1].value))){
alert("Please Enter a valid Retry timeout" );
dpd[1].select();
return;
}else if (!(2 <= (parseInt(dpd[1].value)) && (parseInt(dpd[1].value))<61)){
alert("Retry Timeout should be equal to 2 or less than 61");
dpd[1].select();
return;
}else
dpdcmd +=" retry-timeout \""+parseInt(dpd[1].value)+ "\"" ;
if (!reexp.test(JsspCore.trim(dpd[2].value))){
alert("Please Enter a valid Retry Attempts" );
dpd[2].select();
return;
}else if (!(3 <= (parseInt(dpd[2].value)) && (parseInt(dpd[2].value))<11)){
alert("Retry Attempts should be equal to 3 or less than 11");
dpd[2].select();
return;
}else
dpdcmd +=" retry-attempts \""+ parseInt(dpd[2].value) +"\"" ;
cmds[cmds.length] =dpdcmd;
}else{
alert("Please enter all DPD Parameters")
if (dpd[0].value=="")
dpd[0].select();
else if (dpd[1].value=="")
dpd[1].select();
else
dpd[2].select();
}
}
}
if (cmds.length>0)
return cmds;
else
return null;
}
this.ToggleCommands = function(srcElt)
{
elt=document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
}
else {
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
var commands = this.getCommands(true);
var cmdtext=document.getElementById('commands');
var text = '';
if(commands!=null) {
text=WebUtil.displayCommands(commands);
} else {
text=WebUtil.noChangeMsg;
}
cmdtext.innerHTML =text;
}
}
this.onCryptoApply = function()
{
var commands=this.getCommands(false);
if(commands==null) return;
if(commands.length==0) {
var vm=WebUtil.show('result',true);
vm.innerHTML=WebUtil.noChangeMsg;
return;
}
var results='';
var peerip="";
for(i=0;i<commands.length;i++) {
if (commands[i].match(new RegExp("address (.*) netmask ")))
{
if (peerip==RegExp.$1)
{
peerip="";
continue;
}
}
var xDoc =
WebUtil.execXml (WebUtil.execCommandContextXml + "?" + commands[i]);
var dataNode = null;
if (xDoc != null)
dataNode = WebUtil.getResult (xDoc);
var errstr = WebUtil.isError(dataNode);
if (errstr)
{if(errstr.match("Warning: ")) {
results += "<font color='red'>"+errstr+"</font><br />";
}else {
results+="<font color='red'>Error executing Command "+commands[i]+":"+errstr+"</font><br>";
}
if (commands[i].match(new RegExp("(.*) peer-ip (.*)")))
{
peerip=RegExp.$2;
}
}
}
if(results.length==0) {
results="<font color='blue'>Configuration Changes Successful</font>";
}
this.displayPage(results, true);
}
}
SiteToSite = new SiteToSite ();
