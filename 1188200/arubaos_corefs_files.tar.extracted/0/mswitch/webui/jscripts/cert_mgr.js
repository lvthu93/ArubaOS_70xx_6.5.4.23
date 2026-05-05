function certUtil() {
this.certFormatColl = new Array("der", "pem", "pfx", "pkcs12", "pkcs7");
this.deleteCert = function(name, type) {
if(!confirm("Are you sure you want to delete certificate \""+name+"\"?")) return;
CertMgr.delCert(name, type);
CertMgr.showCertsGroupBy();
}
this.hideSelectBox = function(isHide) {
var selectColl = new Array("certType", "certFormat", "groupBy");
for(var i=0; i<selectColl.length; i++) {
var vm = document.getElementsByName(selectColl[i])[0];
vm.style.display = (isHide) ? "none" : "block";
}
}
this.showGeneral = function(name, type) {
this.hideSelectBox(true);
if(type=="CRL") {
var obj = CertMgr.getCrlCertGeneral(name, type);
} else {
var obj = CertMgr.getCertGeneral(name, type);
}
var vm  = document.getElementById("certDetail");
var str = "";
str = "<div style='padding:3px'>";
str += "<table width='375px' height='475px' class='datatable'><tbody>";
str += "<tr><td class='labelcell' align='right' height='5px'><input type='button' class='button' value=' X ' style='cursor:pointer' onClick='certUtil.hideCert()' /></td></tr>";
str += "<tr><td colspan='2' valign='top'>";
str += ConfigSwitchHeader.getCertDetailHeaderHTML("gen", name, type);
str += "<div id='tabcontentscontainer'>";
str += "<div class='containerheader'><h3>Certificate Information</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td colspan='2'><hr /></td></tr>";
str += "<tr><td colspan='2'><b>This certificate is intended for the following purpose(s):</b><br />";
if(type=="CRL") {
str += this.buildCrlStr(obj);
} else {
str += this.buildPurposeStr(obj.purpose);
}
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'>&nbsp;</td></tr>";
str += "<tr><td colspan='2'><hr /></td></tr>";
if(type!="CRL") {
str += "<tr><td><b>Issued to:</b></td><td>"+obj.subject.itCanName+"</td></tr>";
str += "<tr><td><b>Issued by:</b></td><td>"+obj.issuer.ibCanName+"</td></tr>";
str += "<tr><td><b>Valid From:</b></td><td>"+obj.dates.nbMonth+" "+obj.dates.nbDay+", "+obj.dates.nbYear+" <b>to</b> "+obj.dates.naMonth+" "+obj.dates.naDay+", "+obj.dates.naYear+"</td></tr>";
} else {
str += "<tr><td><b>Issued by:</b></td><td>";
str += "<ul>";
if(obj.crlIssuer) {
str += "<li type='disc'>Country :" + obj.crlIssuer[0] + "</li>";
str += "<li type='disc'>State :" + obj.crlIssuer[1] + "</li>";
str += "<li type='disc'>Company :" + obj.crlIssuer[2] + "</li>";
str += "<li type='disc'>Unit :" + obj.crlIssuer[3] + "</li>";
str += "<li type='disc'>Certificate :" + obj.crlIssuer[4] + "</li>";
}
str += "</ul>";
str += "</td></tr>";
str += "<tr><td><b>Last update:</b></td><td>" + obj.crlLastupdate + "</td></tr>";
str += "<tr><td><b>Next update:</b></td><td>" + obj.crlNextupdate + "</td></tr>";
}
str += "</tbody></table>";
str += "</td></tr>";
str += "<tr><td align='right'><input type='button' class='button' value=' OK ' style='cursor:pointer;width:75px' onClick='certUtil.hideCert()' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
vm.style.display = "block";
} else
return str;
}
this.buildIssueStr = function(obj, type) {
var str = "";
if(type == "issuer") {
str += (obj.ibCountry) ? "C="+obj.ibCountry+"\n" : "";
str += (obj.ibState) ? "ST="+obj.ibState+"\n" : "";
str += (obj.ibCity) ? "L="+obj.ibCity+"\n" : "";
str += (obj.ibOrganization) ? "O="+obj.ibOrganization+"\n" : "";
str += (obj.ibOrgSection) ? "OU="+obj.ibOrgSection+"\n" : "";
str += (obj.ibCanName) ? "CN="+obj.ibCanName+"\n" : "";
str += (obj.ibEmailAddr) ? "emailAddress="+obj.ibEmailAddr+"\n" : "";
} else if(type == "crlissuer") {
str += (obj[0]) ? "C="+obj[0]+"\n" : "";
str += (obj[1]) ? "ST="+obj[1]+"\n" : "";
str += (obj[2]) ? "O="+obj[2]+"\n" : "";
str += (obj[3]) ? "OU="+obj[3]+"\n" : "";
str += (obj[4]) ? "CN="+obj[4]+"\n" : "";
} else {
str += (obj.itCountry) ? "C="+obj.itCountry+"\n" : "";
str += (obj.itState) ? "ST="+obj.itState+"\n" : "";
str += (obj.itCity) ? "L="+obj.itCity+"\n" : "";
str += (obj.itOrganization) ? "O="+obj.itOrganization+"\n" : "";
str += (obj.itOrgSection) ? "OU="+obj.itOrgSection+"\n" : "";
str += (obj.itCanName) ? "CN="+obj.itCanName+"\n" : "";
str += (obj.itEmailAddr) ? "emailAddress="+obj.itEmailAddr+"\n" : "";
}
return str;
}
this.buildPurposeStr = function(obj) {
var str = "";
var dispStr = "";
str = "<ul>";
if(obj.anyPurpose.match("Yes")) {
str += "<li type='disc'>All issuance policies</li>";
if(obj.anyPurposeCa.match("Yes"))
str += "<li type='disc'>Ensures the identity of a remote computer</li>";
} else {
for(key in obj) {
if(key.match("nSslServer")) dispStr = "Netscape SSL Server";
else if(key.match("nSslServerCa")) dispStr = "Netscape SSL Server CA";
else if(key.match("sslClient")) dispStr = "SSL Client";
else if(key.match("sslClientCa")) dispStr = "SSL Client CA";
else if(key.match("sslServer")) dispStr = "SSL Server";
else if(key.match("sslServerCa")) dispStr = "SSL Server CA";
else if(key.match("smimeSigning")) dispStr = "S/MIME Signing";
else if(key.match("smimeSigningCa")) dispStr = "S/MIME Signing CA";
else if(key.match("smimeEncryption")) dispStr = "S/MIME Encryption";
else if(key.match("smimeEncryptionCa")) dispStr = "S/MIME Encryption CA";
else if(key.match("crlSigning")) dispStr = "CRL Signing";
else if(key.match("crlSigningCa")) dispStr = "CRL Signing CA";
else if(key.match("anyPurpose")) continue;
else if(key.match("anyPurposeCa")) continue;
else if(key.match("ocspHelper")) dispStr = "OCSP Helper";
else if(key.match("ocspHelperCa")) dispStr = "OCSP Helper CA";
if(obj[key].match("Yes")) {
str += "<li type='disc'>"+dispStr+"</li>";
}
}
}
str += "</ul>";
return str;
}
this.buildCrlStr = function(obj) {
var str = "";
var dispStr = "";
str = "<ul>";
if(obj) {
str += "<li type='disc'>CRL Number :" + obj.crlNumber + "</li>";
}
str += "</ul>";
return str;
}
this.showDetails = function(name, type) {
this.hideSelectBox(true);
this.certObj = new Object();
var vm = document.getElementById("certDetail");
var str = "";
if(type=="CRL") {
this.certCrlObj = CertMgr.getCrlCertDetail(name, type);
} else {
this.certObj = CertMgr.getCertDetail(name, type);
var nbDateTime = this.certObj.dates.nbMonth+" "+this.certObj.dates.nbDay+", ";
nbDateTime += this.certObj.dates.nbYear+" "+this.certObj.dates.nbHour+":";
nbDateTime += this.certObj.dates.nbMin+":"+this.certObj.dates.nbSec+" "+this.certObj.dates.nbType;
var naDateTime = this.certObj.dates.naMonth+" "+this.certObj.dates.naDay+", ";
naDateTime += this.certObj.dates.naYear+" "+this.certObj.dates.naHour+":";
naDateTime += this.certObj.dates.naMin+":"+this.certObj.dates.naSec+" "+this.certObj.dates.naType;
}
str = "<div style='padding:3px'>";
str += "<table width='375px' height='475px' class='datatable'><tbody>";
str += "<tr><td class='labelcell' align='right' height='5px'><input type='button' class='button' value=' X ' style='cursor:pointer' onClick='certUtil.hideCert()' /></td></tr>";
str += "<tr><td colspan='2' valign='top'>";
str += ConfigSwitchHeader.getCertDetailHeaderHTML("det", name, type);
str += "<div id='tabcontentscontainer'>";
str += "<div id='mainTable' style='overflow:auto;height:200px;padding:3px;border:1px solid black'>";
str += "<table class='datatable' width='95%'><tbody>";
str += "<th>Field</th><th>Value</th>";
if(type=="CRL") {
str += "<tr id='version' onClick='certUtil.showMoreDetail(\"version\", \""+this.certCrlObj.all.version+"\")'><td>Version</td><td>"+this.limitTxtLength(this.certCrlObj.all.version)+"</td></tr>";
str += "<tr id='serial' onClick='certUtil.showMoreDetail(\"serial\", \""+this.certCrlObj.crlNumber+"\")'><td>Serial Number</td><td>"+this.limitTxtLength(this.certCrlObj.crlNumber)+"</td></tr>";
str += "<tr id='signAlgorithm' onClick='certUtil.showMoreDetail(\"signAlgorithm\", \""+this.certCrlObj.all.salgorithm+"\")'>";
str += "<td>Signature Algorithm</td><td>"+this.limitTxtLength(this.certCrlObj.all.salgorithm)+"</td></tr>";
str += "<tr id='crlissuer' onClick='certUtil.showMoreDetail(\"crlissuer\", \"\")'><td>Issuer</td><td>"+this.limitTxtLength(this.certCrlObj.crlIssuer[2])+"</td></tr>";
str += "<tr id='validFrom' onClick='certUtil.showMoreDetail(\"validFrom\", \""+this.certCrlObj.crlLastupdate+"\")'><td>Valid from</td><td>"+this.limitTxtLength(this.certCrlObj.crlLastupdate)+"</td></tr>";
str += "<tr id='validTo' onClick='certUtil.showMoreDetail(\"validTo\", \""+this.certCrlObj.crlNextupdate+"\")'><td>Valid to</td><td>"+this.limitTxtLength(this.certCrlObj.crlNextupdate)+"</td></tr>";
str += (this.certCrlObj.all.key) ? "<tr id='akid' onClick='certUtil.showMoreDetail(\"akid\", \""+this.certCrlObj.all.key+"\")'><td>Authority Key Identifier</td><td>"+this.limitTxtLength("KeyID="+this.certCrlObj.all.key)+"</td></tr>" : "";
str += (this.certCrlObj.fprint) ? "<tr id='thumb' onClick='certUtil.showMoreDetail(\"thumb\", \""+this.certCrlObj.fprint+"\")'><td>Thumbprint</td><td>"+this.limitTxtLength(this.certCrlObj.fprint)+"</td></tr>" : "";
} else {
str += "<tr id='version' onClick='certUtil.showMoreDetail(\"version\", \""+this.certObj.all.version+"\")'><td>Version</td><td>"+this.limitTxtLength(this.certObj.all.version)+"</td></tr>";
str += "<tr id='serial' onClick='certUtil.showMoreDetail(\"serial\", \""+this.certObj.cert.serial+"\")'><td>Serial Number</td><td>"+this.limitTxtLength(this.certObj.cert.serial)+"</td></tr>";
str += "<tr id='signAlgorithm' onClick='certUtil.showMoreDetail(\"signAlgorithm\", \""+this.certObj.all.signatureAlgorithm+"\")'>";
str += "<td>Signature Algorithm</td><td>"+this.limitTxtLength(this.certObj.all.signatureAlgorithm)+"</td></tr>";
str += "<tr id='issuer' onClick='certUtil.showMoreDetail(\"issuer\", \"\")'><td>Issuer</td><td>"+this.limitTxtLength(this.certObj.issuer.ibCanName)+"</td></tr>";
str += "<tr id='validFrom' onClick='certUtil.showMoreDetail(\"validFrom\", \""+nbDateTime+"\")'><td>Valid from</td><td>"+this.limitTxtLength(nbDateTime)+"</td></tr>";
str += "<tr id='validTo' onClick='certUtil.showMoreDetail(\"validTo\", \""+naDateTime+"\")'><td>Valid to</td><td>"+this.limitTxtLength(naDateTime)+"</td></tr>";
str += "<tr id='subject' onClick='certUtil.showMoreDetail(\"subject\", \"\")'><td>Subject</td><td>"+this.limitTxtLength(this.certObj.subject.itCanName)+"</td></tr>";
str += "<tr id='pubkey' onClick='certUtil.showMoreDetail(\"pubkey\", \"\")'><td>Public Key</td><td>"+this.limitTxtLength(this.certObj.all.pubkeyAlgorithm+" "+this.certObj.all.pubkeyBits)+"</td></tr>";
str += (this.certObj.all.subjectKeyIdentifier) ? "<tr id='subkeyId' onClick='certUtil.showMoreDetail(\"subkeyId\", \""+this.certObj.all.subjectKeyIdentifier+"\")'><td>Subject Key Identifier</td><td>"+this.limitTxtLength(this.certObj.all.subjectKeyIdentifier)+"</td></tr>" : "";
str += (this.certObj.all.cdlList.length) ? "<tr id='cdl' onClick='certUtil.showMoreDetail(\"cdl\")'><td>CRL Distribution Points</td><td>"+this.limitTxtLength(this.certObj.all.cdlList[0])+"</td></tr>" : "";
str += (this.certObj.all.akiKeyId) ? "<tr id='akid' onClick='certUtil.showMoreDetail(\"akid\", \""+this.certObj.all.akiKeyId+"\")'><td>Authority Key Identifier</td><td>"+this.limitTxtLength("KeyID="+this.certObj.all.akiKeyId)+"</td></tr>" : "";
str += (this.certObj.all.keyUsage) ? "<tr id='keyUsage' onClick='certUtil.showMoreDetail(\"keyUsage\", \""+this.certObj.all.keyUsage+"\")'><td>Key Usage</td><td>"+this.limitTxtLength(this.certObj.all.keyUsage)+"</td></tr>" : "";
str += (this.certObj.all.enhancedKeyUsage) ? "<tr id='enKeyUsage' onClick='certUtil.showMoreDetail(\"enKeyUsage\", \""+this.certObj.all.enhancedKeyUsage+"\")'><td>Enhanced Key Usage</td><td>"+this.limitTxtLength(this.certObj.all.enhancedKeyUsage)+"</td></tr>" : "";
str += (this.certObj.fprint.fingerprintAlg) ? "<tr id='thumbAlgo' onClick='certUtil.showMoreDetail(\"thumbAlgo\", \""+this.certObj.fprint.fingerprintAlg+"\")'><td>Thumbprint Algorithm</td><td>"+this.limitTxtLength(this.certObj.fprint.fingerprintAlg)+"</td></tr>" : "";
str += (this.certObj.fprint.fingerprint) ? "<tr id='thumb' onClick='certUtil.showMoreDetail(\"thumb\", \""+this.certObj.fprint.fingerprint+"\")'><td>Thumbprint</td><td>"+this.limitTxtLength(this.certObj.fprint.fingerprint)+"</td></tr>" : "";
}
str += "</tbody></table>";
str += "</div><br />";
str += "<textarea name='detailArea' rows='10' cols='45' readonly='true' style='font-size:11px;border:1px solid black'></textarea>";
str += "</div>";
str += "</td></tr>";
str += "<tr><td align='right'><input type='button' class='button' value=' OK ' style='cursor:pointer;width:75px' onClick='certUtil.hideCert()' /></td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = str;
vm.style.display = "block";
}
else return str;
}
this.cleanbgColor = function() {
var trIdColl = new Array("version", "serial", "signAlgorithm", "issuer", "validFrom", "validTo", "subject", "pubkey", "subkeyId", "cdl", "akid", "keyUsage", "enKeyUsage", "thumbAlgo", "thumb");
for(var i=0; i<trIdColl.length; i++) {
var vm = document.getElementById(trIdColl[i]);
if(vm) vm.style.backgroundColor = 'white';
}
}
this.showMoreDetail = function(type, oText) {
this.cleanbgColor();
var vm = document.getElementsByName("detailArea")[0];
var cObj = certUtil.certObj;
var trVm = document.getElementById(type);
trVm.style.backgroundColor = "#ddd";
switch(type) {
case "version":
case "serial":
case "signAlgorithm":
case "validFrom":
case "validTo":
case "subkeyId":
case "akid":
case "keyUsage":
case "enKeyUsage":
case "thumbAlgo":
case "thumb":
vm.value = JsspCore.trim(oText);
break;
case "issuer":
vm.value = certUtil.buildIssueStr(cObj.issuer, 'issuer');
break;
case "crlissuer":
vm.value = certUtil.buildIssueStr(this.certCrlObj.crlIssuer, 'crlissuer');
break;
case "subject":
vm.value = certUtil.buildIssueStr(cObj.subject);
break;
case "pubkey":
var str = "";
for(var i=0; i<cObj.all.publicKey.length; i++) {
str += JsspCore.trim(cObj.all.publicKey[i]);
str += (i<cObj.all.publicKey.length) ? "\n" : "";
}
vm.value = str;
break
case "cdl":
var str = "";
for(var i=0; i<cObj.all.cdlList.length; i++) {
str += JsspCore.trim(cObj.all.cdlList[i]);
str += (i<cObj.all.publicKey.length) ? "\n" : "";
}
vm.value = str;
break;
}
}
this.hideCert = function() {
this.hideSelectBox(false);
var vm = document.getElementById("certDetail");
vm.style.display = 'none';
}
this.limitTxtLength = function(input) {
var MAX_LEN = 32;
if(input && input.length > MAX_LEN)
return input.substring(0, MAX_LEN)+"...";
else
return input;
}
this.cleanup = function(certName, certFilename_div, certPassphrase, rcertPassphrase, certType, cNameStatus, certFormat) {
var vm1 = document.getElementsByName(certName)[0];
var vm2 = document.getElementsByName(certFilename_div)[0];
var vm3 = document.getElementsByName(certPassphrase)[0];
var vm4 = document.getElementsByName(rcertPassphrase)[0];
var vm5 = document.getElementsByName(certType)[0];
var vm6 = document.getElementById(cNameStatus);
var vm7 = document.getElementsByName(certFormat)[0];
vm1.value = "";
vm2.innerHTML = vm2.innerHTML;
vm3.value = "";
vm4.value = "";
vm5.selectedIndex = 5;
vm6.style.display = 'none';
vm7.selectedIndex = 0;
}
this.popCertNames = function(id, certId, resId) {
var vm = document.getElementsByName(id)[0];
CertMgr.getCertObj(vm.options[vm.selectedIndex].value);
if(certId && resId) {
this.showCertStatus(certId, resId);
}
}
this.showCertStatus = function(certId, resId) {
this.cleanResult();
var certName = document.getElementsByName(certId)[0];
var certType = document.getElementsByName("certType")[0];
var certFilename = document.getElementsByName("certFilename")[0];
var submit = document.getElementsByName("submitBtn")[0];
var res = document.getElementById(resId);
var isExist = CertMgr.isCertNameExist(certName.value, certType.value);
res.style.display = "block";
submit.disabled = true;
if(certName.value.length <= 0) {
res.innerHTML = "";
res.style.display = "none";
} else if(!isExist) {
res.innerHTML = "";
if(certFilename.value.length && JsspCore.trim(certFilename.value))
submit.disabled = false;
} else {
res.innerHTML = "<font color='red'><b>Name already exists for \""+certType.options[certType.selectedIndex].text+"\" Certificate Type</b></font>";
}
}
this.extractFilename = function(fullPath) {
var fileExp = /(.*)[\/\\]([^\/\\]+\.\w+)$/;
var fileObj = fullPath.match(fileExp);
return fileObj;
}
this.popExtension = function() {
var filepath = document.getElementsByName("certFilename")[0];
var m = this.extractFilename(filepath.value);
var filename = (m) ? m[2] : ".";
var fileObj  = filename.split(".");
var extension = fileObj[(fileObj.length-1)];
if(extension.match("pem"))
extension = "cer";
this.buildCertFormatMenu(extension);
this.showCertStatus("certName", "cNameStatus");
}
this.cleanResult = function() {
var vm = document.getElementById("result");
if(vm) {
vm.innerHTML = "";
vm.style.display = "none";
}
}
this.buildCertFormatMenu = function(selectedValue) {
var vm = document.getElementsByName("certFormat")[0];
vm.options.length = 0;
for(var i=0; i<this.certFormatColl.length; i=i+1) {
var isSelected=false;
if(selectedValue!=null)
{
isSelected= selectedValue.toLowerCase().match(this.certFormatColl[i].toLowerCase());
}
vm.options[i]= new Option(this.certFormatColl[(i)].toUpperCase(), this.certFormatColl[(i)].toLowerCase(), false, isSelected ? true : false);
}
}
this.validateUploadForm = function() {
var flag = true;
var inputExp  = /^([a-zA-Z0-9_\.\-])+$/;
var certName = document.getElementsByName("certName")[0];
var certFullpath = document.getElementsByName("certFilename")[0];
var pPhrase = document.getElementsByName("certPassphrase")[0];
var rpPhrase = document.getElementsByName("rcertPassphrase")[0];
var certFileObj  = this.extractFilename(certFullpath.value);
var showVer = WebUtil.getShowVersion();
var errStr = "";
if(!inputExp.test(certName.value)) {
errStr += "\nInvalid Input for Certificate Name.";
flag = false;
}
if(certFileObj && !inputExp.test(certFileObj[2])) {
errStr += "\nInvalid Input for Certificate File Name.";
flag = false;
}
if(pPhrase.value != rpPhrase.value) {
errStr += "\nPassPhrase do not match.";
flag = false;
}
if(flag) {
if((flag = (showVer.model != ""))) {
errStr = "";
}
}
if(!flag) {
if(errStr.length > 0)
alert(errStr);
}
return flag;
}
}
certUtil = new certUtil();
function certCsrMgr() {
this.inputColl = new Array("keyLength", "commonName", "cCode", "stateCode", "city", "organization", "unit", "emailAddr");
this.usStateCode = new Array("AK", "AL", "AR", "AS", "AZ", "CA", "CO", "CT", "DC", "DE", "FL", "FM", "GA", "GU", "HI", "IA", "ID", "IL", "IN", "KS", "KY", "LA", "MA", "MD", "ME", "MH", "MI", "MN", "MO", "MP", "MS", "MT", "NC", "ND", "NE", "NH", "NJ", "NM", "NV", "NY", "OH", "OK", "OR", "PA", "PR", "PW", "RI", "SC", "SD", "TN", "TX", "UT", "VA", "VI", "VT", "WA", "WI", "WV", "WY");
this.usStateList = new Array("Alaska", "Alabama", "Arkansas", "American Samoa", "Arizona", "California", "Colorado", "Connecticut", "D.C.", "Delaware", "Florida", "Micronesia", "Georgia", "Guam", "Hawaii", "Iowa", "Idaho", "Illinois", "Indiana", "Kansas", "Kentucky", "Louisiana", "Massachusetts", "Maryland", "Maine", "Marshall Islands", "Michigan", "Minnesota", "Missouri", "Marianas", "Mississippi", "Montana", "North Carolina", "North Dakota", "Nebraska", "New Hampshire", "New Jersey", "New Mexico", "Nevada", "New York", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Puerto Rico", "Palau", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Virginia", "Virgin Islands", "Vermont", "Washington", "Wisconsin", "West Virginia", "Wyoming");
this.caStateCode = new Array("AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT");
this.caStateList = new Array("Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Northwest Territories", "Nunavut", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan", "Yukon Territory");
this.refresher = null;
this.popStateCode = function() {
var cCode = document.getElementsByName("cCode")[0];
var vm  = document.getElementById("stateDiv");
var str = "";
switch(cCode.value.toLowerCase()) {
case "us":
str = "<select name='stateCode'>";
for(var i=0; i<this.usStateCode.length; i++) {
str += "<option value='"+this.usStateCode[i]+"' ";
str += (this.usStateCode[i] == "CA") ? "selected" : "";
str += ">"+this.usStateList[i]+"</option>";
}
str += "</select>";
break;
default:
str = "<input type='text' name='stateCode' />";
break;
}
vm.innerHTML = str;
}
this.hideSelectBox = function(isHide) {
var selArray = new Array("keyLength", "cCode", "stateCode");
for(var i=0; i<selArray.length; i++) {
var vm = document.getElementsByName(selArray[i])[0];
vm.style.display = (isHide && vm.type=="select-one") ? "none" : "block";
}
}
this.buildForm = function() {
var isFifsBuild = false,
keyLengthArray = [];
WebUtil.getFipsMode();
isFifsBuild = WebUtil.fipsBuild;
keyLengthArray = isFifsBuild ? ["2048", "4096"] : ["1024", "2048", "4096"];
keyLengthArray.sort();
var str = "";
str = "<div class='containerheader'><h3>CSR Information</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>CSR Type</td>";
str += "<td><select name='csrtype' onChange='certCsrMgr.onChangeCSR()'>";
str += "<option value='rsa'>rsa</option>";
str += "<option value='ec'>ec</option>";
str += "</select></td></tr>";
str += "<tr id='key_length_tr'><td class='labelcell'>Key Length</td>";
str += "<td><select name='keyLength'>";
for(var i=0; i<keyLengthArray.length; i++)
str += "<option value='"+keyLengthArray[i]+"'>"+keyLengthArray[i]+"</option>";
str += "</select></td></tr>";
str += "<tr id='curve_name_tr'  style='display:none;'><td class='labelcell'>Curve Name</td><td>";
str += "<select name='curveName'>\
<option value=\"secp256r1\">secp256r1</option>\
<option value=\"secp384r1\">secp384r1</option>\
</select>\
";
str += "&nbsp<span style='color:#777777;'>Enter Key Length for Curve Name for DSA(secp256r1 orsecp384r1)</span>";
str += "</td></tr>";
str += "<tr><td class='labelcell' title='Enter Common Name, eg, www.yourcompany.com'>Common Name</td><td><input type='text' name='commonName' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter Country, eg, US'>Country</td><td><input type='text' name='cCode' maxlength='2' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter State/Provice, eg, California'>State/Province</td><td><input type='text' name='stateCode' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter City, eg, San Jose'>City</td><td><input type='text' name='city' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter organization, eg, Your Company Inc'>Organization</td><td><input type='text' name='organization' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter organization unit, eg, section'>Unit</td><td><input type='text' name='unit' /></td></tr>";
str += "<tr><td class='labelcell' title='Enter Email Address, eg, user@domain.com'>Email Address</td><td><input type='text' name='emailAddr' /></td></tr>";
str += "<tr><td>&nbsp;</td><td><input type='button' class='button' value=' Generate New ' onClick='certCsrMgr.onGenerateCsr()' />&nbsp;";
str += "<input type='button' class='button' value=' Reset ' onClick='certCsrMgr.show()' />&nbsp;";
str += "<input type='button' class='button' value=' View Current ' onClick='certCsrMgr.showCsr()' /></td></tr>";
str += "</tbody></table>";
return str;
}
this.onChangeCSR = function() {
var crs_type = document.getElementsByName('csrtype')[0].value;
if(crs_type=='ec') {
document.getElementById('key_length_tr').style.display='none';
document.getElementById('curve_name_tr').style.display='';
} else {
document.getElementById('key_length_tr').style.display='';
document.getElementById('curve_name_tr').style.display='none';
}
}
this.onGenerateCsr = function() {
var emailExp  = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
var inputExp  = /^([a-zA-Z0-9_\:\.\-\*\ ])+$/;
var inputOrgExp  = /^([a-zA-Z0-9_\:\.\,\-\*\ ])+$/;
var inputKey = "";
var cmd = "";
var crs_type = document.getElementsByName('csrtype')[0].value;
if(crs_type=='ec') {
this.inputColl[0]="curveName";
var bCmd = "exit $ crypto pki csr ec ";
} else {
var bCmd = "exit $ crypto pki csr rsa ";
}
for(var i=0; i<this.inputColl.length; i++) {
var vm = document.getElementsByName(this.inputColl[i])[0];
var dispErrStr = "";
if(this.inputColl[i].match("keyLength")) dispErrStr = "Key Length";
else if(this.inputColl[i].match("curveName")) dispErrStr = "Curve Name";
else if(this.inputColl[i].match("commonName")) dispErrStr = "Common Name";
else if(this.inputColl[i].match("cCode")) dispErrStr = "Country Name";
else if(this.inputColl[i].match("stateCode")) dispErrStr = "State";
else if(this.inputColl[i].match("city")) dispErrStr = "City";
else if(this.inputColl[i].match("organization")) dispErrStr = "Organization";
else if(this.inputColl[i].match("unit")) dispErrStr = "Organization Unit";
else if(this.inputColl[i].match("emailAddr")) dispErrStr = "Email Address";
else ;
if(!JsspCore.trim(vm.value)) {
alert(dispErrStr+ " cannot be empty.");
vm.select();
return;
}
if(this.inputColl[i].match("cCode") && !vm.value.match(new RegExp(/^[a-zA-Z]{2}$/))) {
alert("Invalid Input for "+dispErrStr+", must be 2 characters long");
vm.select();
return;
}
if(this.inputColl[i].match("organization") && !inputOrgExp.test(vm.value)) {
alert("Invalid Character(s) Input for "+dispErrStr+ ".\nAccepted Special Characters include: period, underscore, whitespace, asterisk ,comma and dash.");
vm.select();
return;
}
if(!this.inputColl[i].match("emailAddr") && !this.inputColl[i].match("organization") && !inputExp.test(vm.value)) {
alert("Invalid Character(s) Input for "+dispErrStr+ ".\nAccepted Special Characters include: period, underscore, whitespace, asterisk and dash.");
vm.select();
return;
}
if(this.inputColl[i].match("emailAddr")) {
if(!emailExp.test(vm.value)) {
alert("Invalid Input for "+dispErrStr);
vm.select();
return;
}
}
if(inputKey=="") {
if(crs_type=='ec') {
inputKey = "curveName";
cmd = "curve_name " + vm.value;
} else {
inputKey = "keyLength";
cmd = "key_len "+vm.value;
}
}
if(this.inputColl[i].match(inputKey)) bCmd += cmd;
else if(this.inputColl[i].match("commonName")) bCmd += " common_name \"" + vm.value + "\"";
else if(this.inputColl[i].match("cCode")) bCmd += " country "+vm.value;
else if(this.inputColl[i].match("stateCode")) bCmd += " state_or_province \"" + vm.value + "\"";
else if(this.inputColl[i].match("city")) bCmd += " city \"" + vm.value + "\"";
else if(this.inputColl[i].match("organization")) bCmd += " organization \"" + vm.value + "\"";
else if(this.inputColl[i].match("unit")) bCmd += " unit \"" + vm.value + "\"";
else if(this.inputColl[i].match("emailAddr")) bCmd += " email \"" + vm.value + "\"";
}
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+bCmd);
var vm = document.getElementById("result");
var msg = "";
msg = "<img src='/images/busy.gif' border='0' align='absmiddle'>&nbsp;Please Wait...";
if(vm) {
vm.innerHTML = msg;
vm.style.display = "block";
}
this.chButtonState(true);
this.waitCsrGeneration();
}
this.chButtonState = function(flag) {
var inputs = document.getElementsByTagName("input");
for(var i=0; i<inputs.length; i++) {
var vm = inputs[i]
if(vm.type == "button") {
vm.disabled = flag;
}
}
return;
}
this.waitCsrGeneration = function(ix) {
var index = (ix == null) ? 0 : ix;
var csr_o = this.getCsrObj();
if(index >= 120 || csr_o != null) {
clearTimeout(this.refresher);
msg = "<font color='blue'>CSR is Successfully generated.</font>";
this.show(msg);
} else {
this.refresher = setTimeout("certCsrMgr.waitCsrGeneration("+(index+1)+")", 5000);
}
}
this.showCsr = function() {
this.hideSelectBox(true);
var obj = this.getCsrObj();
if(obj == null) {
this.hideCsr();
return;
}
var vm  = document.getElementById("ViewCSR");
var str = "";
str = "<div style='padding:3px'>";
str += "<table width='350px' height='250px' class='datatable'><tbody>";
str += "<tr><td class='labelcell' align='right' height='5px'><input type='button' class='button' value=' X ' style='cursor:pointer' onClick='certCsrMgr.hideCsr()' /></td></tr>";
str += "<tr><td colspan='2' valign='top'>";
str += "<div class='containerheader'><h3>CSR Information</h3></div>";
str += "<table class='datatable'><tbody>";
str += "<tr><td class='labelcell'>Subject</td></tr>";
str += "<tr><td>C="+obj.detail.c+"</td></tr>";
str += "<tr><td>L="+obj.detail.l+"</td></tr>";
str += "<tr><td>O="+obj.detail.o+"</td></tr>";
str += "<tr><td>OU="+obj.detail.ou+"</td></tr>";
str += "<tr><td>CN="+obj.detail.cn+"</td></tr>";
str += "<tr><td>emailAddress="+obj.detail.emailAddr+"</td></tr>";
str += "<tr><td>&nbsp;</td></tr>";
str += "<tr><td>";
str += "<textarea name='genCsrView' rows='15' cols='75' readonly='true'>";
for(var i=0; i<obj.detail.csr.length; i++) {
str += obj.detail.csr[i];
str += (i < obj.detail.csr.length) ? "\n" : "";
}
str += "</textarea>";
str += "</td></tr>";
str += "</tbody></table><br />";
str += "</td></tr>";
str += "<tr><td align='right'><input type='button' class='button' value=' OK ' style='cursor:pointer;width:75px' onClick='certCsrMgr.hideCsr()' /></td></tr>";
str += "</tbody></table>";
if(vm) {
vm.innerHTML = str;
vm.style.display = "block";
} else
return str;
}
this.hideCsr = function() {
this.hideSelectBox(false);
var vm = document.getElementById("ViewCSR");
if(vm) vm.style.display = "none";
}
this.getCsrNode = function() {
var cmd = "show crypto pki csr";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : "";
if(dataNode && WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return null;
}
return dataNode;
}
this.getCsrObj = function() {
var node = this.getCsrNode();
if(node == null)
return node;
if(node){
var rows = node.getElementsByTagName("data");
var obj  = new Object();
obj.info = CertMgr.parseCertAll(node);
obj.detail = this.parseCertSection(node);
return obj;
}
}
this.parseCertSection = function(node) {
var rows  = node.getElementsByTagName("data");
var certFlag  = false;
var obj  = new Object();
obj.csr  = new Array();
for(var i=0; i<rows.length; i++) {
var str = rows[i].hasChildNodes() ? rows[i].firstChild.nodeValue : "";
if(str.match(new RegExp("Subject: (.*)"))) {
var valStr = RegExp.$1;
var org = "";
if(valStr.match(new RegExp("(.*)O=(.*), OU=(.*)"))){
org = RegExp.$2;
}
var valArray = valStr.split(",");
for(var j=0; j<valArray.length; j++) {
if(valArray[j].match(new RegExp("C=(.*)"))) obj.c = RegExp.$1;
else if(valArray[j].match(new RegExp("ST=(.*)"))) obj.st = RegExp.$1;
else if(valArray[j].match(new RegExp("L=(.*)"))) obj.l = RegExp.$1;
else if(valArray[j].match(new RegExp("OU=(.*)"))) obj.ou = RegExp.$1;
else if(valArray[j].match(new RegExp("CN=(.*)\/emailAddress=(.*)"))) {
obj.cn = RegExp.$1;
obj.emailAddr = RegExp.$2;
}
}
obj.o = org;
} else if(str.match("BEGIN CERTIFICATE REQUEST") || certFlag) {
certFlag = true;
obj.csr[obj.csr.length] = str;
} else if(str.match("END CERTIFICATE REQUEST") && certFlag) {
certFlag = false;
obj.csr[obj.csr.length] = str;
} else ;
}
return obj;
}
this.show = function(errMsg) {
var vm = WebUtil.show("displayArea", true);
var str = "";
str += "<div id='ViewCSR' style='display:none'></div>";
str += "<h2 class='sectiontitle' align='left'><em>Management > Certificates > </em> CSR</h2>";
str += ConfigSwitchHeader.getCertificateHeaderHTML("csr");
str += "<div id='tabcontentscontainer' class='genericcontainer'>";
str += this.buildForm();
str += "<br /><div id='result'></div>";
str += "</div>";
vm.innerHTML = str;
if(errMsg) {
var resVm = document.getElementById("result");
resVm.innerHTML = errMsg;
}
WebUtil.sortOptions(document.getElementsByName("keyLength")[0]);
}
}
certCsrMgr = new certCsrMgr();
function CertInfo(name, type, filename, reference, expired) {
this.name      = name;
this.type      = type;
this.filename  = filename;
this.reference = reference;
this.expired   = expired;
}
function CertMgr() {
this.cList = new Array();
this.getCertNode = function(certType, certCmd) {
var cmd = "show crypto-local pki ";
cmd += (certType) ? certType : "";
cmd += (certCmd) ? " " + certCmd : "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
if( WebUtil.isError(dataNode)!="not logged on"){
alert(WebUtil.isError(dataNode));
return;
}
}
return dataNode;
}
this.getCertObj = function(certType, isReInit) {
if(isReInit)
this.cList = new Array();
var dataNode = this.getCertNode(certType);
if(!dataNode)
return;
var row = dataNode.getElementsByTagName("r");
for(var i=0; i<row.length; i++) {
var subRow = row[i].getElementsByTagName("c");
var cName = subRow[0].hasChildNodes() ? subRow[0].childNodes[0].nodeValue : "";
var cFilename = subRow[1].hasChildNodes() ? subRow[1].childNodes[0].nodeValue : "";
var cReference = subRow[2].hasChildNodes() ? subRow[2].childNodes[0].nodeValue : "";
var cExpired   = subRow[3].hasChildNodes() ? subRow[3].childNodes[0].nodeValue : "";
this.cList[cName.toLowerCase()+"_"+certType] = new CertInfo(cName, certType, cFilename, cReference, cExpired);
}
}
this.getAllCerts = function() {
this.cList = new Array();
var lcType = new Array("PublicCert", "ServerCert", "TrustedCA", "IntermediateCA",
"CRL", "OCSPSignerCert", "OCSPResponderCert");
for(var i=0; i<lcType.length; i++) {
this.getCertObj(lcType[i]);
}
}
this.showCertsGroupBy = function() {
var type = document.getElementsByName("groupBy")[0];
if(type.value == "all")
this.getAllCerts();
else
this.getCertObj(type.value, true);
this.showCertSummary("certListSummary", type.value);
}
this.showCertSummary = function(divId, selType) {
var certTypeArray = new Array("all", "None", "PublicCert", "Public Cert",
"ServerCert", "Server Cert", "TrustedCA", "Trusted CA", "IntermediateCA", "Intermediate CA",
"CRL", "CRL", "OCSPSignerCert", "OCSP Signer Cert",
"OCSPResponderCert", "OCSP Responder Cert");
var counter = 0;
var vm  = document.getElementById(divId);
var str = "";
str = "<div class='genericcontainer'>";
str += "<table class='datatable zebrastrip'><tbody>";
str += "<tr><td class='labelcell' align='right'>Group By:</td><td class='labelcell' colspan='5'>";
str += "<select name='groupBy' onChange='CertMgr.showCertsGroupBy()'>";
for(var i=0; i<certTypeArray.length; i+=2) {
var isSelected = (selType && certTypeArray[i] == selType) ? "selected" : "";
str += "<option value='"+certTypeArray[i]+"' "+isSelected+">"+certTypeArray[(i+1)]+"</option>";
}
str += "</select></td></tr>";
str += "<th>Name</th><th>Type</th><th>Filename</th><th>Reference</th><th>Expired</th><th>Actions</th>";
for(key in this.cList) {
counter++;
str += "<tr><td>"+this.cList[key].name+"</td><td>"+this.cList[key].type+"</td>";
str += "<td>"+this.cList[key].filename+"</td><td>"+this.cList[key].reference+"</td><td>"+this.cList[key].expired+"</td>";
str += "<td><input type='button' class='button' value=' View ' onClick='certUtil.showGeneral(\""+this.cList[key].name+"\", \""+this.cList[key].type+"\")' />&nbsp;";
str += "<input type='button' class='button' value=' Delete ' onClick='certUtil.deleteCert(\""+this.cList[key].name+"\", \""+this.cList[key].type+"\")' /></td></tr>";
}
if(counter == 0)
str += "<tr><td colspan='6'>None found.</td></tr>";
str += "</tbody></table>";
str += "</div>";
if(vm) {
vm.innerHTML = "";
vm.innerHTML = str;
WebUtil.sortOptions(document.getElementsByName("groupBy")[0]);
}
else return str;
}
this.delCert = function(certName, certType) {
var cmd = "no crypto-local pki "+certType+" "+certName;
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
}
this.isCertNameExist = function(certName, certType) {
var flag = false;
if(certName == "") ;
else
if(this.cList[certName.toLowerCase()+"_"+certType]) flag = true;
return flag;
}
this.getCertGeneral = function(name, type) {
var obj = new Object();
var xPurposeCmd = name + " purpose";
var xIssuerCmd = name + " issuer";
var xSubjectCmd = name + " subject";
var xDatesCmd  = name + " dates";
var xPurposeNode = this.getCertNode(type, xPurposeCmd);
var xIssuerNode = this.getCertNode(type, xIssuerCmd);
var xSubjectNode = this.getCertNode(type, xSubjectCmd);
var xDatesNode   = this.getCertNode(type, xDatesCmd);
obj.purpose = this.parseCertPurpose(xPurposeNode);
obj.issuer = this.parseCertIssuer(xIssuerNode);
obj.subject = this.parseCertSubject(xSubjectNode);
obj.dates = this.parseCertDates(xDatesNode);
return obj;
}
this.getCrlCertGeneral = function(name, type) {
var obj = new Object();
var crlNumberCmd = name + " crlnumber";
var crlIssuerCmd = name + " issuer";
var crlLastupdateCmd = name + " lastupdate";
var crlNextupdateCmd  = name + " nextupdate";
var xCrlNumber = this.getCertNode(type, crlNumberCmd);
var xIssuerNode = this.getCertNode(type, crlIssuerCmd);
var xLastUpdated = this.getCertNode(type, crlLastupdateCmd);
var xNextUpdated = this.getCertNode(type, crlNextupdateCmd);
obj.crlNumber = this.getCrlCertNumber(xCrlNumber);
obj.crlIssuer = this.getCrlCertIssuer(xIssuerNode);
obj.crlLastupdate = this.getCrlCertLastupdate(xLastUpdated);
obj.crlNextupdate = this.getCrlCertNextupdate(xNextUpdated);
return obj;
}
this.getCertDetail = function(name, type) {
var obj = new Object();
var xSerialCmd = name + " serial";
var xIssuerCmd = name + " issuer";
var xSubjectCmd = name + " subject";
var xDatesCmd  = name + " dates";
var xFingerprintCmd  = name + " fingerprint";
var xAllCmd = name + " ALL";
var xSerialNode = this.getCertNode(type, xSerialCmd);
var xIssuerNode = this.getCertNode(type, xIssuerCmd);
var xSubjectNode = this.getCertNode(type, xSubjectCmd);
var xDatesNode   = this.getCertNode(type, xDatesCmd);
var xFingerprintNode   = this.getCertNode(type, xFingerprintCmd);
var xAllNode    = this.getCertNode(type, xAllCmd);
obj.cert = this.parseCertSerial(xSerialNode);
obj.issuer = this.parseCertIssuer(xIssuerNode);
obj.subject = this.parseCertSubject(xSubjectNode);
obj.dates = this.parseCertDates(xDatesNode);
obj.fprint  = this.parseCertFingerPrint(xFingerprintNode);
obj.all     = this.parseCertAll(xAllNode);
return obj;
}
this.getCrlCertDetail = function(name, type) {
var obj = new Object();
var xSerialCmd = name + " crlnumber";
var xIssuerCmd = name + " issuer";
var xLast = name + " lastupdate";
var xNext  = name + " nextupdate";
var xFingerprintCmd  = name + " fingerprint";
var xAllCmd = name + " ALL";
var xSerialNode = this.getCertNode(type, xSerialCmd);
var xIssuerNode = this.getCertNode(type, xIssuerCmd);
var xLastupdate = this.getCertNode(type, xLast);
var xNextupdate   = this.getCertNode(type, xNext);
var xFingerprintNode   = this.getCertNode(type, xFingerprintCmd);
var xAllNode    = this.getCertNode(type, xAllCmd);
obj.crlNumber = this.getCrlCertNumber(xSerialNode);
obj.crlIssuer = this.getCrlCertIssuer(xIssuerNode);
obj.crlLastupdate = this.getCrlCertLastupdate(xLastupdate);
obj.crlNextupdate = this.getCrlCertNextupdate(xNextupdate);
obj.fprint  = this.getCrlCertFingerPrint(xFingerprintNode);
obj.all     = this.getCrlCertAll(xAllNode);
return obj;
}
this.parseCertAll = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
o.publicKey = new Array();
o.cdlList   = new Array();
o.aiaList   = new Array();
o.saList    = new Array();
var pkFlag = false;
var kuFlag = false;
var ekuFlag = false;
var skiFlag = false;
var akiFlag = false;
var cdlFlag = false;
var aiaFlag = false;
var saFlag  = false;
var fpFlag  = false;
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(pkFlag) {
if(str.match(new RegExp("Exponent: (.*)"))) {
o.exponent = RegExp.$1;
pkFlag = false;
} else {
o.publicKey[o.publicKey.length] = str;
}
} else if(kuFlag) {
if(str.match(new RegExp("X509v3 Extended Key Usage"))) {
kuFlag = false;
ekuFlag = true;
} else
o.keyUsage = str;
} else if(ekuFlag) {
if(str.match(new RegExp("X509v3 Subject Key Identifier"))) {
ekuFlag = false;
skiFlag = true;
} else
o.enhancedKeyUsage = str;
} else if(skiFlag) {
if(str.match(new RegExp("X509v3 Authority Key Identifier"))) {
skiFlag = false;
akiFlag = true;
} else
o.subjectKeyIdentifier = str;
} else if(akiFlag) {
if(str.match(new RegExp("keyid:(.*)"))) {
o.akiKeyId = RegExp.$1;
} else if(str.match(new RegExp("DirName:(.*)"))) {
o.akiDirName = RegExp.$1;
} else if(str.match(new RegExp("serial:(.*)"))) {
o.akiSerial = RegExp.$1;
akiFlag = false;
}
} else if(cdlFlag) {
if(str.match(new RegExp("Authority Information Access"))) {
cdlFlag = false;
aiaFlag = true;
} else {
if(str.length)
o.cdlList[o.cdlList.length] = str;
}
} else if(aiaFlag) {
if(str.match(new RegExp("Signature Algorithm: (.*)"))) {
aiaFlag = false;
saFlag  = true;
o.signatureAlgorithm = RegExp.$1;
} else {
if(str.length)
o.aiaList[o.aiaList.length] = str;
}
} else if(saFlag) {
if(str.length)
o.saList[o.saList.length] = str;
} else if(str.match(new RegExp("Version: (.*)"))) {
o.version = RegExp.$1;
} else if(!fpFlag && str.match(new RegExp("Signature Algorithm: (.*)"))) {
o.signatureAlgorithm = RegExp.$1;
fpFlag = true;
} else if(str.match(new RegExp("Public Key Algorithm: (.*)"))) {
o.pubkeyAlgorithm = RegExp.$1;
} else if(str.match(new RegExp("Public-Key: (.*)"))) {
o.pubkeyBits = RegExp.$1;
} else if(str.match(new RegExp("Modulus "))) {
pkFlag = true;
} else if(str.match(new RegExp("X509v3 Key Usage"))) {
kuFlag = true;
} else if(str.match(new RegExp("X509v3 CRL Distribution Points"))) {
cdlFlag = true;
} else if(str.match(new RegExp("X509v3 Extended Key Usage"))) {
kuFlag = false;
ekuFlag = true;
} else if(str.match(new RegExp("X509v3 Subject Key Identifier"))) {
ekuFlag = false;
skiFlag = true;
} else if(str.match(new RegExp("X509v3 Authority Key Identifier"))) {
skiFlag = false;
akiFlag = true;
} else if(str.match(new RegExp("Authority Information Access"))) {
cdlFlag = false;
aiaFlag = true;
} else if(str.match(new RegExp("Signature Algorithm: (.*)"))) {
aiaFlag = false;
saFlag = true;
}
}
return o;
}
this.parseCertAlias = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("<No Alias>"))) {
o.alias = "";
} else if(str.match(new RegExp("alias=(.*)"))){
o.alias = RegExp.$1;
}
}
return o;
}
this.parseCertDates = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("notBefore=(.*) (.*) (.*):(.*):(.*) (.*) (.*)"))) {
o.nbMonth = RegExp.$1;
o.nbDay   = RegExp.$2;
o.nbHour  = RegExp.$3;
o.nbMin   = RegExp.$4;
o.nbSec   = RegExp.$5;
o.nbYear  = RegExp.$6;
o.nbType  = RegExp.$7;
} else if(str.match(new RegExp("notAfter=(.*) (.*) (.*):(.*):(.*) (.*) (.*)"))) {
o.naMonth = RegExp.$1;
o.naDay   = RegExp.$2;
o.naHour  = RegExp.$3;
o.naMin   = RegExp.$4;
o.naSec   = RegExp.$5;
o.naYear  = RegExp.$6;
o.naType  = RegExp.$7;
}
}
return o;
}
this.parseCertFingerPrint = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("(.*) Fingerprint=(.*)"))) {
o.fingerprintAlg = RegExp.$1;
o.fingerprint = RegExp.$2;
}
}
return o;
}
this.parseCertHash = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.length)
o.hash = str;
}
return o;
}
this.parseCertIssuer = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('/');
for(var j=0; j<strArray.length; j++) {
if(strArray[j].match(new RegExp("C=(.*)"))) o.ibCountry = RegExp.$1;
else if(strArray[j].match(new RegExp("ST=(.*)"))) o.ibState = RegExp.$1;
else if(strArray[j].match(new RegExp("L=(.*)"))) o.ibCity = RegExp.$1;
else if(strArray[j].match(new RegExp("O=(.*)"))) o.ibOrganization = RegExp.$1;
else if(strArray[j].match(new RegExp("OU=(.*)"))) o.ibOrgSection = RegExp.$1;
else if(strArray[j].match(new RegExp("CN=(.*)"))) o.ibCanName = RegExp.$1;
else if(strArray[j].match(new RegExp("emailAddress=(.*)"))) o.ibEmailAddr = RegExp.$1;
}
}
}
return o;
}
this.parseCertModulus = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("Modulus=(.*)"))) {
o.modulus = RegExp.$1;
}
}
return o;
}
this.parseCertPurpose = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("Netscape SSL server : (.*)"))) {
o.nSslServer = RegExp.$1;
} else if(str.match(new RegExp("Netscape SSL server CA : (.*)"))) {
o.nSslServerCa = RegExp.$1;
} else if(str.match(new RegExp("SSL client : (.*)"))) {
o.sslClient = RegExp.$1;
} else if(str.match(new RegExp("SSL client CA : (.*)"))) {
o.sslClientCa = RegExp.$1;
} else if(str.match(new RegExp("SSL server : (.*)"))) {
o.sslServer = RegExp.$1;
} else if(str.match(new RegExp("SSL server CA : (.*)"))) {
o.sslServerCa = RegExp.$1;
} else if(str.match(new RegExp("S\/MIME signing : (.*)"))) {
o.smimeSigning = RegExp.$1;
} else if(str.match(new RegExp("S\/MIME signing CA : (.*)"))) {
o.smimeSigningCa = RegExp.$1;
} else if(str.match(new RegExp("S\/MIME encryption : (.*)"))) {
o.smimeEncryption = RegExp.$1;
} else if(str.match(new RegExp("S\/MIME encryption CA : (.*)"))) {
o.smimeEncryptionCa = RegExp.$1;
} else if(str.match(new RegExp("CRL signing : (.*)"))) {
o.crlSigning = RegExp.$1;
} else if(str.match(new RegExp("CRL signing CA : (.*)"))) {
o.crlSigningCa = RegExp.$1;
} else if(str.match(new RegExp("Any Purpose : (.*)"))) {
o.anyPurpose = RegExp.$1;
} else if(str.match(new RegExp("Any Purpose CA : (.*)"))) {
o.anyPurposeCa = RegExp.$1;
} else if(str.match(new RegExp("OCSP helper : (.*)"))) {
o.ocspHelper = RegExp.$1;
} else if(str.match(new RegExp("OCSP helper CA : (.*)"))) {
o.ocspHelperCa = RegExp.$1;
}
}
return o;
}
this.parseCertSerial = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str.match(new RegExp("serial=(.*)"))) {
o.serial = RegExp.$1;
}
}
return o;
}
this.parseCertSubject = function(node) {
var row = node.getElementsByTagName("data");
var o = new Object();
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('/');
for(var j=0; j<strArray.length; j++) {
if(strArray[j].match(new RegExp("C=(.*)"))) o.itCountry = RegExp.$1;
else if(strArray[j].match(new RegExp("ST=(.*)"))) o.itState = RegExp.$1;
else if(strArray[j].match(new RegExp("L=(.*)"))) o.itCity = RegExp.$1;
else if(strArray[j].match(new RegExp("O=(.*)"))) o.itOrganization = RegExp.$1;
else if(strArray[j].match(new RegExp("OU=(.*)"))) o.itOrgSection = RegExp.$1;
else if(strArray[j].match(new RegExp("CN=(.*)"))) o.itCanName = RegExp.$1;
else if(strArray[j].match(new RegExp("emailAddress=(.*)"))) o.itEmailAddr = RegExp.$1;
}
}
}
return o;
}
this.getCrlCertNumber = function(crlnumber) {
var row = crlnumber.getElementsByTagName("data");
var str = row[0].hasChildNodes() ? row[0].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('=');
var crlNumber =  strArray[1];
}
return crlNumber;
}
this.getCrlCertIssuer = function(issuer) {
var row = issuer.getElementsByTagName("data");
var issuerData = new Array();
var str = row[0].hasChildNodes() ? row[0].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('/');
var countryArr =  strArray[1].split('=');
issuerData[issuerData.length] = countryArr[1];
var stateArr =  strArray[2].split('=');
issuerData[issuerData.length] = stateArr[1];
var companyArr =  strArray[3].split('=');
issuerData[issuerData.length] = companyArr[1];
var certArr =  strArray[4].split('=');
issuerData[issuerData.length] = certArr[1];
var emailArr="";
if(strArray[5])
emailArr =  strArray[5].split('=')[1];
issuerData[issuerData.length] = emailArr;
}
return issuerData;
}
this.getCrlCertLastupdate = function(xLastUpdated) {
var row = xLastUpdated.getElementsByTagName("data");
var str = row[0].hasChildNodes() ? row[0].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('=');
var lastUpdated =  strArray[1];
}
return lastUpdated;
}
this.getCrlCertNextupdate = function(xNextUpdated) {
var row = xNextUpdated.getElementsByTagName("data");
var str = row[0].hasChildNodes() ? row[0].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('=');
var nextUpdated =  strArray[1];
}
return nextUpdated;
}
this.getCrlCertFingerPrint = function(xFingerprintNode) {
var row = xFingerprintNode.getElementsByTagName("data");
var str = row[0].hasChildNodes() ? row[0].firstChild.nodeValue : "";
if(str != "") {
var strArray = str.split('=');
var fingerPrint =  strArray[1];
}
return fingerPrint;
}
this.getCrlCertAll = function(All) {
var row = All.getElementsByTagName("data");
var o = new Object();
o.key = "";
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
if(str != "") {
if(str.match(new RegExp("Version (.*)"))) o.version = RegExp.$1;
else if(str.match(new RegExp("Signature Algorithm:(.*)"))) o.salgorithm = RegExp.$1;
else if(str.match(new RegExp("(.*) CRL Number:"))) o.crlExtension = RegExp.$1;
if(i >= 11) {
if(str.match(new RegExp("(.*)"))) o.key += RegExp.$1;
}
}
}
return o;
}
}
CertMgr = new CertMgr();
function CertTrustpoint() {
this.applyOCSPResponder = function(type) {
if(type!=="certgen"){
var valid = this.validateTrustPoint();
if(!valid) {
return;
}
}
var commands = this.buildCommands(type);
if(commands.length > 0) {
for(var i=0; i<commands.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+commands[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode) {
if(type !== "certgen" && !WebUtil.isError(dataNode).match(new RegExp("OCSP Responder service (.*)"))) {
alert(WebUtil.isError(dataNode));
return;
} else if(type == "certgen"){
var resultElement = document.getElementById("result2");
resultElement.innerHTML = "Configuration Updated Successfully.";
resultElement.style.color = "blue";
}
}
}
if(type=="certgen"){
location = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=certgen";
} else {
location = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=trust";
}
}
}
this.ToggleCommands = function (srcElt, type) {
var error = true;
elt= (type=="certgen") ? document.getElementById('commandscertgen'):document.getElementById('commands');
if(elt.style.display=='block') {
elt.style.display='none';
srcElt.innerHTML='View Commands';
} else {
var commands = this.buildCommands(type);
elt.style.display='block';
srcElt.innerHTML='Hide Commands';
error = this.validateTrustPoint();
if(error||type=="certgen") {
var cmdtext=(type=="certgen") ? document.getElementById('commandscertgen'):document.getElementById('commands');
var text = '';
if(commands.length > 0) {
for (n = 0; n < commands.length; n++)
text += commands[n] + "<br>";
} else {
var text = "No Changes";
}
cmdtext.innerHTML =text;
}
}
}
this.buildCommands = function(type) {
var cmd = new Array();
var method1 = "";
var method2 = "";
var crllocation = "";
var protocol = "";
var ocspurl = "";
var ocspfullurl = "";
var ocspresponder = "";
var ocsp_cert = "";
var ocsp_res_cert = "";
var base_command = "";
var ocsptimer = "";
var revocationSts = 0;
var revocationMethod1Val = document.getElementById("method1");
var locationVal = document.getElementById("crllocationid");
var assuranceDevices = document.getElementsByName('lowassurance');
if(revocationMethod1Val&&revocationMethod1Val.value == 'crl' && locationVal.value == 0){
document.getElementById("commands").style.display='none';
alert("Revocation method CRL can not be enabled without specifying CRL location.");
return false;
}else{
if(this.trustId) {
method1 = document.getElementById('method1');
method2 = document.getElementById('method2');
crllocation = document.getElementById('crllocationid');
protocol = document.getElementById('protocol');
ocspurl = document.getElementById('ocspurlid');
ocsptimer = document.getElementById("ocsptimer").value.trim();
ocspresponder = document.getElementsByName('ocspresponder');
ocsp_cert = document.getElementById('ocsp_cert');
ocsp_res_cert = document.getElementById('ocsp_res_cert_id');
server_unreachable = document.getElementById('server_unreachable');
if(ocsptimer!== "" &&(ocsptimer > 5000 || ocsptimer < 600)){
alert("Please enter OCSP timer value within 600ms - 5000ms.")
return;
}
if(type == 'applycmd') {
base_command = "crypto-local pki rcp " + this.trustId + " ";
cmd[cmd.length] = base_command;
} else {
cmd[cmd.length] = "crypto-local pki rcp " + this.trustId;
}
if(this.revocation_m1 != 'none' && method1.value == 'none') {
cmd[cmd.length] = base_command + "revocation-check " + method1.value;
revocationSts = 1;
}
if(this.crl_filename != crllocation.value) {
if(crllocation.value) {
if(this.crl_filename != "none") {
cmd[cmd.length] = base_command + "no crl-location file " + this.crl_filename;
}
cmd[cmd.length] = base_command + "crl-location file " + crllocation.value;
}
}
var actualResCertValue = (ocsp_res_cert.value == "")?'none':ocsp_res_cert.value;
if(actualResCertValue != this.ocsp_responder_cert) {
if(ocsp_res_cert.value) {
if(this.ocsp_responder_cert != "none") {
cmd[cmd.length] = base_command + "no ocsp-responder-cert " + this.ocsp_responder_cert;
}
cmd[cmd.length] = base_command + "ocsp-responder-cert " + ocsp_res_cert.value;
} else {
if(method1.value == 'none')
cmd[cmd.length] = base_command + "no ocsp-responder-cert";
else{
alert("OCSP Responder Cert can not be blank without configuring Revocation Check as none.");
return false;
}
}
}
if(server_unreachable.options[server_unreachable.selectedIndex].text != this.server_unreachable) {
if(server_unreachable.value) {
if(server_unreachable.value == "Fail Over") {
cmd[cmd.length] = base_command + "no server-unreachable ";
}else
cmd[cmd.length] = base_command + "server-unreachable " + server_unreachable.value;
}
}
if(ocspurl.value) {
ocspfullurl = protocol.value + ocspurl.value;
if(this.ocsp_url != ocspfullurl) {
cmd[cmd.length] = base_command + "ocsp-url " + ocspfullurl;
}
} else {
cmd[cmd.length] = base_command + "no ocsp-url";
}
if(this.ocsp_timer != ocsptimer) {
if(ocsptimer) {
cmd[cmd.length] = base_command + "ocsp-timer " + ocsptimer;
}else {
cmd[cmd.length] = base_command + "no ocsp-timer";
}
}
if((ocspresponder[0].checked) && (this.ocsp_responder !='enabled')) {
cmd[cmd.length] = base_command + "enable-ocsp-responder";
}
if((ocspresponder[1].checked) && (this.ocsp_responder !='disabled')) {
cmd[cmd.length] = base_command + "no enable-ocsp-responder";
}
if(this.revocation_m1 != method1.value && revocationSts == 0) {
cmd[cmd.length] = base_command + "revocation-check " + method1.value;
}
if(method1.value != 'none') {
if(this.revocation_m2 != method2.value) {
if(this.revocation_m1 != method1.value) {
cmd[cmd.length - 1] = base_command + "revocation-check " + method1.value + " " + method2.value;
} else {
cmd[cmd.length] = base_command + "revocation-check " + method1.value + " " + method2.value;
}
}
}
if(ocsp_cert.value != this.ocsp_signer_cert) {
if(ocsp_cert.value) {
if(this.ocsp_signer_cert != "none") {
cmd[cmd.length] = base_command + "no ocsp-signer-cert " + this.ocsp_signer_cert;
}
cmd[cmd.length] = base_command + "ocsp-signer-cert " + ocsp_cert.value;
}
}
} else if(type=="globalocsp") {
if(document.getElementById('ocspresponder_1').checked) {
var global_ocsp_signer_cert = document.getElementById('ocsp_cert').value;
if(this.is_responder == "disabled") {
cmd[cmd.length] = "crypto-local pki service-ocsp-responder";
}
if(this.signer_cert != global_ocsp_signer_cert) {
cmd[cmd.length] = "crypto-local pki global-ocsp-signer-cert " + global_ocsp_signer_cert;
}
} else {
if(this.is_responder != "disabled") {
cmd[cmd.length] = "no crypto-local pki service-ocsp-responder";
}
}
} else if(type == "certgen"){
if((assuranceDevices[0].checked) && (this.assuranceDevices !='enabled')) {
cmd[cmd.length] = base_command + "crypto-local pki allow-low-assurance-devices";
}
if((assuranceDevices[1].checked) && (this.assuranceDevices !='disabled')) {
cmd[cmd.length] = base_command + "no crypto-local pki allow-low-assurance-devices";
}
}
return cmd;
}
}
this.validateTrustPoint = function(type) {
var method1 = "";
var method2 = "";
if(this.trustId) {
return true;
} else {
if(document.getElementById('ocspresponder_1').checked) {
if(document.getElementById('ocsp_cert').value == 0) {
alert("Please select OCSP Signer Certificate.");
document.getElementById('ocsp_cert').focus();
return false;
} else {
return true;
}
} else {
return true;
}
}
}
this.validateURL = function () {
var ocspurl = "";
var count = 0;
ocspurl = document.getElementById('ocspurlid').value;
if(ocspurl != "") {
var url_array = ocspurl.split(".");
if(url_array.length>4) {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
} else if(url_array.length==4) {
if(WebUtil.validateIP(ocspurl)) {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
}
} else if(url_array.length == 3 || url_array.length == 2) {
if(url_array.length==3) {
if(url_array[0] != "www") {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
}
if(!url_array[2].match(new RegExp("^[A-Za-z]{2,3}$"))) {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
}
}
if(!url_array[1].match(new RegExp("^[A-Za-z0-9-]+$"))) {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
}
} else {
alert("Please enter valid OCSP URL");
document.getElementById('ocspurlid').focus();
return false;
}
}
return true;
}
this.getAssurance = function () {
var cmd = "show crypto-local pki allow-low-assurance-devices",
str="",
subRow = "",
name = "",
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd),
dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var data = dataNode.getElementsByTagName("r");
}
this.showTrustList = function(type){
if(type == "trust"){
var cmd = "show crypto-local pki rcp";
var str="";
var subRow = "";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
var dataTableWidth="";
if(JsxwUserAgent.isSupportedIE())
dataTableWidth="style='width:96%' ";
str = "<div class='genericcontainer'  style='width:100%;height:100px;overflow:auto'>";
str += "<table class='datatable zebrastrip' id='revcheckptable' "+dataTableWidth+"><tbody>";
if(rows)
{
str += "<tr><th>Name</th><th>Trusted</th><th>Revocation Check</th><th>Filename</th><th>OCSP URL</th><th>OCSP Responder</th><th>OCSP Signer Cert</th><th>OCSP Responder Cert</th><th>Server Unreachable</th><th>OCSP Timer(ms)</th><th>Actions</th></tr>";
for(var i=0; i<rows.length; i++)
{
subRow = rows[i].getElementsByTagName("c");
str += "<tr><td>" + subRow[0].firstChild.nodeValue + "</td><td>" + subRow[1].firstChild.nodeValue + "</td>";
str += "<td>" + subRow[2].firstChild.nodeValue + "</td><td>" + subRow[3].firstChild.nodeValue + "</td>";
str += "<td>" + subRow[4].firstChild.nodeValue + "</td><td>" + subRow[5].firstChild.nodeValue + "</td><td>" + subRow[6].firstChild.nodeValue + "</td>";
str += "<td>" + subRow[7].firstChild.nodeValue + "</td><td>" + subRow[8].firstChild.nodeValue + "</td><td>" + subRow[9].firstChild.nodeValue + "</td>";
str += "<td><input type='button' class='button' value=' Edit ' onClick='CertTrustpoint.EditTrustPoint(true, \""  + subRow[0].firstChild.nodeValue + "\" )' />&nbsp;&nbsp;";
str += "</td></tr>";
}
var datarows = dataNode.getElementsByTagName("data");
var datastr = "";
for(var i=0; i<datarows.length; i++)
{
datastr = datarows[i].firstChild.nodeValue;
if(datastr.match(new RegExp("OCSP Responder Service: (.*)"))) {
this.is_responder = RegExp.$1;
if(this.is_responder == "disabled") {
document.getElementById('certrow').style.display = "none";
document.getElementById('ocspresponder_2').checked = true;
} else {
document.getElementById('ocspresponder_1').checked = true;
}
} else if(datastr.match(new RegExp("Global OCSP Signer Certificate: (.*)"))) {
this.signer_cert = RegExp.$1;
}
}
var cmdSignerCert = "show crypto-local pki OCSPSignerCert";
var dropdown="";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmdSignerCert);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
dropdown="<select name='ocspcert' id='ocsp_cert'>";
dropdown+="<option value=''>&nbsp;</option>"
for(var i=0; i<rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
if(this.signer_cert == subRow[0].firstChild.nodeValue) {
dropdown+="<option value=" + subRow[0].firstChild.nodeValue + " selected>" + subRow[0].firstChild.nodeValue + "</option>"
} else {
dropdown+="<option value=" + subRow[0].firstChild.nodeValue + ">" + subRow[0].firstChild.nodeValue + "</option>"
}
}
dropdown+="</select>";
if(dropdown) {
document.getElementById('ocspcerts').innerHTML = dropdown;
}
}
else
{
str += "<tr><td colspan='5'>None found.</td></tr>";
}
str += "</tbody></table>";
str += "</div>";
if(str) {
document.getElementById('trustCertListSummary').innerHTML = str;
}
}
else if (type == "certgen"){
var cmd = "show crypto-local pki allow-low-assurance-devices",
dropdown="",
name = "",
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd),
dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("data");
if(rows && rows[0] && rows[0].textContent && rows[0].textContent.indexOf("not")==-1){
document.getElementById('lowassurance_1').checked = true;
this.assuranceDevices = 'enabled';
} else {
document.getElementById('lowassurance_2').checked = true;
this.assuranceDevices = 'disabled';
}
}
}
this.showHideBlock = function(flag, id){
if(flag) {
document.getElementById(id).style.display = "";
} else {
document.getElementById(id).style.display = "none";
}
}
this.showMethod2 = function() {
var str ="";
var method1 = document.getElementById('method1').value;
var method_arr = "";
if(method1=='none') {
document.getElementById('method2_holder').innerHTML = "";
return;
} else if (method1=='crl') {
method_arr = new Array("ocsp");
} else {
method_arr = new Array("crl");
}
str += "Method 2&nbsp;&nbsp;<select name='method2' id='method2'>";
str += "<option value=''></option>";
for(var i=0;i<method_arr.length;i++) {
if(this.revocation_m2 == method_arr[i]) {
str += "<option value=\"" + method_arr[i] + "\" selected>" + method_arr[i] + "</option>";
} else {
str += "<option value=\"" + method_arr[i] + "\">" + method_arr[i] + "</option>";
}
}
str += "</select>&nbsp;&nbsp;&nbsp;&nbsp;";
document.getElementById('method2_holder').innerHTML = str;
}
this.EditTrustPoint = function(action, trust_id) {
this.trustId = trust_id;
if(!action) {
location = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=trust";
} else {
var cmd = "show crypto-local pki rcp " + trust_id;
var str="";
this.revocation_check = "";
this.revocation_m1 = "";
this.revocation_m2 = "";
this.crl_filename = "";
this.ocsp_url = "";
this.ocsp_timer = "";
this.ocsp_responder = "";
this.ocsp_signer_cert = "";
this.ocsp_responder_cert = "";
this.protocol = "";
this.server_unreachable ="";
var subRow = "";
var name = "";
var method = new Array("none","crl","ocsp");
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
for(var i=0; i<rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "Revocation check") {
this.revocation_check = JsspCore.trim(subRow[1].firstChild.nodeValue);
var revo_arr = this.revocation_check.split(" ");
if(revo_arr.length>1) {
this.revocation_m1 = revo_arr[0];
this.revocation_m2 = revo_arr[1];
} else {
this.revocation_m1 = this.revocation_check;
}
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "CRL Filename") {
this.crl_filename = subRow[1].firstChild.nodeValue;
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "OCSP URL") {
this.ocsp_url = subRow[1].firstChild.nodeValue;
if(this.ocsp_url != 'none') {
var ocspurl_arr = this.ocsp_url.split("//");
this.protocol = ocspurl_arr[0];
var ocspmainurl = ocspurl_arr[1];
}
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "OCSP Responder") {
this.ocsp_responder = subRow[1].firstChild.nodeValue;
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "OCSP Signer Certificate") {
this.ocsp_signer_cert = subRow[1].firstChild.nodeValue;
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "OCSP Responder Certificate") {
this.ocsp_responder_cert = subRow[1].firstChild.nodeValue;
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "Server Unreachable") {
this.server_unreachable = subRow[1].firstChild.nodeValue;
} else if(JsspCore.trim(subRow[0].firstChild.nodeValue) == "OCSP Timer") {
this.ocsp_timer = subRow[1].firstChild.nodeValue;
}
}
str += "<table class='datatable' width='100%'><tbody>";
str += "<tr>"
str += "<td class='labelcell' width='20%'>Revocation Check</td>";
str += "<td>";
str += "Method 1&nbsp;&nbsp;<select name='method1' id='method1' onChange='CertTrustpoint.showMethod2()'>";
for(var i=0;i<method.length;i++) {
if(this.revocation_m1 == method[i]) {
str += "<option value=\"" + method[i] + "\" selected>" + method[i] + "</option>";
} else {
str += "<option value=\"" + method[i] + "\">" + method[i] + "</option>";
}
}
str += "</select>&nbsp;&nbsp;&nbsp;&nbsp;";
str += "<p id='method2_holder'></p>";
str += "</td>";
str += "</tr>";
var cmd = "show crypto-local pki CRL";
var subRow = "";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
var crl_location_str = "";
crl_location_str = "<select name='crllocation' id='crllocationid'>";
crl_location_str+="<option value='0'>&nbsp;</option>";
for(var i=0; i<rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
if(this.crl_filename == subRow[0].firstChild.nodeValue) {
crl_location_str += "<option value=\"" + subRow[0].firstChild.nodeValue + "\" selected>" + subRow[0].firstChild.nodeValue + "</option>";
} else {
crl_location_str += "<option value=\"" + subRow[0].firstChild.nodeValue + "\">" + subRow[0].firstChild.nodeValue + "</option>";
}
}
crl_location_str+="</select>";
str += "<tr>";
str += "<td class='labelcell' width='20%'>CRL Location</td>";
str += "<td>";
str += crl_location_str;
str += "</td>";
str += "</tr>";
str += "<tr>";
str += "<td class='labelcell'>OCSP URL</td>";
str += "<td>";
var urlvalue = (this.ocsp_url != 'none')?ocspmainurl:'';
str += "<div><select id='protocol'><option value='http://' selected>http://</option></select>&nbsp;&nbsp;<input type='text' name='ocspurl' id='ocspurlid' value=\"" + urlvalue + "\" /></div>";
str += "</td>";
str += "</tr>";
str += "<tr>";
str += "<td class='labelcell'>OCSP Timer</td>";
str += "<td>";
str += "<input type='text' id='ocsptimer' value=\"" + this.ocsp_timer + "\" />ms</div>";
str += "</td>";
str += "</tr>";
str += "<tr>";
str += "<td class='labelcell'>Enable OCSP Responder</td>"
str += "<td>";
if(this.ocsp_responder == "enabled") {
str += "Enable&nbsp;&nbsp;<input type='radio' name='ocspresponder' id='ocspresponder_1' class='radiocheckbox' checked=true />&nbsp;&nbsp;&nbsp;&nbsp;";
str += "Disable&nbsp;&nbsp;<input type='radio' name='ocspresponder' id='ocspresponder_2' class='radiocheckbox' />";
} else {
str += "Enable&nbsp;&nbsp;<input type='radio' name='ocspresponder' id='ocspresponder_1' class='radiocheckbox' />&nbsp;&nbsp;&nbsp;&nbsp;";
str += "Disable&nbsp;&nbsp;<input type='radio' name='ocspresponder' id='ocspresponder_2' class='radiocheckbox' checked=true />";
}
str += "</td>";
str += "</tr>";
var cmd = "show crypto-local pki OCSPSignerCert";
var subRow = "";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
var ocsp_str="";
ocsp_str="<select name='ocspcert' id='ocsp_cert'>";
ocsp_str+="<option value=''>&nbsp;</option>"
for(var i=0; i<rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
if(this.ocsp_signer_cert == subRow[0].firstChild.nodeValue) {
ocsp_str+="<option value=" + subRow[0].firstChild.nodeValue + " selected>" + subRow[0].firstChild.nodeValue + "</option>";
} else {
ocsp_str+="<option value=" + subRow[0].firstChild.nodeValue + ">" + subRow[0].firstChild.nodeValue + "</option>";
}
}
ocsp_str+="</select>";
str += "<tr>";
str += "<td class='labelcell'>OCSP Signer Cert</td>"
str += "<td>";
str += ocsp_str;
str += "</td>";
str += "</tr>";
var cmd = "show crypto-local pki OCSPResponderCert";
var subRow = "";
var name = "";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
var rows = dataNode.getElementsByTagName("r");
var ocsp_res_str="";
ocsp_res_str="<select name='ocsp_res_cert' id='ocsp_res_cert_id'>";
ocsp_res_str+="<option value=''>&nbsp;</option>"
for(var i=0; i<rows.length; i++) {
subRow = rows[i].getElementsByTagName("c");
if(this.ocsp_responder_cert == subRow[0].firstChild.nodeValue) {
ocsp_res_str+="<option value=" + subRow[0].firstChild.nodeValue + " selected>" + subRow[0].firstChild.nodeValue + "</option>";
} else {
ocsp_res_str+="<option value=" + subRow[0].firstChild.nodeValue + ">" + subRow[0].firstChild.nodeValue + "</option>";
}
}
ocsp_str+="</select>";
str += "<tr>";
str += "<td class='labelcell'>OCSP Responder Cert</td>"
str += "<td>";
str += ocsp_res_str;
str += "</td>";
str += "</tr>";
str +="<td class='labelcell'>Server Unreachable</TD>";
str +="<td nowrap><select id=\"server_unreachable\">"
str +="<OPTION value=\"Fail Over\" ";
if (this.server_unreachable==""||this.server_unreachable=="Fail Over")
str +="SELECTED";
str +=">Fail Over";
str +="<OPTION value=\"allow-cert\" ";
if (this.server_unreachable=="Allow Cert")
str +="SELECTED";
str +=">Allow Cert";
str +="<OPTION value=\"revoke-cert \" ";
if (this.server_unreachable=="Revoke Cert")
str +="SELECTED";
str +=">Revoke Cert";
str += "</select></td></tr>";
str += "<tr>";
str += "<td class='labelcell' colspan=2>";
str += "<div align=right><input type='button' class='button' value=' Cancel ' onClick='CertTrustpoint.EditTrustPoint(false)' />&nbsp;&nbsp;&nbsp;<input type='button' value='  Apply  ' class='button'  onClick='CertTrustpoint.updateTrustPoint()'></div>";
str += "</td>";
str += "</tr>";
str += "</tbody></table>";
if(str) {
document.getElementById('trustpointform').innerHTML = str;
document.getElementById('globalocsp').style.display = "none";
document.getElementById('resultset').style.display = "none";
document.getElementById('trustpointform').style.display = "block";
} else {
return;
}
}
CertTrustpoint.showMethod2();
}
this.onSubmitTrustPointConfiguration = function () {
if(this.trustId){
var res = "The configuration changes may take a while... Please wait";
var clr = "blue";
this.getResult(res,clr);
document.body.style.cursor = "wait";
}
window.setTimeout("CertTrustpoint.updateTrustPoint()",1000);
}
this.updateTrustPoint = function(){
var error = this.validateTrustPoint();
if(error) {
var commands = this.buildCommands('applycmd');
if(commands.length > 0) {
for(var i=0; i<commands.length; i++) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+commands[i]);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode) {
if(!WebUtil.isError(dataNode)) {
alert(WebUtil.isError(dataNode));
return;
}
}
}
location = "/screens/auth/config_mgmt_trustpoint_certificate.html?mode=trust";
}
}
}
}
CertTrustpoint = new CertTrustpoint();
