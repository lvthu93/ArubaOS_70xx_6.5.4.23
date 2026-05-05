function contains(item, list) {
if (list == null) {
return false;
}
for (var i = 0; i < list.length; i++) {
if (list[i] == item) {
return true;
}
}
return false;
}
$.ui.tablePlugin.cellTypeStorage.simpleflag = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.simpleflag, $.ui.tablePlugin.cellTypeStorage.simple);
$.ui.tablePlugin.cellTypeStorage.flag = function(value, numb, options) {
this._constructor(value, numb, options);
}
$.extend($.ui.tablePlugin.cellTypeStorage.simpleflag.prototype, {
setValueView: function(newValue) {
this.$element.empty().html(newValue ? '\u221a' : this.o.indicateEmptyValue);
}
});
extend($.ui.tablePlugin.cellTypeStorage.flag, $.ui.tablePlugin.cellTypeStorage.text);
$.extend($.ui.tablePlugin.cellTypeStorage.flag.prototype, {
setValueView: function(newValue) {
this.$element.empty().html(newValue ? '\u221a' : this.o.indicateEmptyValue);
},
setValueEdit: function(newValue) {
this.editObj.attr('checked', newValue);
},
getValueEdit: function() {
return this.editObj.attr('checked');
},
_buildEditObj: function() {
var $input = $('<input type="checkbox" value="1" class="input-checkbox"/>');
var self = this;
$input.click(function() {
if(this.value==1)
this.value=true;
if (this.value != self.getCurrentValue()) {
self.isModified = true;
self.event.change.deliver(self);
if (self.o.useMultiEditing) {
self.event.multiEditing.deliver('show', self.o.name, this.value);
}
}
})
$input.focus(function(){ self.focus() });
return $input;
}
});
$.ui.tablePlugin.cellTypeStorage.dcombo = function(value, numb, options) {
this._constructor(value, numb, options);
}
extend($.ui.tablePlugin.cellTypeStorage.dcombo, $.ui.tablePlugin.cellTypeStorage.text);
$.extend($.ui.tablePlugin.cellTypeStorage.dcombo.prototype, {
setValueView: function(newValue) {
this.$element.empty().html(newValue[0] + '/' + newValue[1]);
},
setValueEdit: function(newValue) {
this.editObj.children("select").each(function(i, element) {
$(element).val(newValue[i]);
});
},
getValueEdit: function() {
var value = [];
this.editObj.children("select").each(function(i, element) {
value.push($(element).val());
});
return value;
},
_buildEditObj: function() {
var $input = $('<div><select onclick="SetupWizard.clearerrmsg()"></select>/<select onclick="SetupWizard.clearerrmsg()"></select></div>');
var self = this;
$input.children("select").each(function(i, element) {
var values = i == 0 ? self.o.combo1Values : self.o.combo2Values;
if (values) {
var $select = $(element);
$.each(values, function(i, value) {
$('<option />').text(value).attr('value', value).appendTo($select);
});
}
});
$input.children("select").each(function(i, element) {
$(element).keyup(function(e) {
if (e.keyCode == 13) {
self.event.save.deliver(self);
} else {
if (this.value[i] != self.getCurrentValue()[i]) {
self.isModified = true;
self.event.change.deliver(self);
if (self.o.useMultiEditing) {
self.event.multiEditing.deliver('show', self.o.name, this.value);
}
}
}
})
$(element).focus(function(){ self.focus() });
});
return $input;
}
});
function WiredlanModel() {
this.getWiredlanName = function() {
var elt = Util.getAPGroupNode(SetupWizard.currentGroup);
var wlans = utilRappPE.getDataRows("wiredlans", elt);
var wlanname = '';
$.each(wlans, function(i, item) {
wlanname = item['wiredlan_name'];
});
return wlanname;
}
this.setWiredlanName = function(wlanname) {
var elt = Util.getAPGroupNode(SetupWizard.currentGroup);
SetupWizard.setRowDataValue(-1, "wiredlans", {"wiredlan_name": wlanname}, elt);
}
this.getWiredlanNode = function(wlanname) {
var n = null, ix = 0, wiredid = "";
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
wiredid = SetupWizard.getDataValue("wiredid", n);
if (wiredid != wlanname) continue;
return n;
}
return null;
}
this.removeWiredlan = function(wlanname) {
var node = SetupWizard.getDataNode("config_wiredlan");
var n = null, ix = 0, wiredid = "", index = -1;
while (n = SetupWizard.getRowData(ix++, "wiredlans", node)) {
wiredid = SetupWizard.getDataValue("wiredid", n);
if (wiredid == wlanname) {
index = ix - 1;
}
}
if (index >= 0) {
SetupWizard.removeRowData(index, "wiredlans", node);
}
}
this.clearWiredlan = function() {
var wlanname = this.getWiredlanName();
if (!wlanname) {
return;
}
var self = this;
var bci = this.getUsedBasiccfgIds(wlanname, []);
var pci = this.getUsedPortcfgIds(wlanname, []);
$.each(bci[1], function(i, id) {
self.removeBasiccfg(wlanname, id);
});
$.each(pci[1], function(i, id) {
self.removePortcfg(wlanname, id);
});
this.removeWiredlan(wlanname);
this.setWiredlanName('');
SetupWizard.wdlCurrentPorts = null;
}
this.getNewWiredlanName = function() {
var n = null, ix = 0, wiredid = "", max = 1;
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
wiredid = SetupWizard.getDataValue("wiredid", n);
if (wiredid.substr(0, 6) == "wired_") {
var id = parseInt(wiredid.substr(6));
if (id > max) {
max = id;
}
}
}
return "wired_" + (max + 1);
}
this.getAvailablePorts = function(wlanname) {
return utilRappPE.getDataRows("apmodels", this.getWiredlanNode(wlanname));
}
this.getSelectedPorts = function(wlanname) {
return utilRappPE.getDataRows("selectedports", this.getWiredlanNode(wlanname));
}
this.getBasiccfgNode = function(basiccfgid) {
if (!basiccfgid) {
return null;
}
var n = null, ix = 0, id = "";
while (n = SetupWizard.getRowData(ix++, "basiccfgs", SetupWizard.getDataNode("config_wiredlan"))) {
id = SetupWizard.getDataValue("basiccfgid", n);
if (id == basiccfgid) {
return n;
}
}
return null;
}
this.getSelectedPortsNode = function(port,wlan) {
if (!port) {
return null;
}
var n = null, ix = 0, id = "";
var wlannode = (wlan!=null)?wlan:SetupWizard.getDataNode("config_wiredlan");
while (n = SetupWizard.getRowData(ix++, "selectedports", wlannode)) {
id = SetupWizard.getDataValue("portnum", n);
if (id == port) {
return n;
}
}
return null;
}
this.getDefaultBasiccfg = function () {
var dataNode = SetupWizard.getTypeDefNode('basiccfg');
var result = SDModel.getRowDataValueNode(dataNode);
result['forward_mode'] = $("fwdmode",dataNode).text();
result['accessctrl'] = $("method",dataNode).text();
return result;
}
this.getBasiccfg = function(basiccfgid,portcfgid) {
var basiccfgidNode = this.getBasiccfgNode(basiccfgid);
var portcfgidNode = this.getPortcfgNode(portcfgid);
var result;
if (basiccfgidNode) {
result = SDModel.getRowDataValueNode(basiccfgidNode);
result['forward_mode'] = SetupWizard.getDataValue("fwdmode", SetupWizard.getDataNode('forward_mode', basiccfgidNode));
result['accessctrl'] = SetupWizard.getDataValue("method", SetupWizard.getDataNode('accessctrl', basiccfgidNode));
} else {
result = this.getDefaultBasiccfg();
}
return result;
}
this.setBasiccfg = function(basiccfgid, values) {
var node = this.getBasiccfgNode(basiccfgid);
for (key in values) {
SetupWizard.setDataValue(key, values[key], node, true);
}
}
this.setSelectedPorts = function(port, values, wlannode) {
var node = this.getSelectedPortsNode(port, wlannode);
for (key in values) {
if (values[key] != SetupWizard.getDataValue(key, node)) {
SetupWizard.setDataValue(key, values[key], node, true);
}
}
}
this.getNewBasiccfgId = function() {
var n = null, ix = 0, id = "", max = 2000;
while (n = SetupWizard.getRowData(ix++, "basiccfgs", SetupWizard.getDataNode("config_wiredlan"))) {
id = parseInt(SetupWizard.getDataValue("basiccfgid", n));
if (id > max) {
max = id;
}
}
return max + 1;
}
this.getPortcfgNode = function(portcfgid) {
var n = null, ix = 0, id = "";
while (n = SetupWizard.getRowData(ix++, "portcfgs", SetupWizard.getDataNode("config_wiredlan"))) {
id = SetupWizard.getDataValue("portcfgid", n);
if (id == portcfgid) {
return n;
}
}
return null;
}
this.getAccessDefault = function(portcfgid) {
var node = this.getPortcfgNode(portcfgid);var dflrole;
if (node){
dflrole = SetupWizard.getDataValue("default_role", SetupWizard.getDataNode('role_assignment', node));
return (dflrole != "") ? dflrole : SetupWizard.getDataValue("pre_authroleint", SetupWizard.getDataNode('role_assignment', node));
} else {
return null;
}
}
this.getNewPortcfgId = function(portcfgid) {
var n = null, ix = 0, id = "", max = 1000;
while (n = SetupWizard.getRowData(ix++, "portcfgs", SetupWizard.getDataNode("config_wiredlan"))) {
id = parseInt(SetupWizard.getDataValue("portcfgid", n));
if (id > max) {
max = id;
}
}
return max + 1;
}
this.parseBasiccfg = function(cfg, port) {
cfg['rap_backup'] = (port['rap_backup'] == 'true') ? true : false;
cfg['_portnum'] = port['portnum'];
cfg['_enabled'] = (cfg['adminstate'] == 'enabled' ? true : false);
var access = cfg['accessctrl'] == 'static' ? this.getAccessDefault(port['portcfgid']) : cfg['accessctrl'];
if (access == undefined || access == null || access == "") {
access = 'static';
}
cfg['_access'] = access;
cfg['_trunk'] = cfg['portmode'] == 'trunk';
return cfg;
}
this.getCurrentPortConfig = function() {
var wlanname = this.getWiredlanName();
var ports = {};
if (wlanname) {
var sports = this.getSelectedPorts(wlanname);
var self = this;
$.each(sports, function(i, port) {
ports[port['portnum']] = self.parseBasiccfg(self.getBasiccfg(port['basiccfgid'],port['portcfgid']), port);
});
}
return ports;
}
this.getNotConfiguredPorts = function(maxPorts) {
var wlanname = this.getWiredlanName();
var ports = [];
if (wlanname) {
var sports = this.getSelectedPorts(wlanname);
var self = this;
$.each(sports, function(i, port) {
if (!port['basiccfgid']) {
ports.push(port['portnum']);
}
});
} else {
for (var i = 0; i < maxPorts; i++) {
ports.push(i);
}
}
return ports;
}
this.getSpeedValues = function() {
return SDModel.getDataSrc('geportspeed');
}
this.getDuplexValues = function() {
return SDModel.getDataSrc('portduplex');
}
this.getUsedBasiccfgIds = function(wlanname, ports) {
var sports = this.getSelectedPorts(wlanname);
var used = [[], []];
$.each(sports, function(i, port) {
var j = contains(parseInt(port['portnum']), ports) ? 0 : 1;
if (port['basiccfgid'] && !contains(port['basiccfgid'], used[j])) {
used[j].push(port['basiccfgid']);
}
});
return used;
}
this.removeBasiccfg = function(basiccfgid) {
var node = SetupWizard.getDataNode("config_wiredlan");
var n = null, ix = 0, id = "", index = -1;
while (n = SetupWizard.getRowData(ix++, "basiccfgs", node)) {
id = parseInt(SetupWizard.getDataValue("basiccfgid", n));
if (id == basiccfgid) {
index = ix - 1;
}
}
if (index >= 0) {
SetupWizard.removeRowData(index, "basiccfgs", node);
}
}
this.setBasiccfgId = function(basiccfgid, wlanname, ports, create, oldBasiccfgid) {
var node = this.getWiredlanNode(wlanname);
var sports = this.getSelectedPorts(wlanname);
for (var i = 0; i < sports.length; i++) {
if (contains(parseInt(sports[i]['portnum']), ports)) {
SetupWizard.setRowDataValue(i, 'selectedports', {'basiccfgid': basiccfgid}, node, true);
}
}
if (create) {
var conf_wlan = SetupWizard.getDataNode("config_wiredlan");
var newNode = SetupWizard.setRowDataValue(-1, "basiccfgs", {'basiccfgid': basiccfgid}, conf_wlan, true);
if (oldBasiccfgid) {
var $oldNode = $(WLModel.getBasiccfgNode(oldBasiccfgid));
var $newNode = $(newNode);
var needCopy = [
'elink_prof',
'wap_prof',
'uplink_port',
'fwdmode',
'method'
];
for (var i = 0; i < needCopy.length; i++) {
var $propertyNew = $newNode.find(needCopy[i]);
var $propertyOld = $oldNode.find(needCopy[i]);
if ($propertyNew.length && $propertyOld.length) {
$propertyNew.text($propertyOld.text());
}
}
}
}
}
this.getUsedPortcfgIds = function(wlanname, ports) {
var sports = this.getSelectedPorts(wlanname);
var used = [[], []];
$.each(sports, function(i, port) {
var j = contains(parseInt(port['portnum']), ports) ? 0 : 1;
if (port['portcfgid'] && !contains(port['portcfgid'], used[j])) {
used[j].push(port['portcfgid']);
}
});
return used;
}
this.containsEmptyPortCfgId = function(wlanname, ports) {
var found = false;
var sports = this.getSelectedPorts(wlanname);
$.each(sports, function(i, port) {
if (!found && contains(parseInt(port['portnum']), ports)) {
if (isNaN(parseInt(port['portcfgid']))) {
found = true;
}
}
});
return found;
}
this.removePortcfg = function(portcfgid) {
var node = SetupWizard.getDataNode("config_wiredlan");
var n = null, ix = 0, id = "", index = -1;
while (n = SetupWizard.getRowData(ix++, "portcfgs", node)) {
id = parseInt(SetupWizard.getDataValue("portcfgid", n));
if (id == portcfgid) {
index = ix - 1;
}
}
if (index >= 0) {
SetupWizard.removeRowData(index, "portcfgs", node);
}
}
this.setPortcfgId = function(portcfgid, wlanname, ports) {
var node = this.getWiredlanNode(wlanname);
var sports = this.getSelectedPorts(wlanname);
for (var i = 0; i < sports.length; i++) {
if (contains(parseInt(sports[i]['portnum']), ports)) {
if (portcfgid!="" && sports[i]['portcfgid']=="") {
var selport= SetupWizard.getRowData(i, 'selectedports', node);
SetupWizard.setDataValue("wport_prof", "", selport, false);
SetupWizard.setDataValue("portcfgid", portcfgid, selport, true);
}
SetupWizard.setRowDataValue(i, 'selectedports', {'portcfgid': portcfgid}, node, true);
}
}
var conf_wlan = SetupWizard.getDataNode("config_wiredlan");
if (!this.getPortcfgNode(portcfgid))
SetupWizard.setRowDataValue(-1, "portcfgs", {'portcfgid': portcfgid}, conf_wlan, true);
}
this.separateBasiccfgForPorts = function(wlanname, ports) {
var bci = this.getUsedBasiccfgIds(wlanname, ports);
if (bci[0].length != 1 || contains(bci[0][0], bci[1])) {
for (i = 0; i < bci[0].length; i++) {
if (!contains(bci[0][i], bci[1])) {
this.removeBasiccfg(bci[0][i]);
}
}
var basiccfgid = this.getNewBasiccfgId();
this.setBasiccfgId(basiccfgid, wlanname, ports, true, bci[0][0]);
var basiccfg = WLModel.getBasiccfgNode(basiccfgid);
var profiles = WebUtil.getChildNodes(SetupWizard.getDataNode("profilenames", basiccfg));
for(k=0; k<profiles.length; k++) {
if (profiles[k].firstChild!=null)
profiles[k].firstChild.nodeValue = ""
}
return basiccfgid;
}
return bci[0][0];
}
this.separatePortcfgForPorts = function(wlanname, ports, accessMethod) {
var pci = this.getUsedPortcfgIds(wlanname, ports);
if (accessMethod == 'trusted' || pci[0].length != 1 || contains(pci[0][0], pci[1])
|| this.containsEmptyPortCfgId(wlanname, ports)) {
for (i = 0; i < pci[0].length; i++) {
if (!contains(pci[0][i], pci[1])) {
this.removePortcfg(pci[0][i]);
}
}
var portcfgid = 0;
if (accessMethod!= 'trusted') {
portcfgid = this.getNewPortcfgId();
if (pci[0].length == 1 && pci[0][0]!='' && this.getPortcfgNode(pci[0][0]) != null) {
var clonedRow = utilRappPE.cloneRow('portcfgs', this.getPortcfgNode(pci[0][0]));
var profilenames = SetupWizard.getDataNode("profilenames", clonedRow);
var setupprof = ["aaa_prof","cp_prof","cp_srvgrp","dot1x_prof","dot1x_srvgrp","mac_prof","mac_srvgrp"];
for(var i=0;i<setupprof.length;i++) {
SetupWizard.setDataValue(setupprof[i],"", profilenames, false);
}
SetupWizard.setDataValue("o_authsrv_code", 0 , clonedRow,false)
SetupWizard.setDataValue("authsrv_code", "" , clonedRow,false)
SetupWizard.setDataValue('portcfgid', portcfgid, clonedRow, false);
}
this.setPortcfgId(portcfgid, wlanname, ports);
} else if(accessMethod == 'trusted') {
this.setPortcfgId('', wlanname, ports);
}
return portcfgid;
}
return pci[0][0];
}
}
WLModel = new WiredlanModel();
function wired_ports() {
this.htmlStr = null;
this.init = function() {
var self = this;
if (!isfactoryDefault) {
$('#AP_model_section').hide();
WiredLanWz.update();
var wlanname = WLModel.getWiredlanName();
if (!wlanname) {
var totalPorts = 5;
wlanname = WLModel.getNewWiredlanName();
WLModel.setWiredlanName(wlanname);
var conf_wlan = SetupWizard.getDataNode("config_wiredlan");
var wnode = SetupWizard.setRowDataValue(-1, "wiredlans", {'wiredid': wlanname}, conf_wlan, false);
var psel = SetupWizard.getDataNode("portselect", wnode);
SetupWizard.setDataValue('numofports', totalPorts - 1, psel, false);
var basiccfgid0 = WLModel.getNewBasiccfgId();
SetupWizard.setRowDataValue(-1, "selectedports", {'portnum': 0, 'basiccfgid': basiccfgid0}, psel, false);
SetupWizard.setRowDataValue(-1, "basiccfgs", {'basiccfgid': basiccfgid0, 'uplink_port': 'true'}, conf_wlan, false);
for (var portnum = 1; portnum < totalPorts; portnum++) {
SetupWizard.setRowDataValue(-1, "selectedports", {'portnum': portnum}, psel, false);
}
}
}
this.modelsList = $('#wdl_step1_modelsList');
this.buttonAdd = $("#wdl_step1_button_add");
this.buttonRemove = $("#wdl_step1_button_remove");
this.buttonAdd.button({});
this.buttonRemove.button({init_state: "disabled"});
this.currentPortsConf = $('#wdl_cur_port_conf');
this.portsConf = $('#wdl_ports_conf');
WLModel.portsConfCount = 0;
this.buttonAdd[0].button.addHandler('add', 'active', this.showModelDialog);
this.buttonRemove[0].button.addHandler('add', 'active', this.removeModel);
this.portsList = $('#portsList');
if (!utilRappPE.showPage(1, 'wired_lans')) {
this.modelsList.tablePlugin({
handlerAddRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
self.updatePorts();
},
handlerDeleteRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
self.updatePorts();
},
handlerSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
self.buttonRemove[0].button.setState('active');
},
handlerDeSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
self.buttonRemove[0].button.setState('disabled');
}
});
var cellsOptions = [
{
type: 'simple',
name: 'name'
},
{
type: 'hidden',
name: 'model'
},
{
type: 'hidden',
name: 'ports_num'
}
];
this.modelsList.tablePlugin('setCellsOptions', cellsOptions);
this.currentPortsConf.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
height: 80,
useSelection: false,
scroll: 18,
cells_width:[35, 45, 110, 45, 60, 140, 40, 105],
header_names:['Port', 'Enabled', 'Forwarding Mode', 'Access', 'VLAN', 'Speed/Duplex', 'Trunk', 'Trunk VLANs'],
title_text: 'Current Port Configuration'
});
var currentCellsOptions = [
{
type: 'simple',
name: 'port'
},
{
type: 'simpleflag',
name: 'enabled'
},
{
type: 'simple',
name: 'forwarding_mode',
indicateEmptyValue: '--'
},
{
type: 'simple',
name: 'access'
},
{
type: 'simple',
name: 'vlan'
},
{
type: 'simple',
name: 'speed'
},
{
type: 'simpleflag',
name: 'trunk'
},
{
type: 'simple',
name: 'trunk_vlans'
}
];
this.currentPortsConf.tablePlugin('setCellsOptions', currentCellsOptions);
}
this.modelsList.tablePlugin('deleteRowAll');
var aports = WLModel.getAvailablePorts(WLModel.getWiredlanName());
var result = [];
$.each(aports, function(i, aport) {
result.push([self.getModelTitle(aport['model'], aport['numport']), aport['model'], aport['numport']]);
});
this.modelsList.tablePlugin('addRows', result);
if ($('.modalNames').length == 1){
var apModel = WebUtil.getWiredLanApModel();
var itemTmpl = $('.item-template', this.portsList);
$.each(apModel, function(i, val) {
var tmpl = itemTmpl.clone();
var id = 'wdl_portsList[' + i + ']';
var n = val['num_enets'];
$('input', tmpl).attr('id', id).attr('value', n);
$('label', tmpl).attr('for', id).text(self.getModelTitle(val['name'], n));
tmpl.children().appendTo(self.portsList);
});
}
var toggle_port_conf = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
$("#wdl_cur_port_conf_section").toggle();
$("#wdl_show_cur_port_conf").toggle();
$("#wdl_hide_cur_port_conf").toggle();
return false;
};
$("#wdl_show_cur_port_conf").unbind('click').click(toggle_port_conf);
$("#wdl_hide_cur_port_conf").unbind('click').click(toggle_port_conf);
this.updatePorts();
$('.rap_grpdiv').text(SetupWizard.currentGroup);
$('.rap_grpdiv').css('color','#2222CC');
if (!isfactoryDefault) {
var conforming_result = WiredLanWz.isConforming(SetupWizard.currentGroup);
this.setCheckedPorts(conforming_result);
}
}
this.onUnloadPanel = function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
}
this.getModelTitle = function(name, portCount) {
return name + " - " + (portCount - 1) + (portCount == 2 ? " port" : " ports");
}
this.summary = function(port) {
var info = "";
if (port) {
var portnum = SetupWizard.getDataValue("portnum", port);
info += "Port " +  portnum;
} else {
if (SetupWizard.wdlCurrentPorts) {
$.each(SetupWizard.wdlCurrentPorts, function(i, portnum) {
info += "Port " + portnum + "<br />";
});
}
}
return info;
}
this.validate = function() {
if ((this.getCheckedPorts().length == 0 && this.getPortsQuantity()!=0) || this.getPortsQuantity()==0) {
SetupWizard.errmsg("No ports selected to configure", this);
return false;
}
return true;
}
this.getCheckedPorts = function() {
var ports = [];
$('.items input:checkbox', this.portsConf).each(function() {
if ($(this).attr('checked')) {
ports.push(parseInt($(this).attr('value')));
}
});
return ports;
}
function openWarnPopup(event) {
$('#warning_popup').show();
var index = event.data.index;
var reason = event.data.reason;
var top = this.offsetTop+145;
var left = this.offsetLeft;
if($.browser.msie == true) {
$('#warning_popup').css('width', '339px');
top+=50;
left-=6;
}
$('#warning_popup').css('top', top);
$('#warning_popup').css('left', left);
var strHeader = "Unable to Configure Port " + index;
var strMessage =  strHeader + " from this Wizard <br />  <br /> Reason : " + reason +" <br />  <br /> Use the full Configuration user interface to configure this port.";
$('#warning_popup #headerText').html("<b> " + strHeader + "</b> ");
$('#warning_popup #warning_message').html(strMessage);
}
this.setCheckedPorts = function(conforming_result) {
$('.items input:checkbox', this.portsConf).each(function(i, e) {
if (!(conforming_result[i + 1].value)) {
this.disabled = true;
var reason = conforming_result[i+1].reason.length > 0 ? " - " + conforming_result[i+1].reason : conforming_result[i+1].reason;
var more = "&nbsp [ <span class='blue underlined'>more</span> ]";
$(this).next("label").append(reason).addClass("disabled");
$(this).next("label").next("span").append(more);
$(this).next("label").next("span").bind('click', { index: i+1, reason : conforming_result[i+1].reason }, openWarnPopup);
}
});
}
this.getPortsQuantity = function() {
var ports = [];
$('.items input:checkbox', this.portsConf).each(function() {
ports.push(parseInt($(this).attr('value')));
});
return ports.length;
}
this.writeDataXML = function() {
var conf_wlan = SetupWizard.getDataNode("config_wiredlan");
var wlanname = WLModel.getWiredlanName();
if (!wlanname) {
wlanname = WLModel.getNewWiredlanName();
WLModel.setWiredlanName(wlanname);
var wnode = SetupWizard.setRowDataValue(-1, "wiredlans", {'wiredid': wlanname}, conf_wlan, true);
var psel = SetupWizard.getDataNode("portselect", wnode);
var models = this.modelsList.tablePlugin('getAllData');
$.each(models, function(i, model) {
var row = {
'model': model[1],
'numport': model[2]
};
SetupWizard.setRowDataValue(-1, "apmodels", row, psel, true);
});
SetupWizard.setDataValue("numofports", WLModel.portsConfCount, psel, true);
var basiccfgid0 = WLModel.getNewBasiccfgId();
SetupWizard.setRowDataValue(-1, "selectedports", {'portnum': 0, 'basiccfgid': basiccfgid0}, psel, true);
SetupWizard.setRowDataValue(-1, "basiccfgs", {'basiccfgid': basiccfgid0, 'uplink_port': 'true'}, conf_wlan, true);
SetupWizard.setDataValue("fwdmode", "tunnel", SetupWizard.getDataNode('forward_mode', WLModel.getBasiccfgNode(basiccfgid0)));
for (var portnum = 1; portnum < WLModel.portsConfCount; portnum++) {
SetupWizard.setRowDataValue(-1, "selectedports", {'portnum': portnum}, psel, true);
}
}
else{
if($('#AP_model_section').is(":visible")){
var n = null, ix = 0, wiredid = "", max = 1;
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
wiredid = SetupWizard.getDataValue("wiredid", n);
if(wiredid == wlanname)
break;
}
var temp = SDModel.workflowNode.getElementsByTagName("config_wiredlan")[0].getElementsByTagName("wiredlans")[0];
var temp2 = temp.getElementsByTagName("row")[ix-1].getElementsByTagName("apmodels")[0];
if(temp2 != undefined){
var len = temp2.childNodes.length;
for(var i=0;i<len;i++){
temp2.removeChild(temp2.childNodes[0]);
}
}
var row = temp.getElementsByTagName("row")[ix-1];
var psel = SetupWizard.getDataNode("portselect",row);
var models = this.modelsList.tablePlugin('getAllData');
$.each(models, function(i, model) {
var row = {
'model': model[1],
'numport': model[2]
};
SetupWizard.setRowDataValue(-1, "apmodels", row, psel, true);
});
}
}
var oldports = SetupWizard.wdlCurrentPorts || [];
SetupWizard.wdlCurrentPorts = this.getCheckedPorts();
var sports = WLModel.getSelectedPorts(wlanname);
var basiccfgid = -1;
var ports = [];
$.each(sports, function(i, port) {
var portnum = parseInt(port['portnum']);
if (contains(portnum, SetupWizard.wdlCurrentPorts)) {
if (port['basiccfgid']) {
var node = WLModel.getBasiccfgNode(port['basiccfgid']);
var wapprof = SetupWizard.getDataValue("wap_prof", node);
var found=false;
if (wapprof != "default") {
var n = null, ix = 0;
while (n = SetupWizard.getRowData(ix++, "wiredlans", SetupWizard.getDataNode("config_wiredlan"))) {
var m = null, iy = 0;
var wid = SetupWizard.getDataValue("wiredid", n);
while (m=SetupWizard.getRowData(iy++, "selectedports", n)) {
var pnum = SetupWizard.getDataValue("portnum", m);
var bid = SetupWizard.getDataValue("basiccfgid", m);
if (bid == port['basiccfgid'] && (wid!=wlanname || !contains(pnum, SetupWizard.wdlCurrentPorts))) {
found=true;
break;
}
}
}
}
if (basiccfgid == -1 && !found && wapprof!="default") {
basiccfgid = port['basiccfgid'];
} else {
ports.push(portnum);
}
} else {
ports.push(portnum);
}
}
});
if (basiccfgid == -1) {
basiccfgid = WLModel.separateBasiccfgForPorts (wlanname, ports);
} else {
var dirty = false;
$.each(oldports, function (i, oport) {
if (oport != SetupWizard.wdlCurrentPorts[i]) {
dirty = true;
}
});
if (dirty) {
ports = SetupWizard.wdlCurrentPorts;
basiccfgid = WLModel.getNewBasiccfgId(wlanname);
basiccfgid = WLModel.separateBasiccfgForPorts (wlanname, ports);
}
}
WLModel.setBasiccfgId(basiccfgid, wlanname, ports, false);
SetupWizard.basiccfgnode = WLModel.getBasiccfgNode(basiccfgid);
if (SetupWizard.portcdgnode!=null) {
var portcfgid = SetupWizard.getDataValue("portcfgid", SetupWizard.portcdgnode);
var found = false;
$.each(sports, function (i, port) {
var portnum = parseInt(port['portnum']);
if (!contains(portnum, SetupWizard.wdlCurrentPorts)) {
if (port['portcfgid'] == portcfgid) {
found = true;
}
}
});
if (found) {
SetupWizard.portcdgnode=null;
}
}
}
this.showModelDialog = function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
var self = this;
SetupWizard.currPanelFunc.buttonAdd.popUpComponent({
controller : {
_constructorController: function() {
var dialogModels = $('.modalNames', $('#portsList'));
var modelsList = $('#wdl_step1_modelsList');
var current = modelsList.tablePlugin('getAllData');
$.each(dialogModels, function(i, val) {
if($(this).children("input").attr('id') == undefined){
var model = "";
}else{
var model = $(this).children("input").attr('id');
}
var start = model.lastIndexOf('[')+1;
var length = model.lastIndexOf(']')-start;
model = model.substr(start,length);
$(this).show();
for (var i = 0; i < current.length; i++) {
if (current[i][1] == model) {
$(this).hide();
break;
}
}
});
$('#wdl_addmodel_confirmed').val('');
$('#addModel_dialog input:checkbox').val([]);
},
actionOk: function () {
SetupWizard.clearerrmsg();
var portsList = $('#portsList');
var modelsList = $('#wdl_step1_modelsList');
var current = modelsList.tablePlugin('getAllData');
var clearData = false;
var maxPorts = 0;
this.$body.find('input:checkbox:checked').each(function(i, input) {
var n = $(input).attr('value');
if (n > maxPorts) {
maxPorts = n;
}
});
if (WLModel.portsConfCount != maxPorts && WLModel.portsConfCount!=0) {
if (!$('#wdl_addmodel_confirmed').val()) {
SetupWizard.openWarningPopup("Changing number of ports will remove previous port configuration in the current group. Click OK to proceed?");
$('#warning_popup').css('top',this.$e.position().top + this.$container.height());
$('#warning_popup').css('left',this.$e.position().left);
$('#wdl_addmodel_confirmed').val(1);
return false;
}
clearData = true;
}
if (clearData) {
WLModel.clearWiredlan();
}
var result = [];
this.$body.find('input').each(function(i, input) {
if ($(input).attr('checked')) {
if($(input).attr('id') == undefined)
var id = "";
else
var id = $(input).attr('id');
var si = id.indexOf('[') + 1;
var ei = id.lastIndexOf(']');
var model = id.slice(si, ei);
var duplicate = false;
for (var i = 0; i < current.length; i++) {
if (current[i][1] == model) {
duplicate = true;
break;
}
}
if (!duplicate) {
var n = $(input).attr('value');
var name = $(input).next('label').text();
result.push([name, model, n]);
}
}
});
modelsList.tablePlugin('addRows', result);
$("#wdl_step1_button_add")[0].button.setState("active");
this.close();
},
actionCancel: function () {
SetupWizard.clearerrmsg();
$("#wdl_step1_button_add")[0].button.setState("active");
this.close();
}
},
view       : '#addModel_dialog .dialog_body',
useClickAway: false,
modal      : true,
width      : 236
})
return true;
}
this.removeModel = function() {
var modelsList = $('#wdl_step1_modelsList');
var current = modelsList.tablePlugin('getAllData');
var rowSelected = $('#wdl_step1_modelsList').tablePlugin('getDataSelected');
var portsFourCount = 0;
$.each(current, function (i, val){
if(val[2]==5)
portsFourCount++;
})
if(rowSelected[0][2]==5 && portsFourCount==1) {
if(confirm('Are you sure to want remove last 4 port model entry?'))
$('#wdl_step1_modelsList').tablePlugin('deleteRowSelected');
} else {
$('#wdl_step1_modelsList').tablePlugin('deleteRowSelected');
}
return false;
}
this.updatePorts = function() {
var maxPorts = 0;
if (isfactoryDefault) {
var allModels = this.modelsList.tablePlugin('getAllData');
$.each(allModels, function(i, data) {
if (data[2] > maxPorts) {
maxPorts = data[2];
}
});
} else {
var wlanname = WLModel.getWiredlanName();
var selectedports = utilRappPE.getDataRows("selectedports", WLModel.getWiredlanNode(wlanname));
maxPorts  = selectedports.length;
}
this.updateCurrentPortsConf(maxPorts);
this.updatePortsConf(maxPorts);
}
this.updateCurrentPortsConf = function(maxPorts) {
this.currentPortsConf.tablePlugin('deleteRowAll');
var ports = WLModel.getCurrentPortConfig();
var result = [];
for (var i = 1; i < maxPorts; i++) {
var port;
if (ports[i]) {
port = ports[i];
} else {
port = WLModel.parseBasiccfg(WLModel.getDefaultBasiccfg(), {'portnum': i});
}
result.push([i, port['_enabled'], port['forward_mode'], port['_access'], port['native_vlan'], port['portspeed'] + '/' + port['portduplex'],
port['_trunk'], port['trunkvlan']]);
}
this.currentPortsConf.tablePlugin('addRows', result);
}
this.updatePortsConf = function(maxPorts) {
if (maxPorts == WLModel.portsConfCount) return;
var tocheck;
if (SetupWizard.wdlCurrentPorts) {
tocheck = SetupWizard.wdlCurrentPorts;
} else {
tocheck = WLModel.getNotConfiguredPorts(maxPorts);
}
var items = $('.items', this.portsConf);
items.empty();
if(!$.browser.msie)
$('.items').css('margin-left', '-2px');
if (maxPorts == 0) {
$('#wdl_ports_to_conf').hide();
} else {
$('#wdl_ports_to_conf').show();
var itemTmpl = $('.item-template', this.portsConf);
for (var i = 1; i < maxPorts; i++) {
var tmpl = itemTmpl.clone();
var id = 'wdl_portsConf[' + i + ']';
var checked = contains(i, tocheck);
$('input', tmpl).attr('id', id).attr('value', i).click(function(){SetupWizard.clearerrmsg(document.getElementById("errormsg"));});
$('label', tmpl).attr('for', id).text('Port ' + i);
tmpl.children().appendTo(items);
$("#wdl_portsConf\\[" + i + "\\]").attr("checked", checked);
}
}
WLModel.portsConfCount = maxPorts;
}
}
function wired_basic() {
this.htmlStr = null;
this.init = function() {
this.accessPorts = $('#wdl_access_ports');
this.uplinkPort = $('#wdl_uplink_port');
if (!utilRappPE.showPage(3, 'wired_lans')) {
this.accessPorts.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
scroll: 18,
cells_width:[35, 45, 60, 140, 40, 105, 150],
header_names:['Port', 'Enabled', 'VLAN', 'Speed/Duplex', 'Trunk', 'Trunk VLANs', 'Troubleshooting Mode'],
title_text: 'Access ports',
handlerSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
this.uplinkPort.tablePlugin({
build_title: true,
build_header: true,
zero_spacing: true,
height: 20,
scroll: 18,
cells_width:[35, 45, 60, 140, 40, 105],
header_names:['Port', 'Enabled', 'VLAN', 'Speed/Duplex', 'Trunk', 'Trunk VLANs'],
title_text: 'Uplink port',
handlerSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
},
handlerDeSelectRow: function() {
SetupWizard.clearerrmsg(document.getElementById("errormsg"));
}
});
var rowOptions = {
preEditingCondition: function() {
if (this.cells.trunk.getCurrentValue()) {
this.cells.trunk_vlans.o.isEditable = true;
} else {
this.cells.trunk_vlans.o.isEditable = false;
}
},
handlerChangeCellEdit: function(cell) {
if (cell.o.name == 'trunk') {
if (cell.getValue()) {
this.cells.trunk_vlans.o.isEditable = true;
this.cells.trunk_vlans.enableEdit();
} else {
this.cells.trunk_vlans.setCurrentValue('');
this.cells.trunk_vlans.setValue('');
this.cells.trunk_vlans.disableEdit(false);
}
}
}
};
var cellsOptions = [
{
type: 'simple',
name: 'port',
indicateEmptyValue: 0
},
{
type: 'checkbox',
resultAsString: false,
name: 'enabled'
},
{
type: 'text',
name: 'vlan',
validation: function(newValue, editObj) {
var isValid = true;
if((newValue!=undefined && newValue!='')) {
if (!(newValue >= 1 && newValue <= 4094)) {
SetupWizard.errmsg("VLAN  must be between 1 and 4094", editObj[0]);
isValid = false;
}
}
return isValid;
}
},
{
type: 'dcombo',
name: 'speed',
combo1Values: WLModel.getSpeedValues(),
combo2Values: WLModel.getDuplexValues(),
validation: function(newValue, editObj) {
var isValid = true;
var value = [];
editObj.children("select").each(function(i, element) {
value.push($(element).val());
});
if(value[0]=='auto' && value[1]!='auto') {
SetupWizard.errmsg("Combining speed of auto with duplex (half/full) is not allowed", editObj[0]);
isValid = false;
}
if(value[0]!='auto' && value[1]=='auto') {
SetupWizard.errmsg("Combining speed (10/100/1000) with auto duplex is not allowed", editObj[0]);
isValid = false;
}
return isValid;
}
},
{
type: 'checkbox',
resultAsString: false,
name: 'trunk'
},
{
type: 'text',
name: 'trunk_vlans',
validation: function(newValue, editObj) {
var isValid = true;
if((newValue!=undefined && newValue!='')) {
var is_valid = true;
if (/^[0-9]+[-,\d1-4]*$/.test(newValue)) {
var str = newValue.split(',');
for (var i = 0; i < str.length; i++) {
str2 = str[i].split('-');
if (str2.length == 2) {
if (parseInt(str2[0]) > 4094 || parseInt(str2[0]) <= 0 || parseInt(str2[1]) > 4094 || parseInt(str2[1]) <= 0 || parseInt(str2[0]) >= parseInt(str2[1])){
is_valid = false;
break;
}
} else {
if (parseInt(str2[0]) > 4094 || parseInt(str2[0]) <= 0) {
is_valid = false;
break;
}
}
}
} else {
is_valid = false;
}
if (!is_valid) {
SetupWizard.errmsg("Trunk VLAN ID should be between 1 and 4094", editObj[0]);
isValid = false;
}
}
return isValid;
}
},
{
type: 'flag',
name: 'rap_backup'
},
{
type: 'hidden',
name: 'basiccfgid'
}
];
this.accessPorts.tablePlugin('setRowOptions', rowOptions);
this.accessPorts.tablePlugin('setCellsOptions', cellsOptions);
this.uplinkPort.tablePlugin('setRowOptions', rowOptions);
this.uplinkPort.tablePlugin('setCellsOptions', cellsOptions.slice(0,6));
var toggle = function() {
$("#wdl_uplink_port_section").toggle();
$("#wdl_show_uplink_port").toggle();
$("#wdl_hide_uplink_port").toggle();
return false;
};
$("#wdl_show_uplink_port").unbind('click').click(toggle);
$("#wdl_hide_uplink_port").unbind('click').click(toggle);
}
this.fillHeader();
this.fill();
}
this.onUnloadPanel = function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
}
this.summary = function(port) {
var info = "";
if (port) {
var portnum = SetupWizard.getDataValue("portnum", port);
info += "Port " +  portnum;
} else {
if (SetupWizard.wdlCurrentPorts) {
$.each(SetupWizard.wdlCurrentPorts, function(i, portnum) {
info += "Port " + portnum + "<br />";
});
}
}
return info;
}
this.validate = function() {
var wap = $('#wdl_access_ports').tablePlugin('getAllData');
for (var i = 0; i < wap.length; i++) {
for (var j = 0; j < wap[i].length; j++) {
if (j == 2) {
if (wap[i][j] != undefined && wap[i][j] != '') {
if (!(wap[i][j] >= 1 && wap[i][j] <= 4094)) {
SetupWizard.errmsg("VLAN  must be between 1 and 4094", this);
return false;
}
}
}
if (j == 3) {
if(wap[i][j][0]=='auto' && wap[i][j][1]!='auto') {
SetupWizard.errmsg("Combining speed of auto with duplex (half/full) is not allowed", this);
return false;
}
}
if (j == 5) {
if (wap[i][j] != undefined && wap[i][j] != '') {
var is_valid = true;
if (/^[0-9]+[-,\d1-4]*$/.test(wap[i][j])) {
var str = wap[i][j].split(',');
for (var a = 0; a < str.length; a++) {
str2 = str[a].split('-');
if (str2.length == 2) {
if (parseInt(str2[0]) > 4094 || parseInt(str2[0]) <= 0 || parseInt(str2[1]) > 4094 || parseInt(str2[1]) <= 0 || parseInt(str2[0]) >= parseInt(str2[1])) {
is_valid = false;
break;
}
} else {
if (parseInt(str2[0]) > 4094 || parseInt(str2[0]) <= 0) {
is_valid = false;
break;
}
}
}
} else {
is_valid = false;
}
if (!is_valid) {
SetupWizard.errmsg("Trunk VLAN ID should be between 1 and 4094", this);
return false;
}
}
}
}
}
return true;
}
this.rowToBasiccfg = function(row) {
var basiccfg = {
'adminstate': row[1] ? 'enabled' : 'disabled',
'portspeed': row[3][0],
'portduplex': row[3][1],
'portmode': row[4] ? 'trunk' : 'access',
'native_vlan': row[2],
'trunkvlan': row[5]
};
return basiccfg;
}
this.eqRow = function(rowA, rowB) {
for (var i = 1; i <= 5; i++) {
if (i != 3 && rowA[i] != rowB[i]
|| i == 3 && (rowA[i][0] != rowB[i][0] || rowA[i][1] != rowB[i][1])) {
return false;
}
}
return true;
}
this.writeDataXML = function() {
var used = {};
var result = this.accessPorts.tablePlugin('getAllData');
for (var i = 0; i < result.length; i++) {
used[i] = false;
}
var groups = [];
var portGroups = [];
var wlanname = WLModel.getWiredlanName();
var wlannode = WLModel.getWiredlanNode(wlanname);
for (var i = 0; i < result.length; i++) {
WLModel.setSelectedPorts(result[i][0], {rap_backup: ( result[i][6] ) ? 'true' : 'false'}, wlannode);
if (used[i]) {
continue;
}
used[i] = true;
var group = [i];
var portGroup = [result[i][0]];
for (var j = i + 1; j < result.length; j++) {
if (used[j]) {
continue;
}
if (this.eqRow(result[i], result[j])) {
used[j] = true;
group.push(j);
portGroup.push(result[j][0]);
}
}
groups.push(group);
portGroups.push(portGroup);
}
var basiccfgid = 0;
for (var i = 0; i < groups.length; i++) {
var currentPortsSettings = this.rowToBasiccfg(result[groups[i][0]]);
var usedBasiccfgIds = WLModel.getUsedBasiccfgIds(wlanname, portGroups[i]);
var basiccfgidSettings = WLModel.getBasiccfg(usedBasiccfgIds[0][0]);
var isEqual = true;
for (var propertyName in currentPortsSettings) {
if (currentPortsSettings[propertyName] != basiccfgidSettings[propertyName]) {
isEqual = false;
break;
}
}
if (!isEqual) {
basiccfgid = WLModel.separateBasiccfgForPorts(wlanname, portGroups[i]);
WLModel.setBasiccfg(basiccfgid, currentPortsSettings);
}
}
if (isfactoryDefault) {
WLModel.setPortcfgId(WLModel.getNewPortcfgId(), wlanname, SetupWizard.wdlCurrentPorts);
}
if (basiccfgid) {
SetupWizard.basiccfgnode =WLModel.getBasiccfgNode(basiccfgid)
}
result = this.uplinkPort.tablePlugin('getAllData');
result = result[0];
var usedBasiccfgIds = WLModel.getUsedBasiccfgIds(wlanname,[0]);
var basiccfgid = usedBasiccfgIds[0][0];
if (basiccfgid)
WLModel.setBasiccfg(basiccfgid, this.rowToBasiccfg(result));
}
this.fillHeader = function() {
var info = "";
if (SetupWizard.wdlCurrentPorts != null) {
for (var i = 0; i < SetupWizard.wdlCurrentPorts.length; i++) {
if (i == 0) {
info += "Port ";
} else {
if (i != SetupWizard.wdlCurrentPorts.length - 1) {
info += ", Port ";
} else {
info += " and Port ";
}
}
info += SetupWizard.wdlCurrentPorts[i];
}
}
$('.rap_portsdiv').text(info);
}
this.fill = function() {
var ports = WLModel.getCurrentPortConfig();
this.accessPorts.tablePlugin('deleteRowAll');
var result = [];
if (SetupWizard.wdlCurrentPorts != null) {
$.each(SetupWizard.wdlCurrentPorts, function(j, i) {
if (ports[i]) {
var port = ports[i];
result.push([i, port['_enabled'], port['native_vlan'], [port['portspeed'], port['portduplex']],
port['_trunk'], port['trunkvlan'], port['rap_backup'], port['basiccfgid']]);
}
});
}
this.accessPorts.tablePlugin('addRows', result);
this.uplinkPort.tablePlugin('deleteRowAll');
result = [];
$.each(ports, function(i, port) {
if (port['uplink_port'] == 'true') {
result.push([i, port['_enabled'], port['native_vlan'], [port['portspeed'], port['portduplex']],
port['_trunk'], port['trunkvlan'], port['basiccfgid']]);
}
});
this.uplinkPort.tablePlugin('addRows', result);
}
}
function wired_access() {
this.htmlStr = null;
this.init = function() {
var ports = WLModel.getCurrentPortConfig();
if (SetupWizard.wdlCurrentPorts) {
var portnum = SetupWizard.wdlCurrentPorts[0];
}
var accessCurrent = ports[portnum] ? ports[portnum]['accessctrl'] : null;
var accessDefault = 'static';
var fwdmode = ports[portnum] ? ports[portnum]['forward_mode'] : "split-tunnel";
this.lic = SetupWizard.isLicInstalled("Policy Enforcement Firewall");
var disabled = {'static': false, 'user_auth': false, 'trusted': false};
var accessDisplay = true;
switch (fwdmode) {
case 'tunnel':
if (this.lic) {
accessDefault = 'static';
} else {
disabled['user_auth'] = true;
accessDefault = 'trusted';
}
accessDisplay = true;
break;
case 'split-tunnel':
disabled['trusted'] = true;
accessDefault = 'static';
accessDisplay = true;
break;
case 'bridge':
disabled['trusted'] = true;
disabled['user_auth'] = true;
disabled['static'] = true;
accessDefault = 'static';
accessDisplay = false;
document.getElementById('msg').innerHTML = "<p> In Bridge Mode,  all users are assigned a statically specified role (Configured in step 7) </p>"
break;
}
WebUtil.show("access", accessDisplay);
WebUtil.show("msg", !accessDisplay);
var access = (accessCurrent != null && !disabled[accessCurrent]) ? accessCurrent : accessDefault;
for (opt in disabled) {
WebUtil.show("wdl_" + opt, !disabled[opt]);
}
var flagShow = false;
if (utilRappPE.showPage(4, 'wired_lans')) {
flagShow = true;
}
$("input[name='wdl_accessmethod']").val([access]);
this.fillHeader();
if (flagShow) return;
if(!$.browser.msie) {
$('#wdl_user_auth').css('margin-left', '-2px');
$('#wdl_trusted').css('margin-left', '-2px');
$('#wdl_static').css('margin-left', '-2px');
}
}
this.onUnloadPanel = function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
}
this.summary = function(port) {
var info = "";
var access = "";
if (port) {
var basiccfgid = SetupWizard.getDataValue("basiccfgid", port);
if (basiccfgid && basiccfgid.length > 0) {
var accessctrl = SetupWizard.getDataNode("accessctrl", WLModel.getBasiccfgNode(basiccfgid));
var authmeth = SetupWizard.getDataValue("method", accessctrl);
access = authmeth ? authmeth : "static";
}
} else {
var ports = WLModel.getCurrentPortConfig();
if (SetupWizard.wdlCurrentPorts) {
var portnum = SetupWizard.wdlCurrentPorts[0];
}
access = ports[portnum] ? ports[portnum]['accessctrl'] : "static";
}
if (access == 'static') {
info = 'Static Role Assignment';
} else if (access == 'user-auth') {
info = 'User Authentication';
} else if (access == 'trusted') {
info = 'Trusted';
}
return info;
}
this.validate = function() {
return true;
}
this.getSelectedMethod = function() {
return $("input[name='wdl_accessmethod']:checked").val();
}
this.writeDataXML = function() {
var access = this.getSelectedMethod();
var wlanname = WLModel.getWiredlanName();
var currentPorts = SetupWizard.wdlCurrentPorts;
var port = WLModel.getCurrentPortConfig()[currentPorts[0]];
var accessOld = port['accessctrl'];
if (access != accessOld) {
var basiccfgIds = WLModel.getUsedBasiccfgIds(wlanname, currentPorts);
var currentPortConfig = WLModel.getCurrentPortConfig();
var usedBasiccfgIds = {};
$.each(currentPorts, function(i, data){
var basiccfgId = currentPortConfig[data]["basiccfgid"];
if (contains(basiccfgId, basiccfgIds[1])) {
if (usedBasiccfgIds[basiccfgId]== undefined) {
var newBasicfgId = WLModel.getNewBasiccfgId();
WLModel.setBasiccfgId(newBasicfgId, wlanname, data, true, basiccfgId);
usedBasiccfgIds[basiccfgId] = newBasicfgId;
basiccfgId = newBasicfgId;
} else {
basiccfgId = usedBasiccfgIds[basiccfgId];
}
var wlannode = WLModel.getWiredlanNode(wlanname);
WLModel.setSelectedPorts(data, {basiccfgid: basiccfgId }, wlannode);
}
SetupWizard.basiccfgnode = WLModel.getBasiccfgNode(basiccfgId);
var basiccfgNode = WLModel.getBasiccfgNode(basiccfgId);
SetupWizard.setDataValue("method", access, SetupWizard.getDataNode("accessctrl", basiccfgNode), true);
});
}
var currportcfg = WLModel.separatePortcfgForPorts(wlanname, SetupWizard.wdlCurrentPorts, access);
SetupWizard.portcdgnode = WLModel.getPortcfgNode(currportcfg);
var node = SetupWizard.getDataNode("config_wiredlan");
if (!isfactoryDefault && access == 'trusted') {
SetupWizard.getDataNode("portcfgid", node).setAttribute("flag", "delete");
}
var fwdmode = SetupWizard.getDataValue("fwdmode", SetupWizard.getDataNode('forward_mode', SetupWizard.basiccfgnode));
if((fwdmode == "split-tunnel") && (SetupWizard.currentRole!= ''))
SetupWizard.setDataValue("pre_authroleint", SetupWizard.currentRole, SetupWizard.portcdgnode);
if (access == 'static') {
SetupWizard.setDataValue("method", "", SetupWizard.portcdgnode);
SetupWizard.setDataValue("authsrv_code", "", SetupWizard.portcdgnode);
utilRappPE.clearAllRows("servers", SetupWizard.portcdgnode);
if (!this.lic) {
SetupWizard.setDataValue("default_role", "logon", SetupWizard.portcdgnode);
}
}
}
this.fillHeader = function() {
$('.saucetxt').text(SetupWizard.currentGroup);
$('.saucetxt').css('color','#2222CC');
var info = "";
if (SetupWizard.wdlCurrentPorts != null) {
for (var i = 0; i < SetupWizard.wdlCurrentPorts.length; i++) {
if (i == 0) {
info += "Port ";
} else {
if (i != SetupWizard.wdlCurrentPorts.length - 1) {
info += ", Port ";
} else {
info += " and Port ";
}
}
info += SetupWizard.wdlCurrentPorts[i];
}
}
$('.rap_portsdiv').text(info);
}
}
function config_wiredlan_finish() {
this.htmlStr = null;
this.init = function() {
var oemelt = document.getElementById("oemtxt");
if (!utilRappPE.showPage(9, 'wired_lans')) {
$("#wired_lans_again").click(function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
SetupWizard.chknavigate('LOOP');
SetupWizard.wdlCurrentPorts = null;
})
$("#wired_lans_continue").click(function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
SetupWizard.chknavigate('NEXT');
})
$("#wired_lans_finish").click(function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
SetupWizard.chknavigate('FINISH');
})
if (isfactoryDefault) {
$("#wired_lans_skip").click(function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
Util.jumpForwardTo("config_raps")
SetupWizard.wdlCurrentPorts = null;
})
} else {
$("#wired_lans_skip").parent('p').hide();
}
} else {
$('#wired_lans_grp').html(SetupWizard.currentGroup);
$('#wired_lans_again #wiredLansGrp').html(SetupWizard.currentGroup);
}
$('.rap_grpdiv').text(SetupWizard.currentGroup);
if (oemelt) {
oemelt.innerHTML = " "+WebUtil.switchKeyword+" ";
}
}
this.onUnloadPanel = function() {
utilRappPE.moveTemplatesInStorage('wired_lans');
}
this.summary = function(pWlan) {
return "";
}
this.validate = function() {
return true;
}
this.writeDataXML = function() {
var wlanname = WLModel.getWiredlanName();
var wlannode = WLModel.getWiredlanNode(wlanname);
for (var i=0; i<SetupWizard.wdlCurrentPorts.length; i++) {
var portnum = SetupWizard.wdlCurrentPorts[i];
var pnode = WLModel.getSelectedPortsNode(portnum, wlannode);
pnode.setAttribute("flag", "add");
}
}
}
