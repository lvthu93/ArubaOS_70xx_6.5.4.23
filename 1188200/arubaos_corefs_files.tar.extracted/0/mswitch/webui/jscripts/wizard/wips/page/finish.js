
function Page_Finish() {
var self = this;
var $summary;
var printPage;
self.show = function() {
this.initCopy();
}
self.hide = function () {
var isError = false;
return !isError;
}
self.initCopy = function () {
WIPS.cp().winf = WIPS.cp().winf || {};
WIPS.Page.disableNavButtons();
self.setupDataProxy = new WIPS.Model.SetupDataProxy (self.start, function(){alert ( 'AJAX error(finish.js)' )});
}
self.start = function () {
WIPS.Page.enableNavButtons();
self.$c = $("#content-wrapper #finish");
var xmlDoc = self.setupDataProxy.getData();
self.buildWorkflow(xmlDoc);
WIPS.App._finishXML = xmlDoc;
$summary = buildReadable(document);
self.$c.find('.wips_finish_summaryview').allowSelection();
self.$c.find('.wips_finish_summaryview').append($summary);
$('.wips_repeat_link').click(self.doitAgain);
WIPS.cpSave();
self.$c.show();
$('#finish .popup-settings').bind('click', function () {
printPage = window.open("","displayWindow","scrollbars,resizable=yes,menubar=yes,status=no,directories=no,location=no,width=700,height=400");
printPage.document.open();
self.printHTML("<html><head><title>AP Wizard Summary</title>");
self.printHTML("<link rel='stylesheet' media='all' type='text/css' href='/clilib/wips_main.css' />");
self.printHTML("<link rel='stylesheet' media='all' type='text/css' href='/clilib/wips_print.css' /></head><body>");
self.printHTML('<div class="wips_finish_summaryview">');
self.printHTML($summary.html());
self.printHTML('</div>');
self.printHTML("</body></html>");
printPage.document.close();
printPage.focus();
});
}
self.printHTML = function (value) {
printPage.document.write(value);
}
self.doitAgain = function() {
WIPS.Page.openPage(1);
WIPS.Page.currentMenuIsLast();
}
self.buildWorkflow = function(xml) {
var s = WIPS.App.Storage;
var w = $('workflow', xml);
var $cr = w.find('config_rules');
for (var ri in s.rogueRulesDeleted) {
var rule = s.rogueRulesDeleted[ri];
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var action = xml.createElement('action');
var rule_name = xml.createElement('rule_name');
$(action).text(rule.action);
$(rule_name).text(rule.rogue_name);
$(row).append(action).append(rule_name);
$cr.append(row);
}
for (var ri in s.rogueRules) {
var rule = s.rogueRules[ri];
if (rule.action == 'unchanged')
continue;
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var node = xml.createElement('action');
$(node).text(rule.action);
$(row).append(node);
var rd = rule.data;
node = xml.createElement('rule_name');
$(node).text(rd.rogue_name);
$(row).append(node);
node = xml.createElement('min_max');
$(node).text((rd.rogue_apsnumber.most != '') ? 'max' : 'min');
$(row).append(node);
node = xml.createElement('min_max_num');
$(node).text((rd.rogue_apsnumber.least != '') ?
rd.rogue_apsnumber.least :
rd.rogue_apsnumber.most);
$(row).append(node);
node = xml.createElement('min_signal');
$(node).text(rd.rogue_signal.min);
$(row).append(node);
node = xml.createElement('max_signal');
$(node).text(rd.rogue_signal.max);
$(row).append(node);
node = xml.createElement('SSID_match');
$(node).text(rd.rogue_ssid.match.toString());
$(row).append(node);
node = xml.createElement('config_ssid');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'SSID_list');
for (var si in rd.rogue_ssid.list) {
var ssid_name = rd.rogue_ssid.list[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('SSID');
$(ssn).text(ssid_name);
$(sn).append(ssn);
$(node).append(sn);
}
$(row).append(node);
node = xml.createElement('classification');
$(node).text(rd.rogue_classification);
$(row).append(node);
node = xml.createElement('confidence');
$(node).text(rd.rogue_confidence);
$(row).append(node);
node = xml.createElement('enable');
$(node).text(rd.rogue_enabled);
$(row).append(node);
$cr.append(row);
}
$cr = w.find('config_new_profile');
for (var ri in s.newPolicies) {
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var policy_name = xml.createElement('profile_name');
$(policy_name).text(ri);
$(row).append(policy_name);
$cr.append(row);
}
$cr = w.find('config_clone_profile');
for (var ri in s.clonedPolicies) {
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var from_name = xml.createElement('clone_from_profile');
$(from_name).text(s.clonedPolicies[ri].source);
$(row).append(from_name);
var policy_name = xml.createElement('profile_name');
$(policy_name).text(ri);
$(row).append(policy_name);
$cr.append(row);
}
$cr = w.find('config_delete_profile');
for (var ri in s.deletedPolicies) {
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var policy_name = xml.createElement('profile_name');
$(policy_name).text(ri);
$(row).append(policy_name);
if (s.deletedPolicies[ri]['apgroups'] && s.deletedPolicies[ri]['apgroups'].length > 0) {
var apgroups = xml.createElement('unassigned_ap_groups');
for (var i = 0; i< s.deletedPolicies[ri]['apgroups'].length; i++) {
var apgroupsRow = xml.createElement('row');
apgroupsRow.setAttribute("flag", "add");
var ap_group_name = xml.createElement('ap_group_name');
$(ap_group_name).text(s.deletedPolicies[ri]['apgroups'][i][0]);
$(apgroupsRow).append(ap_group_name);
$(apgroups).append(apgroupsRow);
}
$(row).append(apgroups);
}
$cr.append(row);
}
$cr = w.find('config_general_params');
for (var ri in s.changedPolicies) {
var pol = s.changedPolicies[ri];
var row = xml.createElement('row');
row.setAttribute("flag", "add");
var node = xml.createElement('profile_name');
$(node).text(ri);
$(row).append(node);
node = xml.createElement('assigned_ap_groups');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'ap_group_list');
for (var si in pol.ap_groups) {
var ap_name = pol.ap_groups[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('ap_group_name');
$(ssn).text(ap_name[0]);
$(sn).append(ssn);
$(node).append(sn);
}
$(row).append(node);
node = xml.createElement('unassigned_ap_groups');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'ap_group_list');
for (var si in pol.unassigned_ap_groups) {
var ap_name = pol.unassigned_ap_groups[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('ap_group_name');
$(ssn).text(ap_name);
$(sn).append(ssn);
$(node).append(sn);
}
$(row).append(node);
var node = xml.createElement('multi_vendor');
$(node).text(pol.winf.multi_vendor.toString());
$(row).append(node);
node = xml.createElement('encryption_method');
$.each(pol.winf.encryption_method, function(i, val) {
var sn = xml.createElement(i);
$(sn).text(val.toString());
$(node).append(sn);
});
$(row).append(node);
node = xml.createElement('assign_ssid');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'SSID_list');
for (var si in pol.winf.assign_ssid) {
var s_name = pol.winf.assign_ssid[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('SSID');
$(ssn).text(s_name[0]);
$(sn).append(ssn);
$(node).append(sn);
}
$(row).append(node);
node = xml.createElement('a_channel');
$(node).text(pol.winf.a_channel);
$(row).append(node);
node = xml.createElement('g_channel');
$(node).text(pol.winf.g_channel);
$(row).append(node);
node = xml.createElement('n11_active');
$(node).text(pol.winf.n11_active.toString());
$(row).append(node);
var page_node = xml.createElement('Intrusion_Infra_details');
node = xml.createElement('ID_Infra_SSID');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'SSID_list');
for (var si in pol.intrusion.ssid) {
var s_name = pol.intrusion.ssid[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('SSID');
$(ssn).text(s_name[0]);
$(sn).append(ssn);
$(node).append(sn);
}
$(page_node).append(node);
node = xml.createElement('ID_Infra_list');
$(node).text(pol.intrusion.struct_list);
$(page_node).append(node);
$(row).append(page_node);
node = xml.createElement('Intrusion_Client_details');
$(node).text(pol.intrusion.clients_list);
$(row).append(node);
var page_node = xml.createElement('Protection_Infra_details');
node = xml.createElement('P_Infra_SSID');
$(node).attr('type', 'table');
$(node).attr('rowtype', 'SSID_list');
for (var si in pol.protection.ssid) {
var s_name = pol.protection.ssid[si];
var sn = xml.createElement('row');
sn.setAttribute("flag", "add");
var ssn = xml.createElement('SSID');
$(ssn).text(s_name[0]);
$(sn).append(ssn);
$(node).append(sn);
}
$(page_node).append(node);
node = xml.createElement('P_Infra_list');
$(node).text(pol.protection.list);
$(page_node).append(node);
$(row).append(page_node);
node = xml.createElement('Protection_Client_details');
$(node).text(pol.protection.clients_list);
$(row).append(node);
node = xml.createElement('wired_containment');
$(node).text(pol.protection.containment_wired);
$(row).append(node);
node = xml.createElement('wireless_containment');
$(node).text(pol.protection.containment_wireless);
$(row).append(node);
$cr.append(row);
}
}
}
