function Ikev2Config() {
this.factcert = [];
this.newfactcert = [];
this.custcertvalues= [];
this.localcertCfg = {};
this.PEERCERTMAC = "MAC address of the Peer&#39;s Certificate";
this.getfactcert = function (env) {
this.factcert = [];
this.newfactcert = [];
var cmd = "";
if (env == "Member" || env == "Root" || env =="None") {
cmd = "show cluster-config";
} else {
cmd = "show local-cert-mac";
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + cmd);
var dataNode = (xDoc != null) ? WebUtil.getResult(xDoc) : null;
if (WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
tbl = WebUtil.parseCliTable(xDoc);
var ti=0;
if (env == "Member" || env == "Root" || env == "None") {
ti=2;
}
var row = [];
for (var j=0; j<tbl[ti].th.length; j++){
row[j] = tbl[ti].th[j];
}
this.factcert[this.factcert.length] = row;
this.newfactcert[this.newfactcert.length] = row;
for (var i = 0 ; i < tbl[ti].rows.length; i ++){
var row = [];
for(var j =0 ; j <tbl[ti].rows[i].length; j++){
row[tbl[ti].th[j]] = tbl[ti].rows[i][j];
}
this.factcert[this.factcert.length]= row;
this.newfactcert[this.newfactcert.length]= row;
}
}
this.onDeleteCert= function(index, env){
var msg="Are you sure you want to delete the entry?";
if(env=="Member")
msg="After you delete the entry, the cluster role will change to None. Do you want to continue?";
if (confirm(msg)) {
this.newfactcert[index] = null;
var vm = document.getElementById("Cert");
this.showFactCert(env, vm);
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
command += "local-custom-cert local-mac "+mac+" ca-cert "+this.custcertvalues[count]['ca-cert'] +" server-cert " + this.custcertvalues[count]['server-cert'] + " suite-b " +this.custcertvalues[count]['suite-b'];
break;
}
}
}else
command += "local-factory-cert local-mac "+mac;
cmd[cmd.length] = command;
}
}
} else if (i >= this.factcert.length) {
if (this.newfactcert[i] != null) {
var mac = this.newfactcert[i]["MAC address of the Local Certificate"];
if (this.newfactcert[i]["Cert-Type"] == "Custom"){
for (var count =0 ; count < this.custcertvalues.length; count++){
if(this.custcertvalues[count]["mac"] == mac){
command += "local-custom-cert local-mac "+mac+" ca-cert "+this.custcertvalues[count]['ca-cert'] +" server-cert " + this.custcertvalues[count]['server-cert'] + " suite-b " +this.custcertvalues[count]['suite-b'];
break;
}
}
}else
command += "local-factory-cert local-mac "+mac;
if(command != "")
cmd[cmd.length] = command;
}
}
}
return cmd;
}
this.buildMacList = function (role, macs) {
var mackey = (role=="Member")?"root-mac-1":"member-mac";
var mackey2 = "root-mac-2";
maclist = macs.split(" ");
maclist[0]= WebUtil.trimString(maclist[0]);
maclist[1]= WebUtil.trimString(maclist[1]);
if (maclist[1].length > 1) {
return (mackey + " " + maclist[0] + " " + mackey2 + " " + maclist[1]);
} else {
return (mackey + " " +  "'"+maclist[0]+"'");
}
}
this.clusterCertcommands = function (role, ip) {
var command = ""
var cmd = [];
if(role== "Member")
ip=document.getElementById("memCertRootIp").value;
var cmdprefix = (role=="Member")?"cluster-root-ip "+ip+" ":"";
var ccertcmd = (role=="Member")?"ipsec-custom-cert":"cluster-member-custom-cert";
var fcertcmd = (role=="Member")?"ipsec-factory-cert":"cluster-member-factory-cert";
for (var i = 1; i < this.newfactcert.length; i++) {
command = "";
if (i < this.factcert.length) {
if (this.newfactcert[i] == null) {
if (this.factcert[i]["Cert-Type"] == "Custom")
command = "no "+cmdprefix+ccertcmd+" "+this.buildMacList(role, this.factcert[i][this.PEERCERTMAC]);
else
command = "no "+cmdprefix+fcertcmd+" "+this.buildMacList(role, this.factcert[i][this.PEERCERTMAC]);
if (role == "Member") {
cmd[0] = command;
} else {
cmd[cmd.length] = command;
}
} else {
for(key in this.newfactcert[i]){
var change = false;
if (this.newfactcert[i][this.PEERCERTMAC] != this.factcert[i][this.PEERCERTMAC]){
change = true;
break;
}
}
if (change) {
command = "";
var mac = this.newfactcert[i][this.PEERCERTMAC];
if (this.newfactcert[i]["Cert-Type"] == "Custom"){
for (var count =0 ; count < this.custcertvalues.length; count++){
if(this.custcertvalues[count]["mac"] == mac){
var suiteB = "";
if (this.custcertvalues[count]['suite-b'] != "none")
suiteB = " suite-b " + this.custcertvalues[count]['suite-b'];
command += cmdprefix+ccertcmd+" "+this.buildMacList(role, mac)+" ca-cert "+this.custcertvalues[count]['ca-cert'] +" server-cert " + this.custcertvalues[count]['server-cert'] + suiteB;
break;
}
}
}else
command += cmdprefix+fcertcmd+" "+this.buildMacList(role, mac);
if (role == "Member") {
cmd[0] = command;
} else {
cmd[cmd.length] = command;
}
}
}
} else if (i >= this.factcert.length) {
if (this.newfactcert[i] != null) {
var mac = this.newfactcert[i][this.PEERCERTMAC];
if (this.newfactcert[i]["Cert-Type"] == "Custom"){
for (var count =0 ; count < this.custcertvalues.length; count++){
if(this.custcertvalues[count]["mac"] == mac){
var suiteB = "";
if (this.custcertvalues[count]['suite-b'] != "none")
suiteB = " suite-b " + this.custcertvalues[count]['suite-b'];
command += cmdprefix+ccertcmd+" "+this.buildMacList(role, mac)+" ca-cert "+this.custcertvalues[count]['ca-cert'] +" server-cert " + this.custcertvalues[count]['server-cert'] + suiteB;
break;
}
}
}else
command += cmdprefix+fcertcmd+" "+this.buildMacList(role, mac);
if(command != "")
if (role == "Member") {
cmd[0] = command;
} else {
cmd[cmd.length] = command;
}
}
}
}
return cmd;
}
this.showcertparams = function(val){
var certype = document.getElementsByName('certype');
var custelements = ['server-cert','ca-cert','suite-b'];
if (val!=null) {
custelements = ['lserver-cert','lca-cert','lsuite-b'];
certype = document.getElementsByName('lcertype');
}
for (var i=0 ;i <custelements.length ; i++){
if(certype[0].value == 'Factory'){
document.getElementById(custelements[i]+"-row").style.display = 'none';
}else{
document.getElementById(custelements[i]+"-row").style.display = '';
}
}
}
this.onCancelNewCert = function (env) {
var vm = document.getElementById("addNewCert");
var str = "<input type='button' class='button' value=' New ' onClick='Ikev2Config.onAddNewCert(\""+env+"\")' />";
vm.innerHTML = str;
}
this.onAddCert = function(env){
var maccertobj=document.getElementById("maccert");
var maccert ="";
if(maccertobj){
maccert=WebUtil.trimString(maccertobj.value);
if(maccert.length ==0){
alert("Please enter MAC address");
maccertobj.focus();
return;
}
}
var certype = document.getElementById("certype");
var certypeValue = "";
if(certype){
certypeValue = certype.options[certype.selectedIndex].value;
}
if (env == "Member") {
var memClusterRootIp=document.getElementById("memClusterRootIp").value;
if (JsspCore.trim(WebUtil.validateIP(memClusterRootIp)) != null) {
alert("Invalid IP Address.");
document.getElementById("memClusterRootIp").select();
return;
}
document.getElementById("memCertRootIp").value = memClusterRootIp;
var maccert2=WebUtil.trimString(document.getElementById("maccert2").value);
if(certypeValue == "Custom") {
if(!WebUtil.validateMacAddress(maccert)){
alert("Please enter valid MAC address of Cluster Root.");
document.getElementById("maccert").focus();
return;
}
} else {
if(!WebUtil.validateMacAddress(maccert) && maccert.length > 0){
alert("Please enter valid MAC address of Cluster Root.");
document.getElementById("maccert").focus();
return;
}
}
if(maccert2.length > 0) {
if(!WebUtil.validateMacAddress(maccert)){
alert("Please enter valid MAC address of Cluster Root.");
document.getElementById("maccert").focus();
return;
}
if(!WebUtil.validateMacAddress(maccert2)){
alert("Please enter valid MAC address of Redundant Cluster Root.");
document.getElementById("maccert2").focus();
return;
}
}
} else {
if(certypeValue == "Custom") {
if(!WebUtil.validateMacAddress(maccert)){
alert("Please enter valid MAC address of Cluster Member.");
document.getElementById("maccert").focus();
return;
}
}else {
if(!WebUtil.validateMacAddress(maccert) && maccert.length > 0){
alert("Please enter valid MAC address of Cluster Member.");
document.getElementById("maccert").focus();
return;
}
}
}
var certype = document.getElementsByName('certype');
var custelements = ['server-cert','ca-cert','suite-b'];
var mac = document.getElementsByName('maccert')[0];
var mac2 = document.getElementsByName('maccert2')[0];
var newcert = [];
var custvalue= [];
newcert["Switch IP of the Local"]= "";
newcert["Server cert"]= "";
newcert[this.PEERCERTMAC]=mac.value;
if (mac2) {
newcert[this.PEERCERTMAC] += " "+mac2.value;
}
if(certype[0].value == 'Factory'){
newcert["Cert-Type"]="Factory";
newcert["CA cert"]="Factory-CA-Cert";
}else{
newcert["Cert-Type"]="Custom";
custvalue['mac']= mac.value;
if (mac2) {
custvalue['mac']+= " " + mac2.value;
}
for (var i=0 ;i <custelements.length ; i++){
custvalue[custelements[i]]=  document.getElementsByName(custelements[i])[0].value
}
newcert["CA cert"]=custvalue['ca-cert'];
newcert["Server cert"]=custvalue['server-cert'];
this.custcertvalues[this.custcertvalues.length] = custvalue;
}
this.newfactcert[this.newfactcert.length] = newcert;
var vm = document.getElementById("Cert");
this.showFactCert(env, vm);
}
this.onAddNewCert = function(env){
var str = "";
var vm = document.getElementById('addNewCert');
str = "<table class='datatable datatableplain'><tbody>";
str += "<tr><td class='labelcell' width='30%'>Certificate Type</td>";
str += "<td><select id='certype' name='certype' onchange='Ikev2Config.showcertparams()'>"
str += "<option value='Custom'>Custom</option>";
str += "<option value='Factory' selected>Factory</option>";
str += "</select>";
str += "</td>";
str +="</tr>";
if (env == "Root") {
str += "<tr><td class='labelcell'>MAC address of Cluster Member</td>";
} else {
str += "<tr><td class='labelcell'>Cluster Root Ip</td>";
str += "<td><input type='text' id='memClusterRootIp' value=''/>";
str += "</td></tr>";
str += "<tr><td class='labelcell'>MAC address of Cluster Root</td>";
}
str += "<td><input type='text' name='maccert' id='maccert' value=''/>";
str += " </td></tr>";
if (env == "Member") {
str += "<tr><td class='labelcell'>MAC address of Redundant Cluster Root</td>";
str += "<td><input type='text' name='maccert2' id='maccert2' value=''/>";
str += " </td></tr>";
}
str += "<tr id='ca-cert-row'><td class='labelcell' id='ca-cert-cell'>CA Certificate Name (Trusted Certificate Store)</td>";
str += "<td><input type='text' name='ca-cert' value= '' ";
str += " /></td></tr>";
str += "<tr id='server-cert-row'><td class='labelcell' id='server-cert-cell'>Server Certificate</td>";
str += "<td><input type='text' name='server-cert' value=''";
str += " /></td></tr>";
str += "<tr id='suite-b-row'><td class='labelcell' id='suite-b-cell'>Suite B Algorithm</td>";
str += "<td><select name='suite-b' ";
str += "<option value=''>-None-</option>";
str += "<option value='gcm128'>GCM 128</option>";
str += "<option value='gcm256'>GCM 256</option>";
str += "<option value='none'>none</option>";
str += "</td>";
str += "<tr><td>&nbsp;</td>";
str += "<td><input type='button' class='button' value=' ";
str += "Add";
str += " ' onClick='Ikev2Config.onAddCert(\""+env+"\")'";
str += "' />&nbsp;";
str += "<input type='button' class='button' value=' Cancel ' onClick='Ikev2Config.onCancelNewCert(\""+env+"\")'/></td></tr>";
str += "</tbody></table>";
vm.innerHTML = str;
this.showcertparams();
}
this.showFactCert = function(env, vm){
var count = 0;
var str = "";
if (vm==null) {
this.getfactcert(env);
str += "<div id='Cert' class='genericcontainer'>";
}
str += "<div class='containerheader' align='left'>";
if (env == "Member" || env == "Root" || env == "None") {
str += "<h3>Cluster IPSEC " + WebUtil.switchKeywords + " (Certificates)</h3>";
} else {
str += "<h3>Local " + WebUtil.switchKeyword + " Certificates</h3>";
}
str += "</div>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<tr>";
var collen=this.newfactcert[0].length+1;
for(var i=0; i<this.newfactcert[0].length; i++){
str += "<th >"+this.newfactcert[0][i]+"</th>";
}
str += "<th>Action</th></tr>";
var entries = 0;
if(this.newfactcert.length > 1){
for (var i = 1 ; i < this.newfactcert.length; i ++){
if(this.newfactcert[i] == null)
continue;
entries ++;
str +="<tr valign='top'>";
for(var j=0; j<this.newfactcert[0].length; j++){
str += "<td >"+this.newfactcert[i][this.newfactcert[0][j]]+"</td>";
}
str += "<td><input type='button' class='button' value=' Delete ' onClick='Ikev2Config.onDeleteCert("+i+",\"" + env + "\")' /></td>";
str +="</tr>";
}
} else {
str += "<tr><td colspan='"+collen+"'>None found</td></tr>";
}
if (env != "Member" || entries==0 ) {
str += "<tr class='datatableplaintr'><td colspan='"+collen+"'><div id='addNewCert'>";
str += "<input type='button' class='button' value=' New ' onClick='Ikev2Config.onAddNewCert(\""+env+"\")' />";
str += "</td></tr>";
}
str += "</tbody></table></div>";
if (vm==null) {
str += "</div>";
return str;
} else {
vm.innerHTML = str;
}
}
this.getlocalcert = function () {
return Ikev2Config.localcertCfg;
}
this.hideLocalFactCert = function(tohide) {
var rows = [ "lcert1", "lcert2", "lca-cert-row", "lserver-cert-row", "lsuite-b-row" ];
for (var i=0; i<rows.length; i++) {
vm = document.getElementsByName(rows[i]);
if (vm && vm.length>0) {
vm[0].style.display=(tohide)?"none":"";
}
}
}
this.showLocalFactCert = function(remove){
lcfg=this.getlocalcert();
var str = "";
str += "<tr name='lcert1' align='left' " + remove + "><td class='labelcell'>Certificate Type</td>";
str += "<td><select name='lcertype' onchange='Ikev2Config.showcertparams(1)'";
if (lcfg["Certificate Type"].match("Custom")) {
str += "<option value='Custom' SELECTED>Custom</option>";
str += "<option value='Factory' >Factory</option>";
} else {
str += "<option value='Custom'>Custom</option>";
str += "<option value='Factory' SELECTED>Factory</option>";
}
str += "</td>";
str +="</tr>";
str += "<tr name='lcert2' align='left' " + remove + "><td class='labelcell'>Active Master MAC address</td>";
str += "<td><input type='text' name='lmaccert1' value='"+lcfg["Master MAC"][0]+"'/>";
str += " </td></tr>";
str += "<tr name='lcert2' align='left' " + remove + "><td class='labelcell'>Standby Master MAC address</td>";
str += "<td><input type='text' name='lmaccert2' value='"+lcfg["Master MAC"][1]+"'/>";
str += " </td></tr>";
str += "<tr name='lca-cert-row'><td class='labelcell'>CA Certificate Name</td>";
str += "<td><input type='text' name='lca-cert' value= '"+lcfg["CA Certificate"]+"' ";
str += " /></td></tr>";
str += "<tr name='lserver-cert-row'><td class='labelcell'>Server Certificate</td>";
str += "<td><input type='text' name='lserver-cert' value='"+lcfg["Server Certificate"]+"'";
str += " /></td></tr>";
str += "<tr name='lsuite-b-row'><td class='labelcell' >Suite B Algorithm</td>";
str += "<td><select name='lsuite-b'> ";
str += "<option value='none'>-NONE-</option>";
str += "<option value='gcm128'";
if (lcfg["Suite-B"].match("128")) {
str += " SELECTED ";
}
str += ">GCM 128</option>";
str += "<option value='gcm256'";
if (lcfg["Suite-B"].match("256")) {
str += " SELECTED ";
}
str += ">GCM 256</option>";
str += "</select>";
str += "</td></tr>";
return str;
}
this.localCertCommands = function (masterip) {
var vm = document.getElementsByName("lcertype")[0];
var vm1 = document.getElementsByName("lmaccert1")[0];
var vm2 = document.getElementsByName("lmaccert2")[0];
var vm3 = document.getElementsByName("lca-cert")[0];
var vm4 = document.getElementsByName("lserver-cert")[0];
var vm5 = document.getElementsByName("lsuite-b")[0];
lcfg=this.getlocalcert();
var cflag=false;
if (!lcfg["Certificate Type"].match(vm.value)) {
cflag=true;
}
if (!lcfg["Master MAC"][0].match(vm1.value) || !lcfg["Master MAC"][1].match(vm2.value)) {
cflag=true;
}
if (!lcfg["CA Certificate"].match(vm3.value)) {
cflag=true;
}
if (!lcfg["Server Certificate"].match(vm4.value)) {
cflag=true;
}
if (!lcfg["Suite-B"].match("128") && vm5.value=="gcm128") {
cflag=true;
}
if (!lcfg["Suite-B"].match("256") && vm5.value=="gcm256") {
cflag=true;
}
var str = "";
str += "masterip "+masterip;
if (vm1.value.length==0 || !WebUtil.validateMacAddress(vm1.value)) {
alert("Invalid Active Master MAC Address");
return "";
}
str += " cluster-member-custom-cert member-mac " + vm1.value;
if (vm2.value.length > 0 && !WebUtil.validateMacAddress(vm2.value)) {
alert("Invalid Active Standby MAC Address");
return "";
}
str += " member-mac " + vm1.value;
if (vm3.value.length==0) {
alert("Invalid CA Certificate value");
return "";
}
str += " ca-cert " + vm3.value;
if (vm4.value.length==0) {
alert("Invalid Server Certificate value");
return "";
}
str += " server-cert " + vm4.value;
if (vm5.selectedIndex > 0) {
str += " suite-b " + vm5.value;
}
if (cflag)
return str;
else
return "";
}
}
Ikev2Config = new Ikev2Config();
