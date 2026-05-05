function remote_node_validation() {
var numExp = new RegExp("[^0-9]");
var vlanRegExp = /^([0-9]+(-[0-9]+)?)(,([0-9]+(-[0-9]+)?))*$/;
var engIdRegExp = new RegExp("^([0-9A-Fa-f])+$");
var allZeroesRegExp = new RegExp("^([0])+$");
var allOnesRegExp = new RegExp("^([fF])+$");
this.validateOspf = function (redistrubutedVlan) {
var errorMsg = '';
if (!vlanRegExp.test(redistrubutedVlan.value.trim()) || redistrubutedVlan.value.trim() < 1 || redistrubutedVlan.value.trim() > 4094) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.(Ex:2 or 4-10 or 5,6,7 or 1,3-10)";
redistrubutedVlan.focus();
redistrubutedVlan.select();
} else {
var modifiedVlanSplit = redistrubutedVlan.value.trim().split(',');
var allVlanArr = [];
if (modifiedVlanSplit) {
for (var p = 0; p < modifiedVlanSplit.length; p++) {
if (modifiedVlanSplit[p].match('-')) {
var rangeLowVal = parseInt(modifiedVlanSplit[p].split('-')[0]);
var rangeUpVal = parseInt(modifiedVlanSplit[p].split('-')[1]);
for (var w = rangeLowVal; w <= rangeUpVal; w++) {
allVlanArr.push(w.toString());
}
} else {
allVlanArr.push(modifiedVlanSplit[p]);
}
}
}
var uniqueVlanArr = allVlanArr.filter(function (itm, i, allVlanArr) {
return i == allVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var finalVlanArr = remote_node_config.getConsecutiveArrayElement(sortedVlanArr);
var vlanStr = [];
for (var f = 0; f < finalVlanArr.length; f++) {
if (finalVlanArr[f].length > 1) {
var UpVal = finalVlanArr[f][finalVlanArr[f].length - 1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal + "-" + UpVal);
} else {
vlanStr.push(finalVlanArr[f]);
}
}
var uplinkVlanInfo1 = remoteNodeTablesData.uplinkVlanData
var usrerVlanInformation = remoteNodeTablesData.userVlanData;
var usrVlanArr = [];
var uplVlanArr = [];
var finalUserVlanArr = [];
for (var u = 0; u < usrerVlanInformation.length; u++) {
usrVlanArr.push(usrerVlanInformation[u].vlanid)
}
for (var k = 0; k < uplinkVlanInfo1.length; k++) {
uplVlanArr.push(uplinkVlanInfo1[k].uplinkvlan)
}
finalUserVlanArr = usrVlanArr;
for (var a = 0; a < usrVlanArr.length; a++) {
for (var b = 0; b < uplVlanArr.length; b++) {
if (usrVlanArr[a] == uplVlanArr[b]) {
finalUserVlanArr.splice(a, 1)
}
}
}
if (finalUserVlanArr.length > 0) {
var vlanNotPresent = [];
var finalVlanArrForUser = [];
var usrVlanInfo_routing = remoteNodeTablesData.userVlanData;
for (var uv = 0; uv < usrVlanInfo_routing.length; uv++) {
var vlanExistInUplink = remote_node_config.isPresentInUplink(usrVlanInfo_routing[uv].vlanid);
if (usrVlanInfo_routing[uv].vlanid !== vlanExistInUplink) {
finalVlanArrForUser.push(usrVlanInfo_routing[uv].vlanid);
}
}
for (var i = 0; i < allVlanArr.length; ++i) {
var notPresentVlan = this.notInUserVlanList(allVlanArr[i], finalVlanArrForUser);
if (!notPresentVlan) {
vlanNotPresent.push(allVlanArr[i]);
}
}
if (vlanNotPresent.length > 0) {
var uniqueVlans = vlanNotPresent.filter(function (itm, i, vlanNotPresent) {
return i == vlanNotPresent.indexOf(itm);
});
errorMsg = "<" + uniqueVlans.join() + "> not present in user VLAN list.";
redistrubutedVlan.focus();
redistrubutedVlan.select();
}
} else {
errorMsg = "User vlan not configured. Please configured user vlan in Networking Tab";
redistrubutedVlan.focus();
redistrubutedVlan.select();
}
}
return errorMsg;
}
this.getOnlyUserVlanInfo = function () {
var uplinkVlanDataArr = [];
var uplinkVlanInfo1 = remoteNodeTablesData.uplinkVlanData
var usrerVlanInformation = remoteNodeTablesData.userVlanData;
for (var uv = 0; uv < uplinkVlanInfo1.length; uv++) {
var isvlanExistInUserVlan = remote_node_config.isPresentInUplink(uplinkVlanInfo1[uv].uplinkvlan);
var vlnArr = [];
if (isvlanExistInUserVlan) {
for (var p = 0; p < usrerVlanInformation.length; p++) {
if (uplinkVlanInfo1[uv].uplinkvlan == usrerVlanInformation[p].vlanid) {
console.log(usrerVlanInformation[p].vlanid)
}
}
}
}
return uplinkVlanDataArr;
}
this.validateFields = function (page) {
var errorMsg = "";
if (page == 'profMgmt') {
var modelGrpVal = document.getElementById("modelGrp");
var profMgmtType = document.getElementsByName("ipManagement")[0];
var rowLen = document.getElementById('profListTable').getElementsByTagName("tr").length;
var newProfName = document.getElementById('rnGrpName').innerHTML;
var tempCliCmds = remote_node_config.viewCommands(page, true);
if (tempCliCmds && tempCliCmds.length > 0 && rowLen > 1 && (modelGrpVal.value == 'none' || modelGrpVal.value == "")) {
errorMsg = 'Model for "' + newProfName + '" needs to be specified.';
}
if ((profMgmtType.value == 'static') && (document.getElementById('newprofList').disabled)) {
var fileManagement = document.getElementsByName("fileMgmtDiv");
fileManagement[0].style.display = "";
fileManagement[1].style.display = "none";
document.getElementsByName('importExportAction')[0].style.display = "";
document.getElementsByName('importExportAction')[0].value = "import";
if ((document.getElementsByName('csvFile')[0].value == "") || (importFileObj.indexOf(newProfName) == -1)) {
errorMsg = "Please upload a csv file.";
document.getElementsByName('csvFile')[0].focus();
}
}
}
if (page == 'network') {
var uplinkCellularPriorityValue = document.getElementById("uplink-cellular-priority").value;
var helloTime = document.getElementById("hellotime").value;
var forwardTime = document.getElementById("forwardtime").value;
var maxAge = document.getElementById("maxage").value;
var priority = document.getElementById("priority").value;
var sptVlan = document.getElementById("sptVlan");
if (isNaN(uplinkCellularPriorityValue) ||
uplinkCellularPriorityValue < 1 || uplinkCellularPriorityValue > 255) {
errorMsg = "Please provide priority between 1 and 255.";
document.getElementById("uplink-cellular-priority").focus();
document.getElementById("uplink-cellular-priority").select();
} else if (forwardTime && (isNaN(forwardTime) || forwardTime < 4 || forwardTime > 30)) {
errorMsg = "Please enter forward Interval <4-30>";
document.getElementById("forwardtime").focus();
document.getElementById("forwardtime").select();
} else if (helloTime && (isNaN(helloTime) || helloTime < 1 || helloTime > 10)) {
errorMsg = "Please enter hello Interval <1-10>.";
document.getElementById("hellotime").focus();
document.getElementById("hellotime").select();
} else if (maxAge && (isNaN(maxAge) || maxAge < 6 || maxAge > 40)) {
errorMsg = "Please enter  MAX AGE Interval <6-40>.";
document.getElementById("maxage").focus();
document.getElementById("maxage").select();
} else if (priority && (isNaN(priority) || priority < 0 || priority > 65535)) {
errorMsg = "Please enter Priority <0 - 65535>.";
document.getElementById("priority").focus();
document.getElementById("priority").select();
} else if (sptVlan.value && sptVlan.value != "") {
var stpVlan_range = "";
if (!vlanRegExp.test(sptVlan.value) || sptVlan.value < 1 || sptVlan.value > 4094) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.(Ex:2 or 4-10 or 5,6,7 or 1,3-10)";
sptVlan.focus();
sptVlan.select();
} else {
var stpVlan_range = (sptVlan.value).split(',');
var allVlanArr = [];
if (stpVlan_range) {
for (var p = 0; p < stpVlan_range.length; p++) {
if (stpVlan_range[p].match('-')) {
var rangeLowVal = parseInt(stpVlan_range[p].split('-')[0]);
var rangeUpVal = parseInt(stpVlan_range[p].split('-')[1]);
for (var w = rangeLowVal; w <= rangeUpVal; w++) {
allVlanArr.push(w.toString());
}
} else {
allVlanArr.push(stpVlan_range[p]);
}
}
}
var uniqueVlanArr = allVlanArr.filter(function (itm, i, allVlanArr) {
return i == allVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var finalVlanArr = remote_node_config.getConsecutiveArrayElement(sortedVlanArr);
var vlanStr = [];
for (var f = 0; f < finalVlanArr.length; f++) {
if (finalVlanArr[f].length > 1) {
var UpVal = finalVlanArr[f][finalVlanArr[f].length - 1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal + "-" + UpVal);
} else {
vlanStr.push(finalVlanArr[f]);
}
}
sptVlan.value = vlanStr.join();
var countComma = sptVlan.value.split(",");
var countHyphen = sptVlan.value.split("-");
var vlanNotPresent = [];
for (var i = 0; i < allVlanArr.length; ++i) {
var notPresentVlan = this.notInUserVlanList(allVlanArr[i]);
if (!notPresentVlan) {
vlanNotPresent.push(allVlanArr[i]);
}
}
if ((sptVlan.value.match(new RegExp(/^(([0-9]+(,|-)?)+)$/)) === null)) {
errorMsg = "Please provide a valid format(Ex: 2,4-9).";
sptVlan.focus();
} else if (vlanNotPresent.length > 0) {
var uniqueVlans = vlanNotPresent.filter(function (itm, i, vlanNotPresent) {
return i == vlanNotPresent.indexOf(itm);
});
errorMsg = "<" + uniqueVlans.join() + "> not present in user VLAN list.";
sptVlan.focus();
}
}
}
}
if (page == 'routing') {
var newControllerVlan = document.getElementById("controllerIPvlanid").value;
if (remoteNodeTablesData.controllerIPVlan !== "" && newControllerVlan === "") {
errorMsg = "Please select a " + oemString.toLowerCase() + " IP.";
}
var enableospf = document.getElementById("enableospf");
var routerId = document.getElementById("routerId");
var redistrubutedVlan = document.getElementById("redistrubutedVlan");
var ospfAreaId = document.getElementById("ospfAreaId");
var ospfRuoterId = document.getElementById("routerId");
var ospfCost = document.getElementById("ospfCost");
var noSummary = document.getElementById("noSummary");
if (enableospf.checked == true) {
var ospfMsg = this.validateOspf(redistrubutedVlan)
if (enableospf.value && ospfAreaId.value == "") {
errorMsg = "Please provide a valid ip address.";
ospfAreaId.focus();
ospfAreaId.select();
} else if (ospfAreaId.value !== "" && WebUtil.validateIPv4(ospfAreaId.value) != "") {
errorMsg = "Please provide a valid area ID <ip address>.";
ospfAreaId.focus();
ospfAreaId.select();
} else if (routerId && routerId.value !== "" && WebUtil.validateIPv4(routerId.value) != "") {
errorMsg = "Please provide a valid ip address.";
routerId.focus();
routerId.select();
} else if (redistrubutedVlan && redistrubutedVlan.value.trim() !== "" && ospfMsg != '') {
errorMsg = ospfMsg;
} else if (ospfCost && ospfCost.value.trim() != "" && !vlanRegExp.test(ospfCost.value.trim()) || ospfCost.value.trim() < 0 || ospfCost.value.trim() > 9999999) {
errorMsg = "Please provide a valid cost value between 1-9999999.";
ospfCost.focus();
ospfCost.select();
}
}
}
if (page == 'WAN') {
var lcl = document.getElementById("lcl").value;
var probInterval = document.getElementById("probInterval").value;
var probPocketBrust = document.getElementById("probPocketBrust").value;
var wanretries = document.getElementById("wanretries").value;
var probInterval_hc = document.getElementById("probInterval_hc").value;
var probPocketBrust_hc = document.getElementById("probPocketBrust_hc").value;
var wanretries_hc = document.getElementById("wanretries_hc").value;
var panIp = document.getElementById("panPortalIp");
var panCert = document.getElementById("panGpCert");
var panCertUser = document.getElementById("panPortalUserName");
var pnCertPassword = document.getElementById("panPortalPassword");
var wanHealthChkIpFqdnValue = document.getElementById("wanHealthChkIpFqdn").value;
var wanHealthChkIpFqdn = "";
if (wanHealthChkIpFqdnValue != "") {
var wanHealthChkBox = document.getElementsByName("healthCheckIpOrFqdn");
for (var i = 0; i < wanHealthChkBox.length; i++) {
if (wanHealthChkBox[i].checked) {
wanHealthChkIpFqdn = wanHealthChkBox[i].value;
}
}
}
var hostReg = /^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;
var ipsts = true;
if ((panIp.value != "") && (WebUtil.validateIP(panIp.value).length > 0)) {
ipsts = false;
}
if (lcl && (isNaN(lcl) || lcl < 1 || lcl > 168)) {
errorMsg = "Please enter local cache lifetime <1-168>";
document.getElementById("lcl").focus();
document.getElementById("lcl").select();
}
else if (probInterval_hc && (isNaN(probInterval_hc) || probInterval_hc < 10 || probInterval_hc > 3600)) {
this.changeWanHealthCheckTab('wanTab');
errorMsg = "Please enter frequency <10-3600>";
document.getElementById("probInterval_hc").focus();
document.getElementById("probInterval_hc").select();
} else if (probPocketBrust_hc && (isNaN(probPocketBrust_hc) || probPocketBrust_hc < 1 || probPocketBrust_hc > 16)) {
this.changeWanHealthCheckTab('wanTab');
errorMsg = "Please enter burst-size <1-16>";
document.getElementById("probPocketBrust_hc").focus();
document.getElementById("probPocketBrust_hc").select();
} else if (wanretries_hc && (isNaN(wanretries_hc) || wanretries_hc < 1 || wanretries_hc > 255)) {
this.changeWanHealthCheckTab('wanTab');
errorMsg = "Please enter Retry count <1-255>";
document.getElementById("wanretries_hc").focus();
document.getElementById("wanretries_hc").select();
}
else if (probInterval && (isNaN(probInterval) || probInterval < 10 || probInterval > 3600)) {
this.changeWanHealthCheckTab('pbrTab');
errorMsg = "Please enter frequency <10-3600>";
document.getElementById("probInterval").focus();
document.getElementById("probInterval").select();
} else if (probPocketBrust && (isNaN(probPocketBrust) || probPocketBrust < 1 || probPocketBrust > 16)) {
this.changeWanHealthCheckTab('pbrTab');
errorMsg = "Please enter burst-size <1-16>";
document.getElementById("probPocketBrust").focus();
document.getElementById("probPocketBrust").select();
} else if (wanretries && (isNaN(wanretries) || wanretries < 1 || wanretries > 255)) {
this.changeWanHealthCheckTab('pbrTab');
errorMsg = "Please enter Retry count <1-255>";
document.getElementById("wanretries").focus();
document.getElementById("wanretries").select();
} else if (panIp.value != "" && (!ipsts && hostReg.test(panIp.value) == false)) {
errorMsg = "Please enter a valid IP/FQDN.";
panIp.focus();
panIp.select();
ipsts = false;
}
else if ((panIp.value != "") && (panCert.value == "")) {
errorMsg = "Please select a Trusted Certificate.";
panCert.focus();
} else if ((panIp.value != "") && (panCertUser.value == "")) {
errorMsg = "Please enter a user name.";
panCertUser.focus();
} else if ((panIp.value != "") && (pnCertPassword.value == "")) {
errorMsg = "Please enter the password.";
pnCertPassword.focus();
} else if (pnCertPassword.value != pnCertPassword.value.trim()) {
errorMsg = "Please enter a valid password.";
pnCertPassword.focus();
} else if (wanHealthChkIpFqdnValue != "" && wanHealthChkIpFqdn == "") {
errorMsg = "Please select WAN health check IP/FQDN";
} else if (wanHealthChkIpFqdnValue != "" && wanHealthChkIpFqdn == "ip") {
this.changeWanHealthCheckTab('wanTab');
errorMsg = WebUtil.validateIP(wanHealthChkIpFqdnValue);
if (errorMsg != "") {
document.getElementById("wanHealthChkIpFqdn").focus();
document.getElementById("wanHealthChkIpFqdn").select();
}
}
}
if (page == 'system') {
var sysContact = document.getElementById("sysContact");
var adminUser = document.getElementById("adminUser");
var adminPassword = document.getElementById("adminPassword");
var airwaveServer = document.getElementById("airwaveServer");
var aleServer = document.getElementById("aleServer");
var syslogServer = document.getElementById("syslogServer");
var domainNameServer = document.getElementById("domainNameServer");
var jumboEnable = document.getElementById("jumboEnable");
var jumboMtu = document.getElementById("jumboMtuValue");
var jumboMtuValue = jumboMtu.value.trim();
var lyncListenPort = document.getElementById("webLyncLsnPrt");
var switchovertimeout = document.getElementById("switchoverTimeout");
var switchover = switchovertimeout.value.trim();
if (adminUser.value != "" && (adminUser.value.length < 0 || adminUser.value.length > 16 || adminUser.value.match(" "))) {
errorMsg = "Please enter a valid user (maximum 16 characters, no space)";
adminUser.focus();
}
if (switchover == "" || (isNaN(switchover) || switchover < 15 || switchover > 60)) {
errorMsg = "Please enter a valid switchover timeout <15-60> mins.";
switchovertimeout.focus();
}
if (errorMsg == "" && adminUser.value != "" && adminPassword.value != "") {
var adminPass = adminPassword.value.trim();
if ((adminPass.length < 6)) {
errorMsg = "Please, specify password (minimum 6 chars long)";
mgmtPasswordModified = false;
adminPassword.focus();
} else if ((adminPass.length > 32)) {
errorMsg = "Please, specify password (maximum 32 chars long)";
mgmtPasswordModified = false;
adminPassword.focus();
} else if (adminPass.match(/([^\\]["])/)) {
errorMsg = "Please prefix double quote with backslash";
mgmtPasswordModified = false;
adminPassword.focus();
} else if (adminPass.match(/([\\][^"])|[\\]$/)) {
errorMsg = "Trailing backslash is not allowed";
mgmtPasswordModified = false;
adminPassword.focus();
} else if ((adminPassword.value != adminPass) || (adminPass.match(" "))) {
errorMsg = "Empty spaces are not allowed in password.";
mgmtPasswordModified = false;
adminPassword.focus();
}
}
if (errorMsg == "" && airwaveServer.value != "" && WebUtil.validateIP(airwaveServer.value).length > 0) {
errorMsg = "Please enter a valid IP.";
airwaveServer.focus();
}
if (errorMsg == "" && aleServer.value != "" && WebUtil.validateIP(aleServer.value).length > 0) {
errorMsg = "Please enter a valid IP.";
aleServer.focus();
}
if (errorMsg == "" && syslogServer.value != "") {
var syslogServerEle = syslogServer.value;
syslogServerEle = syslogServerEle.split(",");
for (var i = 0; i < syslogServerEle.length; i++) {
if (syslogServerEle[i] && WebUtil.validateIP(syslogServerEle[i]).length > 0) {
errorMsg = "Please enter a valid IP.";
syslogServer.focus();
break;
}
}
}
if (errorMsg == "" && domainNameServer.value != "" && WebUtil.validateIP(domainNameServer.value).length > 0) {
errorMsg = "Please enter a valid IP.";
domainNameServer.focus();
}
if (errorMsg == "" && jumboEnable.value == "enable" && (isNaN(jumboMtuValue) || jumboMtuValue < 1789 || jumboMtuValue > 9216)) {
errorMsg = "Enter values between 1789 and 9216.";
jumboMtu.focus();
}
if (errorMsg == "" && lyncListenPort.value != "" && ((lyncListenPort.value < 1024) || (lyncListenPort.value > 65535) || (lyncListenPort.value.match(/^[0-9]+$/) == null))) {
errorMsg = "Enter values between 1024 and 65535.";
lyncListenPort.focus();
}
}
if (page == 'VPN') {
var dpdParam = document.getElementsByName("dpd");
var dpdEnable = document.getElementsByName("enabledpdName");
if (dpdEnable[0].checked) {
if (((dpdParam[0].value).trim() == "") || (isNaN(dpdParam[0].value))) {
errorMsg = "Please Enter a valid Idle timeout";
dpdParam[0].focus();
} else if (!(10 <= (parseInt(dpdParam[0].value)) && (parseInt(dpdParam[0].value)) < 3601)) {
errorMsg = "Idle timeout should be equal to 10 or less than 3601";
dpdParam[0].focus();
}
if (((dpdParam[1].value).trim() == "") || (isNaN(dpdParam[1].value))) {
errorMsg = "Please Enter a valid Retry timeout";
dpdParam[1].focus();
} else if (!(2 <= (parseInt(dpdParam[1].value)) && (parseInt(dpdParam[1].value)) < 61)) {
errorMsg = "Retry Timeout should be equal to 2 or less than 61";
dpdParam[1].focus();
}
if (((dpdParam[2].value).trim() == "") || (isNaN(dpdParam[2].value))) {
errorMsg = "Please Enter a valid Retry Attempts";
dpdParam[2].focus();
} else if (!(3 <= (parseInt(dpdParam[2].value)) && (parseInt(dpdParam[2].value)) < 11)) {
errorMsg = "Retry Attempts should be equal to 3 or less than 11";
dpdParam[2].focus();
}
}
}
return errorMsg;
}
this.dhcpPoolValidation = function (dataArr) {
var errorMsg = "";
var poolVlanId = document.getElementById('poolvlanid').value.trim();
var poolName = document.getElementById('poolname').value.trim();
var domainName = document.getElementById('domainname').value.trim();
var dnsServer = document.getElementById('dns').value.trim();
var startIp = document.getElementById('poolStartIp').value.trim();
var endIp = document.getElementById('poolEndIp').value.trim();
var range = document.getElementById('poolRange').value.trim();
var helperIp = document.getElementById('poolHelperIP').value.trim();
var leaseDays = document.getElementById("poolLeaseDays").value.trim();
var leasehours = document.getElementById("poolLeaseHours").value.trim();
var leaseMins = document.getElementById("poolLeaseMins").value.trim();
var leaseSeconds = document.getElementById("poolLeaseSeconds").value.trim();
var optionId = document.getElementById("poolOptionId").value.trim();
var optionType = document.getElementsByName("poolOptionType")[0].value.trim();
var optionValue = document.getElementById("poolOptionValue").value.trim();
var noHost = parseInt(document.getElementById("poolRange").value);
if (poolVlanId == "") {
errorMsg = "Please select a vlan.";
} else if (poolName.match(" ") || poolName == "") {
errorMsg = "Please enter a valid name.";
document.getElementById('poolname').focus();
document.getElementById('poolname').select();
} else if (domainName != "" && domainName.match(" ")) {
errorMsg = "Please enter a valid name.";
document.getElementById('domainname').focus();
document.getElementById('domainname').select();
} else if (startIp != "" && WebUtil.validateIP(startIp).length > 0) {
errorMsg = "Please enter a valid IP.";
document.getElementById('poolStartIp').focus();
}
if (helperIp != "") {
var modifiedUserIPArr = helperIp.split(',');
var ArrLen = modifiedUserIPArr.length;
for (var i = 0; i < ArrLen; i++) {
if (modifiedUserIPArr[i] && WebUtil.validateIP(modifiedUserIPArr[i].trim())) {
errorMsg = "Please provide a valid IP address. For multiple IP helper addresses, provide IP addresses seperated by comma.";
document.getElementById('poolHelperIP').focus();
break;
}
}
}
if (startIp != "" && WebUtil.validateIP(endIp).length > 0) {
errorMsg = "Please enter a valid IP.";
document.getElementById('poolEndIp').focus();
} else if (this.ipToNumber(startIp) >= this.ipToNumber(endIp)) {
errorMsg = "Start IP should be less than End IP";
document.getElementById('poolStartIp').focus();
} else if (startIp != '' && endIp != "" && (WebUtil.validateNetMask(range))) {
errorMsg = "Please provide a valid Netmask.";
document.getElementById('poolRange').focus();
} else if (optionId != "" && optionId.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (parseInt(optionId) < 0 || parseInt(optionId) > 254)) {
errorMsg = "Please enter value for option code between 0-254";
document.getElementById('poolOptionId').focus();
document.getElementById('poolOptionId').select();
} else if ((optionId == "") && (optionType != "")) {
errorMsg = "Please enter value for option code between 0-254";
document.getElementById('poolOptionId').focus();
} else if ((optionId != "") && (optionType == "")) {
errorMsg = "Please select IP or Text as Option Type";
document.getElementsByName("poolOptionType")[0].focus();
} else if ((optionType == "ip") && ((optionValue == "") || ((optionValue != "" && WebUtil.validateIP(optionValue).length > 0)))) {
errorMsg = "Please specifiy IP address";
document.getElementById("poolOptionValue").focus();
document.getElementById("poolOptionValue").select();
} else if ((optionType == "text") && (optionValue == "")) {
errorMsg = "Option string can not be blank.";
document.getElementById("poolOptionValue").focus();
document.getElementById("poolOptionValue").select();
} else if (optionValue.indexOf(",") !== -1) {
errorMsg = ("Option value having \",\" is not allowed.");
document.getElementById("poolOptionValue").focus();
document.getElementById("poolOptionValue").select();
} else if (leaseDays != "" && leaseDays.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (leaseDays < 0 || leaseDays > 49709)) {
errorMsg = "Please enter value for lease days between 0-49709";
document.getElementById('poolLeaseDays').focus();
document.getElementById('poolLeaseDays').select();
} else if (leasehours != "" && leasehours.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (leasehours < 0 || leasehours > 23)) {
errorMsg = "Please enter value for lease hours between 0-23"
document.getElementById('poolLeaseHours').focus();
document.getElementById('poolLeaseHours').select();
} else if (leaseMins != "" && leaseMins.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (leaseMins < 0 || leaseMins > 59)) {
errorMsg = "Please enter value for lease minutes between 0-59";
document.getElementById('poolLeaseMins').focus();
document.getElementById('poolLeaseMins').select();
} else if (leaseSeconds != "" && leaseSeconds.match(new RegExp(/^\s*[0-9]+\s*$/)) == null || (parseInt(leaseSeconds) < 0 || parseInt(leaseSeconds) > 59)) {
errorMsg = "Please enter value for lease seconds between 0-59";
document.getElementById('poolLeaseSeconds').focus();
document.getElementById('poolLeaseSeconds').select();
} else if (dnsServer != "") {
dnsServer = dnsServer.split(" ");
var arrLen = dnsServer.length;
for (var i = 0; i < arrLen; i++) {
if (dnsServer[i] && i > 7) {
errorMsg = "Maximum 8 IP Addresses can be configured as DNS Server.";
document.getElementById('dns').focus();
break;
} else if (WebUtil.validateIP(dnsServer[i])) {
errorMsg = "Please enter a valid DNS Server.";
document.getElementById('dns').focus();
break;
}
}
}
return errorMsg;
}
this.wlanValidation = function () {
var errorMsg = "";
var uplinkType = document.getElementById('uplinkType');
var bwDerection = document.getElementById('bwDerection');
var bwContractr = document.getElementById('bwContractr');
var application = document.getElementById('application');
var appCat = document.getElementById('appCat');
if (uplinkType.value.trim() == "" && bwContractr.value.trim() == "") {
errorMsg = "Please select bandwidth.";
} else if (uplinkType.value.trim() == "" && bwDerection.value.trim() == "") {
errorMsg = "Please select bandwidth direction.";
} else if (uplinkType.value.trim() == "application" && bwContractr.value.trim() == "") {
errorMsg = "Please select bandwidth.";
} else if (uplinkType.value.trim() == "application" && application.value.trim() == "") {
errorMsg = "Please select application.";
} else if (uplinkType.value.trim() == "application" && bwDerection.value.trim() == "") {
errorMsg = "Please select BW direction.";
} else if (uplinkType.value.trim() == "category" && bwContractr.value.trim() == "") {
errorMsg = "Please select bandwidth.";
} else if (uplinkType.value.trim() == "category" && appCat.value.trim() == "") {
errorMsg = "Please select category.";
} else if (uplinkType.value.trim() == "category" && bwDerection.value.trim() == "") {
errorMsg = "Please select BW direction.";
} else if (uplinkType.value.trim() == "exclude" && (appCat.value.trim() == "" && application.value.trim() == "")) {
errorMsg = "Please select category/application.";
}
return errorMsg;
}
this.uplinkVlanTableValidation = function (action) {
var errorMsg = "";
var uplinkTableObj = document.getElementById('rnpUplinkVlanTable');
var lengthOfTableRows = uplinkTableObj.getElementsByTagName("tr").length - 1;
var uplinkTunnelid = document.getElementById('uplinkTunnelid');
var uplinkPriority = document.getElementById('uplinkPriority');
var uplinkDesc = document.getElementById('uplinkDesc');
var uplinkOperState = document.getElementById('uplinkOperState');
var uplinkIpAddr = document.getElementById('uplinkIpAddr');
var pppoeSegmentSiza = document.getElementById('pppoeSegmentSiza');
var pppoeServiceName = document.getElementById('pppoeServiceName');
var pppoeUser = document.getElementById('pppoeUser');
var pppoePassword = document.getElementById('pppoePassword');
var userVlanArr = this.getUserVlan();
var isUserVlan = false;
for (var m = 0; m < userVlanArr.length; m++) {
if (userVlanArr[m] == uplinkTunnelid.value.trim()) {
isUserVlan = true;
}
}
if (lengthOfTableRows >= 4 && action === 'add') {
errorMsg = "Maximum uplink vlan limit (4) reached, cannot add a new uplink VLAN ID.";
} else if (uplinkTunnelid.value.trim() < 1 || uplinkTunnelid.value.trim() > 4094 || numExp.test(uplinkTunnelid.value.trim())) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.";
uplinkTunnelid.focus();
uplinkTunnelid.select();
} else if (isUserVlan) {
errorMsg = "VLAN <" + uplinkTunnelid.value.trim() + "> is a user VLAN, you cannot add this.";
uplinkTunnelid.focus();
uplinkTunnelid.select();
} else if (uplinkPriority.value.trim() <= 100 || uplinkPriority.value.trim() > 255 || numExp.test(uplinkPriority.value.trim())) {
errorMsg = "Please provide priority between 101-255.";
uplinkPriority.focus();
} else if (uplinkIpAddr.value == "pppoe" && pppoeSegmentSiza && pppoeSegmentSiza.value.trim() != "" && (pppoeSegmentSiza.value.trim() < 128 || pppoeSegmentSiza.value.trim() > 1452 || isNaN(pppoeSegmentSiza.value.trim()))) {
errorMsg = "Please provide valid Max Segment Size between 128-1452.";
pppoeSegmentSiza.focus();
} else if (pppoeUser.value.trim() != "" && pppoePassword.value.trim() == "") {
errorMsg = "Please provide valid password.";
pppoePassword.focus();
}
return errorMsg;
}
this.staticRouteValidation = function (dataArr) {
var errorMsg = "";
var dIp = document.getElementById('dIp');
var dMask = document.getElementById('dMask');
var nxtHop = document.getElementById('nxtHop');
var Cost = document.getElementById('nxtHopCost');
var ipsec = document.getElementById('ipsec');
var netmask = dMask.value.trim();
var zeroIp = "";
if ((WebUtil.validateIPv4(dIp.value.trim(), 'v4', 'allow_zeroip') != "") || dIp.value.trim() == "") {
errorMsg = "Please provide a valid IP Address.";
dIp.focus();
dIp.select();
} else if (dIp.value.trim() == '0.0.0.0' && netmask != '0.0.0.0') {
errorMsg = "Please provide valid net-mask.";
dMask.focus();
dMask.select();
} else if (dIp.value.trim() != "" && dIp.value.trim() != '0.0.0.0' && netmask == '0.0.0.0') {
errorMsg = "Please provide valid net-mask.";
dMask.focus();
dMask.select();
} else if ((WebUtil.validateNetMask(netmask) != "") && (dIp.value.trim() != '0.0.0.0')) {
errorMsg = "Please provide valid net-mask.";
dMask.focus();
dMask.select();
} else if (nxtHop.value.trim() != "" && (WebUtil.validateIP(nxtHop.value.trim()) != "" || nxtHop.value.trim() == "")) {
errorMsg = "Please provide a valid IP Address.";
nxtHop.focus();
nxtHop.select();
} else if ((Cost.value !== "") && ((isNaN(Cost.value) || Cost.value < 1 || Cost.value > 255))) {
errorMsg = "Please provide a valid cost <1-255>.";
Cost.focus();
Cost.select();
} else if (WebUtil.validateIP(nxtHop.value.trim()) != "" && ipsec.value.trim() == "") {
errorMsg = "Please assign value for Next Hop or select IPSec tunnel..";
nxtHop.focus();
nxtHop.select();
}
return errorMsg;
}
this.tunnelValidation = function (parentTable, btnLastName, action) {
var errorMsg = "";
var tunnelid = document.getElementById('tunnelid');
var tnlsrc = document.getElementById('tnlsrc');
var sourceIpaddr = document.getElementById('sourceIpaddr');
var tVlan = document.getElementById('tVlan');
var tnldest = document.getElementById('tnldest');
var destIpaddr = document.getElementById('destIpaddr');
var mode = document.getElementById('mode');
var tunnelVlan = document.getElementById('tunnelVLANSel');
var pn = document.getElementById('pn');
var tnlkeepalive = document.getElementById('tnlkeepalive');
var interval = document.getElementById('interval');
var retries = document.getElementById('retries');
var startIp = document.getElementById('startIp');
var endIp = document.getElementById('endIp');
var mtu = document.getElementById('tunnelMTUTxt');
var startIpVal = startIp.value.trim();
var endIpVal = endIp.value.trim();
var rowIndx = document.getElementById("selectedRowIndx" + btnLastName).value;
var vm = document.getElementById(parentTable).getElementsByTagName("tr");
var tunnelIdExist = false;
for (var r = 1; r < vm.length; r++) {
if (rowIndx != r && action == "edit") {
if (tunnelid.value == vm[r].getElementsByTagName("td")[0].innerHTML) {
tunnelIdExist = true;
break;
}
}
if (action == "add") {
if (tunnelid.value == vm[r].getElementsByTagName("td")[0].innerHTML) {
tunnelIdExist = true;
break;
}
}
}
if (tunnelid.value == "") {
errorMsg = "Please enter a valid Tunnel ID.";
tunnelid.focus();
tunnelid.select();
} else if (tunnelIdExist) {
errorMsg = "Tunnel ID already exist.";
tunnelid.focus();
tunnelid.select();
} else if (isNaN(tunnelid.value)) {
errorMsg = "Please enter a number.";
tunnelid.focus();
tunnelid.select();
} else if (tunnelid.value < 1 || tunnelid.value > 2147483647) {
errorMsg = "Please enter a valid Tunnel ID <1-2147483647>.";
tunnelid.focus();
tunnelid.select();
} else if (tnlsrc.value == 'vlan' && tVlan.value == "") {
errorMsg = "Please select vlan.";
tVlan.focus();
} else if (tnlsrc.value == 'ipaddress' && WebUtil.validateIP(sourceIpaddr.value).length > 0) {
errorMsg = WebUtil.validateIP(sourceIpaddr.value);
sourceIpaddr.focus();
} else if (tnldest.value == 'dipaddress' && WebUtil.validateIP(destIpaddr.value).length > 0) {
errorMsg = WebUtil.validateIP(destIpaddr.value);
destIpaddr.focus();
} else if ((tunnelVlan.value !== "") && mode.value == "ip") {
errorMsg = "To configure tunnel vlan, please select mode as Protocol Number.";
} else if (mode.value == 'protocolnumber' && (pn.value == "" || pn.value < 0 || pn.value > 255 || isNaN(pn.value))) {
errorMsg = "Invalid protocol value. Should be a number in range 0-255";
pn.focus();
} else if (tnlkeepalive.value == 'theartbeat' && (interval.value == "" || interval.value < 1 || interval.value > 86400 || isNaN(interval.value))) {
errorMsg = "Please enter Tunnel Heartbeat Interval <1-86400>.";
interval.focus();
} else if (tnlkeepalive.value == 'theartbeat' && (retries.value == "" || retries.value < 1 || retries.value > 1024 || isNaN(retries.value))) {
errorMsg = "Please enter Tunnel Heartbeat Retries <1-1024>.";
retries.focus();
}
if (mode.value !== 'protocolnumber') {
if (startIpVal != '' && WebUtil.validateIP(startIpVal).length > 0) {
errorMsg = WebUtil.validateIP(startIp.value);
startIp.focus();
startIp.select();
} else if (startIpVal != '' && endIpVal == '') {
errorMsg = "Please enter End IP";
endIp.focus();
endIp.select();
} else if (endIpVal != '' && WebUtil.validateIP(endIpVal).length > 0) {
errorMsg = WebUtil.validateIP(endIp.value);
endIp.focus();
endIp.select();
} else if (this.ipToNumber(startIpVal) >= this.ipToNumber(endIpVal)) {
errorMsg = "Start IP should be less than End IP";
startIp.focus();
startIp.select();
}
}
if (mtu.value.trim() != '' && (mtu.value.trim() < 1024 || mtu.value.trim() > 9216)) {
errorMsg = "Please enter MTU in range 1024-9216";
mtu.focus();
mtu.select()
}
return errorMsg;
}
this.ipsecValidation = function () {
var errorMsg = "";
var name = document.getElementById('ipsecName');
var priority = document.getElementById('ipsecPriority');
var srcNatType = document.getElementsByName('SrcType')[0].checked ? "ip" : document.getElementsByName('SrcType')[1].checked ? "vlan" : "any";
var srcNatVlan = document.getElementById('selectSrcNatVlan');
var srcNat = document.getElementById('ipsecSrcNat');
var srcNatMask = document.getElementById('ipsecSrcSubNetMask');
var dstNatType = document.getElementsByName('dstType')[0].checked ? "ip" : "any";
var dstNat = document.getElementById('ipsecDstNat');
var dstNatMask = document.getElementById('ipsecDstSubNetMask');
var peerGatewayType = document.getElementsByName('PeerType')[0].checked ? "ip" : "fqdn";
var peerGateway = document.getElementsByName('peer')[0];
var peerCertName = document.getElementById('ipsecPeerCertName');
var cryptoVersion = document.getElementById('ipsecVersion').value;
var factoryCertAuth = document.getElementById('factoryCertAuthVpn').checked;
var securityLifetimeSec = document.getElementById('ipsecSecurityLifetimeSec');
var securityLifetimeKB = document.getElementById('ipsecSecurityLifetimeKB');
var securityLifetimeSecdef = document.getElementsByName('lifetimesecsdef')[0];
var securityLifetimeKBdef = document.getElementsByName('lifetimekbdef')[0];
var dynamicAddressCheck = document.getElementsByName('dynmically_addr_peer')[0];
var initpeerFqdn = document.getElementsByName('fqdn_init_id')[0];
var securityLifetimeKB = document.getElementById('ipsecSecurityLifetimeKB');
var assocType = document.getElementsByName("assocType");
if (name.value == "") {
errorMsg = "Please enter name.";
name.focus();
name.select();
} else if ((priority.value == "") || (isNaN(priority.value)) || (parseInt(priority.value) <= 0) || (parseInt(priority.value) > 10000)) {
errorMsg = "Enter a valid priority. Valid Priority Values are from 1 to 10000";
priority.focus();
priority.select();
} else if (((srcNat.value == "") || (srcNat.value != '' && WebUtil.validateIP(srcNat.value).length > 0)) && srcNatType == "ip") {
errorMsg = WebUtil.validateIP(srcNat.value);
srcNat.focus();
} else if (srcNatVlan.value == "" && srcNatType == "vlan") {
errorMsg = "Please select a vlan id for source network";
srcNatVlan.focus();
} else if ((WebUtil.validateNetMask(srcNatMask.value).length > 0) && srcNatType == "ip") {
errorMsg = "Please provide valid net-mask.";
srcNatMask.focus();
} else if (dstNatType !== "any" && WebUtil.validateIP(dstNat.value).length > 0) {
errorMsg = WebUtil.validateIP(dstNat.value);
dstNat.focus();
} else if (dstNatType !== "any" && WebUtil.validateNetMask(dstNatMask.value).length > 0) {
errorMsg = "Please provide valid net-mask.";
dstNatMask.focus();
} else if (peerGatewayType !== "fqdn" && peerGateway.value.length >= 0 && peerGateway.value != "0.0.0.0" && WebUtil.validateIP(peerGateway.value).length > 0) {
errorMsg = "Enter a valid Peer Gateway IP.";
peerGateway.focus();
} else if (peerGatewayType == "fqdn" && (WebUtil.validateIP(peerGateway.value).length == 0 || peerGateway.value.trim() == "")) {
errorMsg = "Enter a valid Peer Gateway FQDN.";
peerGateway.focus();
} else if (peerGatewayType == "fqdn" && cryptoVersion != 'v2') {
errorMsg = "peer-ip fqdn is only supported on version v2.";
} else if (!securityLifetimeSecdef.checked && ((securityLifetimeSec.value < 300) || (securityLifetimeSec.value > 86400))) {
errorMsg = "Enter a valid life time: 300 - 86400 seconds";
securityLifetimeSec.focus();
} else if (!securityLifetimeKBdef.checked && ((securityLifetimeKB.value < 1000) || (securityLifetimeKB.value > 1000000000))) {
errorMsg = "Enter a valid life time: 1000 - 1000000000 KB";
securityLifetimeKB.focus();
} else if (dynamicAddressCheck.checked) {
fqdn_opts = document.getElementsByName("fqdn_opts");
var peer_vm = document.getElementsByName('peer')[0];
if (fqdn_opts[0].checked) {
peer_vm = document.getElementsByName('peer')[0];
if (peer_vm.value.length == 0 || peer_vm.value == "0.0.0.0") {
errorMsg = "Please provide a valid Peer Gateway IP Address";
peer_vm.select();
}
fqdn_iid = document.getElementsByName("fqdn_init_id");
if (fqdn_iid[0].value.length < 3 || fqdn_iid[0].value.length > 160) {
errorMsg = "Please provide a valid FQDN ID";
fqdn_iid[0].select();
}
lfqdn = (fqdn_iid[0]) ? fqdn_iid[0].value : "";
} else {
if (peer_vm.value.length > 0 && peer_vm.value != "0.0.0.0") {
errorMsg = "Peer Gateway IP Address needs to be set 0.0.0.0";
peer_vm.select();
}
fqdn_ropts = document.getElementsByName("fqdn_resp_opts");
fqdn_rpeer = document.getElementsByName("fqdn_resp_peer");
if (fqdn_ropts[1].checked && (fqdn_rpeer[0].value.length < 3 ||
fqdn_rpeer[0].value.length > 160)) {
errorMsg = "Please provide a valid FQDN ID";
fqdn_rpeer[0].select();
}
pfqdn = (fqdn_ropts[0].checked) ? "any" : fqdn_rpeer[0].value;
}
}
if (assocType[0].checked && errorMsg == "" && peerGatewayType !== "fqdn" && !factoryCertAuth) {
var vm1 = vm = document.getElementsByName('key')[0];
var passwordVal = vm.value.trim();
var verifykeyvm = document.getElementsByName('verifykey')[0];
if (passwordVal.length < 6 || passwordVal.length > 64) {
errorMsg = "Please enter valid value for key (6-64 chars)";
vm.select();
} else if (WebUtil.checkInvalidPasswd(vm)) {
errorMsg = "Please enter valid value for key (6-64 chars)";
vm.select();
} else if (verifykeyvm.value.trim() != passwordVal) {
errorMsg = "The IKE Shared Secret entries do not match";
vm1.select();
}
} else if ((assocType[1].checked) && errorMsg == "") {
var tcs = document.getElementsByName("ike_serverCert")[0];
var tcac = document.getElementsByName("ike_caCert")[0];
if (tcs.options[tcs.selectedIndex].value == "none") {
errorMsg = "Please choose a valid Server Certificate.";
}
if (tcac.options[tcac.selectedIndex].value == "none") {
errorMsg = "Please choose a valid CA Certificate.";
}
serverCert = tcs.value;
caCert = tcac.value;
}
return errorMsg;
}
this.inlineAddEditValidation = function (tabName, btnLastName, action, newTable) {
var errorMsg = "";
var tableAllData = [];
var tableAllDataAdd = [];
var hidenFldId = "selectedRowIndx" + btnLastName;
var selectedRowindex = document.getElementById(hidenFldId).value;
var vm = document.getElementById(tabName).getElementsByTagName("tr");
if (action == "edit") {
for (var r = 1; r < vm.length; r++) {
var column = "";
column = vm[r].getElementsByTagName("td");
if (selectedRowindex != r) {
var tableRowData = [];
for (var c = 0; c < column.length; c++) {
if (column[c].childNodes && column[c].childNodes.length > 0) {
if (column[c].childNodes[0] && column[c].childNodes[0].type == "checkbox" && column[c].childNodes[0].checked == false) {
tableRowData.push("");
} else if (column[c].childNodes[0] && column[c].childNodes[0].type == "checkbox" && column[c].childNodes[0].checked == true) {
tableRowData.push("true");
} else if (column[c].childNodes[0] && column[c].childNodes[0].type == "select-one" && column[c].childNodes[0].value == "") {
tableRowData.push("");
} else if (column[c].childNodes[0] && column[c].childNodes[0].type == "select-one" && column[c].childNodes[0].value != "") {
tableRowData.push(column[c].childNodes[0].value);
} else if (column[c].childNodes[0] && column[c].childNodes[0].type == "text" && column[c].childNodes[0].value == "") {
tableRowData.push("");
} else if (column[c].childNodes[0] && column[c].childNodes[0].type == "text" && column[c].childNodes[0].value != "") {
tableRowData.push(column[c].childNodes[0].value);
} else {
if (column[c].innerHTML.match("checkmark.jpg")) {
tableRowData.push('true');
} else {
tableRowData.push(column[c].innerHTML);
}
}
} else if (column[c].childNodes && column[c].childNodes.length == 0) {
tableRowData.push(column[c].innerHTML);
} else {
tableRowData.push("");
}
}
tableAllData.push(tableRowData);
} else {
var selectedRowData = [];
for (var c3 = 0; c3 < column.length; c3++) {
if (column[c3].childNodes[0] == undefined) {
selectedRowData.push(column[c3].innerHTML);
} else if (column[c3].childNodes && column[c3].childNodes[0]) {
if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "checkbox" && column[c3].childNodes[0].checked == false) {
selectedRowData.push("");
} else if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "checkbox" && column[c3].childNodes[0].checked == true) {
selectedRowData.push("true");
} else if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "select-one" && column[c3].childNodes[0].value == "") {
selectedRowData.push("");
} else if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "select-one" && column[c3].childNodes[0].value != "") {
selectedRowData.push(column[c3].childNodes[0].value);
} else if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "text" && column[c3].childNodes[0].value == "") {
selectedRowData.push("");
} else if (column[c3].childNodes[0] && column[c3].childNodes[0].type == "text" && column[c3].childNodes[0].value != "") {
selectedRowData.push(column[c3].childNodes[0].value);
} else {
if (column[c3].innerHTML.match("checkmark.jpg")) {
selectedRowData.push('true');
} else {
selectedRowData.push(column[c3].innerHTML);
}
}
} else {
selectedRowData.push("");
}
}
}
}
} else if (action == "add") {
tableAllData = [];
for (var r = 1; r < vm.length; r++) {
var column = "";
var newTableRowData = [];
column = vm[r].getElementsByTagName("td");
for (var c2 = 0; c2 < column.length; c2++) {
if (column[c2].childNodes && column[c2].childNodes.length > 0) {
if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "checkbox" && column[c2].childNodes[0].checked == false) {
newTableRowData.push("");
} else if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "checkbox" && column[c2].childNodes[0].checked == true) {
newTableRowData.push("true");
} else if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "select-one" && column[c2].childNodes[0].value == "") {
newTableRowData.push("");
} else if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "select-one" && column[c2].childNodes[0].value != "") {
newTableRowData.push(column[c].childNodes[0].value);
} else if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "text" && column[c2].childNodes[0].value == "") {
newTableRowData.push("");
} else if (column[c2].childNodes[0] && column[c2].childNodes[0].type == "text" && column[c2].childNodes[0].value != "") {
newTableRowData.push(column[c2].childNodes[0].value);
} else {
if (column[c2].innerHTML.match("checkmark.jpg")) {
newTableRowData.push('true');
} else {
newTableRowData.push(column[c2].innerHTML);
}
}
} else if (column[c2].childNodes && column[c2].childNodes.length > 0) {
newTableRowData.push(column[c2].innerHTML);
} else {
newTableRowData.push("");
}
}
tableAllDataAdd.push(newTableRowData);
var newRowClmn = "";
var vmNew = document.getElementById(newTable).getElementsByTagName("tr");
newRowClmn = vmNew[1].getElementsByTagName("td");
var newTableDAta = [];
for (var c1 = 0; c1 < newRowClmn.length; c1++) {
if (newRowClmn[c1].childNodes && newRowClmn[c1].childNodes.length > 0) {
if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "checkbox" && newRowClmn[c1].childNodes[0].checked == false) {
newTableDAta.push("");
} else if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "checkbox" && newRowClmn[c1].childNodes[0].checked == true) {
newTableDAta.push("true");
} else if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "select-one" && newRowClmn[c1].childNodes[0].value == "") {
newTableDAta.push("");
} else if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "select-one" && newRowClmn[c1].childNodes[0].value != "") {
newTableDAta.push(newRowClmn[c1].childNodes[0].value);
} else if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "text" && newRowClmn[c1].childNodes[0].value == "") {
newTableDAta.push("");
} else if (newRowClmn[c1].childNodes[0] && newRowClmn[c1].childNodes[0].type == "text" && newRowClmn[c1].childNodes[0].value != "") {
newTableDAta.push(newRowClmn[c1].childNodes[0].value);
} else {
if (newRowClmn[c1].innerHTML.match("checkmark.jpg")) {
newTableDAta.push('true');
} else {
newTableDAta.push(newRowClmn[c1].innerHTML);
}
}
} else if (newRowClmn[c1].childNodes && newRowClmn[c1].childNodes.length > 0) {
newTableDAta.push(newRowClmn[c1].innerHTML);
} else {
newTableDAta.push("");
}
}
}
}
if (tableAllDataAdd.length > 0) {
var snmpVerSts = false;
var dataExistNew = false;
for (var q = 0; q < tableAllDataAdd.length; q++) {
for (var r = 0; r < newTableDAta.length; r++) {
if (tabName == 'snmpTrapTable') {
dataExistNew = (tableAllDataAdd[q].toString() === newTableDAta.toString());
} else if (tabName == "rnpUplinkVlanTable") {
if (this.arraysIdentical(tableAllDataAdd[q][0], newTableDAta[0])) {
var vlanIdSts = true;
dataExistNew = true;
} else if (this.arraysIdentical(tableAllDataAdd[q][1], newTableDAta[1])) {
var prioritySts = true;
dataExistNew = true;
}
} else {
dataExistNew = this.arraysIdentical(tableAllDataAdd[q][0], newTableDAta[0]);
}
if (dataExistNew) {
if (snmpVerSts) {
errorMsg = "SNMP Version already Exist.";
break;
} else if (vlanIdSts) {
errorMsg = "VLAN already  Exist.";
break;
} else if (prioritySts) {
errorMsg = "Priority already  Exist.";
break;
} else {
errorMsg = "Data already Exist.";
break;
}
}
}
}
}
if (tableAllData.length > 0) {
var dataExist = false;
var priorityStsEdit = false;
for (var s = 0; s < tableAllData.length; s++) {
for (var t = 0; t < selectedRowData.length; t++) {
if (tabName == "rnpUplinkVlanTable") {
if (this.arraysIdentical(tableAllData[s][1], selectedRowData[1])) {
priorityStsEdit = true;
dataExist = true;
}
} else {
dataExist = this.arraysIdentical(tableAllData[s], selectedRowData);
}
if (dataExist) {
if (priorityStsEdit) {
errorMsg = "Priority already  Exist.";
break;
} else {
errorMsg = "Data already Exist.";
break;
}
}
}
}
}
if (tabName == 'rnpVlanTable') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
if (action == 'edit') {
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "VLAN ID") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var modifiedVlan = element.value;
if (!vlanRegExp.test(modifiedVlan)) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.(Ex:2 or 4-10 or 5,6,7 or 1,2,3-10,12)";
element.focus();
break;
} else {
var modifiedVlanSplit = modifiedVlan.split(',');
var allVlanArr = [];
if (modifiedVlanSplit) {
for (var p = 0; p < modifiedVlanSplit.length; p++) {
if (modifiedVlanSplit[p].match('-')) {
var rangeLowVal = parseInt(modifiedVlanSplit[p].split('-')[0]);
var rangeUpVal = parseInt(modifiedVlanSplit[p].split('-')[1]);
for (var w = rangeLowVal; w <= rangeUpVal; w++) {
allVlanArr.push(w.toString());
}
} else {
allVlanArr.push(modifiedVlanSplit[p]);
}
}
}
var uniqueVlanArr = allVlanArr.filter(function (itm, i, allVlanArr) {
return i == allVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var finalVlanArr = remote_node_config.getConsecutiveArrayElement(sortedVlanArr);
var vlanStr = [];
for (var f = 0; f < finalVlanArr.length; f++) {
if (finalVlanArr[f].length > 1) {
var UpVal = finalVlanArr[f][finalVlanArr[f].length - 1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal + "-" + UpVal);
} else {
vlanStr.push(finalVlanArr[f]);
}
}
element.value = vlanStr.join();
for (var k = 0; k < allVlanArr.length; k++) {
if (allVlanArr[k] < 1 || allVlanArr[k] > 4094 || numExp.test(allVlanArr[k])) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.";
element.focus();
break;
}
}
}
var vlanNotPresent = [];
for (var i = 0; i < allVlanArr.length; ++i) {
var notPresentVlan = this.notInUserVlanList(allVlanArr[i]);
if (!notPresentVlan) {
vlanNotPresent.push(allVlanArr[i]);
}
}
if (vlanNotPresent.length > 0) {
var uniqueVlans = vlanNotPresent.filter(function (itm, i, vlanNotPresent) {
return i == vlanNotPresent.indexOf(itm);
});
errorMsg = "<" + uniqueVlans.join() + "> not present in user VLAN list.";
element.focus();
break;
}
}
}
} else if (action == 'add') {
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "Name") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedVlanName = element.value;
if (modifiedVlanName == "" || modifiedVlanName.match(" ")) {
errorMsg = "Please provide a valid VLAN name.";
element.focus();
element.focus;
break;
}
}
if (header[d].innerHTML == "VLAN ID") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedVlan = element.value;
if (!vlanRegExp.test(modifiedVlan)) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.(Ex:2 or 4-10 or 5,6,7 or 1,2,3-10,12)";
element.focus();
break;
} else {
var modifiedVlanSplit = modifiedVlan.split(',');
var allVlanArr = [];
if (modifiedVlanSplit) {
for (var p = 0; p < modifiedVlanSplit.length; p++) {
if (modifiedVlanSplit[p].match('-')) {
var rangeLowVal = parseInt(modifiedVlanSplit[p].split('-')[0]);
var rangeUpVal = parseInt(modifiedVlanSplit[p].split('-')[1]);
for (var w = rangeLowVal; w <= rangeUpVal; w++) {
allVlanArr.push(w.toString());
}
} else {
allVlanArr.push(modifiedVlanSplit[p]);
}
}
}
var uniqueVlanArr = allVlanArr.filter(function (itm, i, allVlanArr) {
return i == allVlanArr.indexOf(itm);
});
var sortedVlanArr = uniqueVlanArr.sort(function (a, b) {
return parseInt(a) - parseInt(b)
});
var finalVlanArr = remote_node_config.getConsecutiveArrayElement(sortedVlanArr);
var vlanStr = [];
for (var f = 0; f < finalVlanArr.length; f++) {
if (finalVlanArr[f].length > 1) {
var UpVal = finalVlanArr[f][finalVlanArr[f].length - 1];
var LowVal = finalVlanArr[f][0];
vlanStr.push(LowVal + "-" + UpVal);
} else {
vlanStr.push(finalVlanArr[f]);
}
}
element.value = vlanStr.join();
for (var k = 0; k < allVlanArr.length; k++) {
if (allVlanArr[k] < 1 || allVlanArr[k] > 4094 || numExp.test(allVlanArr[k])) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.";
element.focus();
break;
}
}
}
var vlanNotPresent = [];
for (var i = 0; i < allVlanArr.length; ++i) {
var notPresentVlan = this.notInUserVlanList(allVlanArr[i]);
if (!notPresentVlan) {
vlanNotPresent.push(allVlanArr[i]);
}
}
if (vlanNotPresent.length > 0) {
var uniqueVlans = vlanNotPresent.filter(function (itm, i, vlanNotPresent) {
return i == vlanNotPresent.indexOf(itm);
});
errorMsg = "<" + uniqueVlans.join() + "> not present in user VLAN list.";
element.focus();
break;
}
}
}
}
}
if (tabName == "rnpUserVlanTable") {
if (action == 'add') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "VLAN ID") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserVlan = element.value;
if (modifiedUserVlan < 1 || modifiedUserVlan > 4094 || numExp.test(modifiedUserVlan)) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.";
element.focus();
break;
}
}
if (isStatic && header[d].innerHTML == "IP Helper Addresses") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserIPArr = element.value.trim().split(',');
var ArrLen = modifiedUserIPArr.length;
for (var i = 0; i < ArrLen; i++) {
if (modifiedUserIPArr[i] && WebUtil.validateIP(modifiedUserIPArr[i].trim())) {
errorMsg = "Please provide a valid IP address. For multiple IP helper addresses, provide IP addresses seperated by comma.";
element.focus();
break;
}
}
}
}
}
if (action == 'edit') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (isStatic && header[d].innerHTML == "IP Helper Addresses") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserIPArr = element.value.trim().split(',');
var ArrLen = modifiedUserIPArr.length;
for (var i = 0; i < ArrLen; i++) {
if (modifiedUserIPArr[i] && WebUtil.validateIP(modifiedUserIPArr[i].trim())) {
errorMsg = "Please provide a valid IP address. For multiple IP helper addresses, provide IP addresses seperated by comma.";
element.focus();
break;
}
}
}
}
}
}
if (tabName == 'rnpUplinkVlanTable') {
if (action == 'add') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "VLAN ID") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserVlan = element.value;
if (modifiedUserVlan < 1 || modifiedUserVlan > 4094 || numExp.test(modifiedUserVlan)) {
errorMsg = "Please provide a valid VLAN ID between 1-4094.";
element.focus();
break;
}
}
if (header[d].innerHTML == "Priority") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedPriority = element.value;
if (modifiedPriority <= 100 || modifiedPriority > 255 || numExp.test(modifiedPriority)) {
errorMsg = "Please provide priority between 101-255.";
element.focus();
break;
}
}
}
}
if (action == 'edit') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
var skipPriorityValidation = ((document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[0].innerHTML) === "4094") ? true : false;
if (!skipPriorityValidation) {
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "Priority") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var modifiedPriority = element.value;
if (modifiedPriority <= 100 || modifiedPriority > 255 || numExp.test(modifiedPriority)) {
errorMsg = "Please provide priority between 101-255.";
element.focus();
break;
}
}
}
}
}
}
if (tabName == 'snmpTrapTable') {
if (action == 'add') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "IP Address") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserVlan = element.value;
if (WebUtil.validateIPv4(modifiedUserVlan) != "") {
errorMsg = "Please provide a valid IP Address.";
element.focus();
break;
}
}
if (header[d].innerHTML == "SNMP Version") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var snmpVersion = element.value;
if (snmpVersion == "") {
errorMsg = "Please select snmp version.";
element.focus();
break;
}
}
if (header[d].innerHTML == "Security Name") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var SecurityName = element.value;
if (SecurityName == "" || SecurityName.match(" ")) {
errorMsg = "Please provide valid Security Name(without space).";
element.focus();
break;
}
}
if (header[d].innerHTML == "Engine ID") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var enginID = element.value;
if (enginID != "") {
if (enginID.length > 24 || enginID.length < 10) {
errorMsg = "SNMP engine ID should be between 5-12 octets long (10-24 hex chars. e.g. 000039e7000000a10a03cd42)";
element.focus();
break;
} else if ((enginID.length % 2) != 0) {
errorMsg = "Invalid SNMP engine ID. Some hex value provided in the engine ID doesn't complete an octet. An octet is 2 characters long.";
element.focus();
break;
} else if (enginID.match(engIdRegExp) == null) {
errorMsg = "SNMP engine ID may only contain hex characters";
element.focus();
break;
} else if ((parseInt(enginID.substring(0, 1), 16) & 0x08) != 0) {
errorMsg = "Invalid SNMP engine ID. Only enterprise engine ID format is supported. The first bit should be 0.";
element.focus();
break;
} else if (enginID.match(allZeroesRegExp) != null) {
errorMsg = "Invalid SNMP engine ID. Octet values cannot be all '00'H.";
element.focus();
break;
} else if (enginID.match(allOnesRegExp) != null) {
errorMsg = "Invalid SNMP engine ID. Octet values cannot be all 'ff'H.";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "UDP Port") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var udpPort = element.value;
if (udpPort != "") {
if (isNaN(udpPort) || parseInt(udpPort) > 65535 || parseInt(udpPort) < 1) {
errorMsg = "Please enter a valid UDP Port (1-65535)";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "Retry") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var retry = element.value;
if (retry != "") {
if (isNaN(retry)) {
errorMsg = "Please enter a valid Retry Count";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "Timeout") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var timeout = element.value;
if (timeout != "") {
if (isNaN(timeout)) {
errorMsg = "Please enter  a valid Timeout value (secs)";
element.focus();
break;
}
}
}
}
}
if (action == 'edit') {
var header = "";
var element = "";
var snmpVer = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "IP Address") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var modifiedUserVlan = element.value;
if (WebUtil.validateIPv4(modifiedUserVlan) != "") {
errorMsg = "Please provide a valid IP Address.";
element.focus();
break;
}
}
if (header[d].innerHTML == "SNMP Version") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
snmpVer = element.nodeValue;
}
if (header[d].innerHTML == "Security Name") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var SecurityName = element.value;
if (SecurityName == "" || SecurityName.match(" ")) {
errorMsg = "Please provide valid Security Name(without space).";
element.focus();
break;
}
}
if (header[d].innerHTML == "Engine ID" && snmpVer == 'SNMPv3') {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var enginID = element.value;
if (enginID != "") {
if (enginID.length > 24 || enginID.length < 10) {
errorMsg = "SNMP engine ID should be between 5-12 octets long (10-24 hex chars. e.g. 000039e7000000a10a03cd42)";
element.focus();
break;
} else if ((enginID.length % 2) != 0) {
errorMsg = "Invalid SNMP engine ID. Some hex value provided in the engine ID doesn't complete an octet. An octet is 2 characters long.";
element.focus();
break;
} else if (enginID.match(macRegExp) == null) {
errorMsg = "SNMP engine ID may only contain hex characters";
element.focus();
break;
} else if ((enginID(enginID.substring(0, 1), 16) & 0x08) != 0) {
errorMsg = "Invalid SNMP engine ID. Only enterprise engine ID format is supported. The first bit should be 0.";
element.focus();
break;
} else if (enginID.match(allZeroesRegExp) != null) {
errorMsg = "Invalid SNMP engine ID. Octet values cannot be all '00'H.";
element.focus();
break;
} else if (enginID.match(allOnesRegExp) != null) {
errorMsg = "Invalid SNMP engine ID. Octet values cannot be all 'ff'H.";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "UDP Port") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var udpPort = element.value;
if (udpPort != "") {
if (isNaN(udpPort) || parseInt(udpPort) > 65535 || parseInt(udpPort) < 1) {
errorMsg = "Please enter a valid UDP Port (1-65535)";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "Retry" && (snmpVer == 'SNMPv2c' || snmpVer == 'SNMPv3')) {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var retry = element.value;
if (retry != "") {
if (isNaN(retry)) {
errorMsg = "Please enter a valid Retry Count";
element.focus();
break;
}
}
}
if (header[d].innerHTML == "Timeout" && (snmpVer == 'SNMPv2c' || snmpVer == 'SNMPv3')) {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var timeout = element.value;
if (timeout != "") {
if (isNaN(timeout)) {
errorMsg = "Please enter  a valid Timeout value (secs)";
element.focus();
break;
}
}
}
}
}
}
if (tabName == 'rnpSnmpStringtable') {
if (action == 'add') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "String") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var communityStr = element.value;
if (communityStr.match(" ") || communityStr == "") {
errorMsg = "Please provide a valid Community string.";
element.focus();
break;
}
}
}
}
}
if (tabName == 'snmpUserTable') {
if (action == 'add') {
var header = "";
var element = "";
var nextHopSts = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "User") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var user = element.value;
if (user.match(" ") || user == "") {
errorMsg = "Please provide a valid SNMP User.";
element.focus();
break;
}
}
if (header[d].innerHTML == "Authentication Protocol") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var authProtocol = element.value;
var authProElement = element;
if (authProtocol != "") {
var authProSts = true;
}
}
if (header[d].innerHTML == "Authentication Password") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var authPass = element.value;
if (authProSts && authPass == "") {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
}
if (authPass != "") {
if ((authPass.length < 6)) {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
break;
} else if (authPass.match(/([^\\]["])/)) {
errorMsg = "Please prefix double quote with backslash";
element.focus();
break;
} else if (authPass.match(/([\\][^"])|[\\]$/)) {
errorMsg = "Trailing backslash is not allowed";
element.focus();
break;
} else if (authProtocol == "") {
errorMsg = "Please Select Authentication Protocol";
authProElement.focus();
break;
}
}
}
if (header[d].innerHTML == "Privacy Protocol") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var privacyProtocol = element.value;
var priProElement = element;
if (privacyProtocol != "") {
var priProSts = true;
}
}
if (header[d].innerHTML == "Privacy Password") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var privacyPass = element.value;
if (priProSts && privacyPass == "") {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
}
if (privacyPass != "") {
if ((privacyPass.length < 6)) {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
break;
} else if (privacyPass.match(/([^\\]["])/)) {
errorMsg = "Please prefix double quote with backslash";
element.focus();
break;
} else if (privacyPass.match(/([\\][^"])|[\\]$/)) {
errorMsg = "Trailing backslash is not allowed";
element.focus();
break;
}
if (privacyProtocol == "") {
errorMsg = "Please select Privacy Protocol";
priProElement.focus();
break;
}
}
}
}
}
if (action == 'edit') {
var header = "";
var element = "";
var nextHopSts = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "Authentication Protocol") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var authProtocol = element.value;
var authProElement = element;
if (authProtocol != "") {
var authProSts = true;
}
}
if (header[d].innerHTML == "Authentication Password") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var authPass = element.value;
if (authProSts && authPass == "") {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
}
if (authPass != "") {
if ((authPass.length < 6)) {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
break;
} else if (authPass.match(/([^\\]["])/)) {
errorMsg = "Please prefix double quote with backslash";
element.focus();
break;
} else if (authPass.match(/([\\][^"])|[\\]$/)) {
errorMsg = "Trailing backslash is not allowed";
element.focus();
break;
} else if (authProtocol == "") {
errorMsg = "Please Select Authentication Protocol";
authProElement.focus();
break;
}
}
}
if (header[d].innerHTML == "Privacy Protocol") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var privacyProtocol = element.value;
var priProElement = element;
if (privacyProtocol != "") {
var priProSts = true;
}
}
if (header[d].innerHTML == "Privacy Password") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var privacyPass = element.value;
if (priProSts && privacyPass == "") {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
}
if (privacyPass != "") {
if ((privacyPass.length < 6)) {
errorMsg = "Please, specify password(6 chars long)";
element.focus();
break;
} else if (privacyPass.match(/([^\\]["])/)) {
errorMsg = "Please prefix double quote with backslash";
element.focus();
break;
} else if (privacyPass.match(/([\\][^"])|[\\]$/)) {
errorMsg = "Trailing backslash is not allowed";
element.focus();
break;
}
if (privacyProtocol == "") {
errorMsg = "Please select Privacy Protocol";
priProElement.focus();
break;
}
}
}
}
}
}
if (tabName == 'rnpRevocationCheckTable') {
if (action == 'edit') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
var ocspResponderCertSts = false;
var methodSts = false;
if (header[d].innerHTML == "OCSP Responder Certificate") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var ocspResponderCert = element.value;
var ocspResponderCertElement = element;
if (ocspResponderCert != "none" && ocspResponderCertElement) {
ocspResponderCertSts = true;
}
}
if (header[d].innerHTML == "Method") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var method = element.value;
var methodKnob = element;
if (method != "none" && methodKnob) {
methodSts = true;
}
}
if (header[d].innerHTML == "OCSP URL") {
element = document.getElementById(tabName).getElementsByTagName("tr")[selectedRowindex].getElementsByTagName("td")[d].childNodes[0];
var ocspUrl = element.value;
ocspUrlElement = element;
}
if (ocspResponderCert == "none" && ocspResponderCertElement && methodSts == true) {
errorMsg = "Ocsp responder certificate can not be none as revocation check method is configured.";
ocspResponderCertSts = false;
break;
}
if ((ocspUrl == "" || ocspUrl == "none") && methodSts == true) {
errorMsg = "Ocsp Url can not be empty/none as revocation check method is configured.";
ocspUrlElement.focus();
methodSts = false;
break;
}
}
}
}
if (tabName == 'rnpUserVlanTable') {
var rnpuplinkVlanTableVal = document.getElementById('rnpUplinkVlanTable').getElementsByTagName("tr");
var rowLen = rnpuplinkVlanTableVal.length;
var head = rnpuplinkVlanTableVal[0].getElementsByTagName("th");
var uplinkVlanArr = [];
for (var r = 0; r < rowLen; r++) {
var td = rnpuplinkVlanTableVal[r].getElementsByTagName("td");
var tdLen = td.length;
for (var t = 0; t < tdLen; t++) {
if (head[t] && head[t].innerHTML == "VLAN ID") {
var ele = td[0].childNodes[0];
uplinkVlanArr.push(ele.nodeValue);
}
}
}
if (document.getElementById(newTable)) {
var row1 = document.getElementById(newTable).getElementsByTagName("tr");
var td1 = row1[1].getElementsByTagName("td");
var newVlanToAdd = td1[0].childNodes[0].value;
for (var m = 0; m < uplinkVlanArr.length; m++) {
if (uplinkVlanArr[m] == newVlanToAdd) {
errorMsg = "VLAN <" + newVlanToAdd + "> is a uplink VLAN, you cannot add this.";
break;
}
}
}
}
if (tabName == 'whitelistTable') {
if (action == 'add') {
var header = "";
var element = "";
header = vm[0].getElementsByTagName("th");
for (var d = 0; d < header.length; d++) {
if (header[d].innerHTML == "MAC Address") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var macAddr = element.value;
if (macAddr == "") {
errorMsg = "Please provide a valid MAC Address";
element.focus();
break;
} else if (macAddr != "" && !WebUtil.validateMacAddress(macAddr)) {
errorMsg = "Please provide a valid MAC Address";
element.focus();
break;
}
}
if (header[d].innerHTML == "Branch Config Group") {
element = document.getElementById(newTable).getElementsByTagName("tr")[1].getElementsByTagName("td")[d].childNodes[0];
var rnpName = element.value;
if (rnpName == "") {
errorMsg = "Please Select a Branch Config Group";
element.focus();
break;
}
}
}
}
}
return errorMsg;
}
this.changeWanHealthCheckTab = function (tab) {
if (tab === "wanTab") {
document.getElementById('wanTab').setAttribute('class', 'routeSpanClick');
document.getElementById('pbrTab').setAttribute('class', 'routeSpan');
document.getElementById('wanContent').style.display = "";
document.getElementById('pbrContent').style.display = "none";
}
if (tab === "pbrTab") {
document.getElementById('pbrContent').style.display = "";
document.getElementById('wanContent').style.display = "none";
document.getElementById('pbrTab').setAttribute('class', 'routeSpanClick');
document.getElementById('wanTab').setAttribute('class', 'routeSpan');
}
}
this.arraysIdentical = function (a, b) {
var i = a.length;
if (i != b.length) return false;
while (i--) {
if (a[i] !== b[i]) return false;
}
return true;
}
this.notInUserVlanList = function (vlan, uservlansArr) {
var notUserVlanList = false;
if (uservlansArr && uservlansArr.length > 0) {
var userExitingVlans = uservlansArr
} else {
var userExitingVlans = this.getUserVlan();
}
for (var j = 0; j < userExitingVlans.length; j++) {
if (userExitingVlans[j] == vlan) {
notUserVlanList = true;
break;
}
}
return notUserVlanList;
}
this.getUserVlan = function () {
var rnpUserVlanTableVal = document.getElementById('rnpUserVlanTable').getElementsByTagName("tr");
var rowLen = rnpUserVlanTableVal.length;
var head = rnpUserVlanTableVal[0].getElementsByTagName("th");
var userVlanArr = [];
for (var r = 0; r < rowLen; r++) {
var td = rnpUserVlanTableVal[r].getElementsByTagName("td");
var tdLen = td.length;
for (var t = 0; t < tdLen; t++) {
if (head[t] && head[t].innerHTML == "VLAN ID") {
var ele = td[t].childNodes[0];
userVlanArr.push(ele.nodeValue);
}
}
}
return userVlanArr;
}
this.ipToNumber = function (ip) {
var d = ip.split('.');
return ((((((+d[0]) * 256) + (+d[1])) * 256) + (+d[2])) * 256) + (+d[3]);
}
this.getSelectedPortsForInterface = function (id) {
var table = document.getElementById(id);
var trs = table.firstChild.childNodes;
var allSelectedPorts = [];
for (var i = 1; i < trs.length; i++) {
var ports = trs[i].childNodes[1].firstChild;
if (ports) {
allSelectedPorts = allSelectedPorts.concat(ports.nodeValue.split(","));
}
}
return allSelectedPorts;
}
this.checkDuplicatePort = function (list, value) {
for (var i = 0; i < list.length; i++) {
if (value == list[i])
return true;
}
return false;
}
this.validatePortsForInterface = function (selectedPortArr, portNo) {
var allSelectedPorts = RemoteNodeValidation.getSelectedPortsForInterface("portChannelTable");
var duplicatePorts = [];
for (var i = 0; i < selectedPortArr.length; i++) {
if (RemoteNodeValidation.checkDuplicatePort(allSelectedPorts, selectedPortArr[i])) {
duplicatePorts.push(selectedPortArr[i]);
}
}
if (duplicatePorts.length !== 0) {
if (duplicatePorts.length === 1)
return duplicatePorts + " Port is already assigned to another Port-Channel ID";
return duplicatePorts + " Ports are already assigned to another Port-Channel ID";
}
return false;
}
}
var RemoteNodeValidation = new remote_node_validation();
