function opt82() {
var displaycommands = [],
cliCommands = [];
this.option_82 = null;
this.getData = function() {
var myDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + "show ip dhcp option-82"),
data = null;
if (myDoc != null) {
data = WebUtil.getResult(myDoc);
}
return data;
};
this.getHTML = function(_msg) {
ArciNavList.setActive("IP");
var dataRows = this.getData(),
tableHTML = "",
nameArr = [],
xDoc = WebUtil.execXml("/screens/cmnutil/showlsOutput.xml"),
msg = "",
colour,
data = this.getData(),
idData = data,
tempData = '',
circuitID = '--',
remoteID = '--';
data = data && data.childNodes[0] ? data.childNodes[0].textContent.trim() : '';
if (data.indexOf('not configured') != -1) {
data = '0';
}
data = data ? data.split(':') : '';
this.option_82 = data && data[1] ? data[1].trim() : data[0];
idData = idData ? idData.textContent.split('Circuit-Id:') : '';
tempData = idData[1] ? idData[1].split('Remote-Id:') : '--';
circuitID = tempData[0] || '--';
remoteID = tempData[1] ? tempData[1] : (idData[0].split('Remote-Id:')[1] || '--');
if (xDoc != null) {
var dataNode = WebUtil.getResult(xDoc);
}
if (WebUtil.isError(dataNode)) {
msg = "Error in showlsOutput in flash";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
}
var filelistvar = dataNode.getElementsByTagName("config");
if (!filelistvar || !filelistvar[0]) {
msg = "Error in showlsOutput in flash";
colour = "Red";
BootInformation.resultstatus(colour, msg);
return;
}
var filelistval = WebUtil.nodeToString(filelistvar[0]);
var filelist = filelistval.split('\n');
tableHTML += "<h2 class='sectiontitle'><em>Network > IP > </em> DHCP Option-82</h2>";
tableHTML += ConfigSwitchHeader.getIpHeaderHTML("opt82");
tableHTML += "<div id='tabcontentscontainer'> ";
tableHTML += "<div class=genericcontainer id=option82>";
tableHTML += "<div class=containerheader>";
tableHTML += "<h3>Configuration</h3></div><table class='datatable'><tbody>";
tableHTML += "<TR><TD class='labelcell' width='25%'>Option-82 XML file</TD><TD><select name='option82'>";
tableHTML += "<option value='0'>N/A</option>";
for (var i = 0; i < filelist.length - 1; i++) {
var selectedFile = this.option_82;
selectedFile = (selectedFile == filelist[i]) ? " selected" : '';
tableHTML += "<option value='" + filelist[i] + "'";
tableHTML += selectedFile + ">" + filelist[i] + " </option>";
}
tableHTML += "</select></TD></TR>";
tableHTML += "<tr><td class='labelcell' width='25%'> Circuit-ID</td><td>" + circuitID + "</td></tr>";
tableHTML += "<tr><td class='labelcell' width='25%'> Remote-ID</td><td>" + remoteID + "</td></tr>";
tableHTML += "</tbody></table>";
tableHTML += "</div>";
tableHTML += WebUtil.showApplyCommandBar(_msg, "opt82Obj.toggleCommands(this)", "opt82Obj.apply()", "");
tableHTML += "</div>";
var vm = WebUtil.show("displayArea", true);
vm.innerHTML = tableHTML;
}
this.generateCommands = function(type) {
displaycommands = [];
cliCommands = [];
var option82 = document.getElementsByName("option82")[0];
if (this.option_82 != option82.value) {
var cmd = '';
if (option82.value != '0')
cmd = "ip dhcp option-82-web " + option82.value;
else
cmd = "no ip dhcp option-82";
if (type == 'view') {
displaycommands.push(cmd);
} else {
cliCommands.push(cmd);
}
}
}
this.toggleCommands = function(srcElt) {
var elt = document.getElementById('commands');
if (elt.style.display == 'block') {
elt.style.display = 'none';
srcElt.innerHTML = 'View Commands';
} else {
this.generateCommands("view");
var fillcommand = "";
if (displaycommands.length > 0) {
for (var i = 0; i < displaycommands.length; i++) {
fillcommand += displaycommands[i] + "<br>";
}
} else {
fillcommand = WebUtil.noChangeMsg;
}
var vm = document.getElementById('commands');
vm.innerHTML = fillcommand;
elt.style.display = 'block';
srcElt.innerHTML = 'Hide Commands';
}
}
this.apply = function() {
this.generateCommands();
this.flag = true;
var _ix = 0,
_err = "",
_cmd = cliCommands,
xDoc = null,
node = null,
color = 'blue',
_msg = '',
_type;
for (_ix = 0; _ix < _cmd.length; _ix++) {
xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + "?" + _cmd[_ix]);
node = xDoc ? WebUtil.getResult(xDoc) : null;
if (node) {
if (_msg = WebUtil.isError(node)) {
_type = 2;
this.flag = false;
break;
}
}
}
if (this.flag == true) {
_msg = "Configuration Updated Successfully";
_type = 1;
}
color = ((_type && _type == 1) ? "blue" : "red");
_msg = ((_msg != null && _msg.length > 0) ? ("<font color='" + color + "'>" + _msg + "</font>") : "");
this.getHTML(_msg);
displaycommands = [];
cliCommands = [];
}
this.getHTML();
}
