
readable = {
document: null
}
readable.nameval = function(text, value, attrs) {
var doc = self.readable.document;
var row = doc.createElement('div');
$(row).attr('class', 'wips_sb_nameval');
if (defined(attrs))
$.each(attrs, function(i, attr) {
$(row).attr(attr[0], attr[1]);
});
var nv = doc.createElement('div');
$(nv).html(text);
$(row).append(nv);
nv = doc.createElement('div');
$(nv).html(value);
$(row).append(nv);
return row;
}
readable.imgval = function(text, checked, attrs) {
var doc = self.readable.document;
var value = '';
if (checked == true) {
value = '<img src="/images/checkmark.jpg" />';
}
var d = self.readable.nameval(value, text, attrs);
var f = $(d).find('div:first');
f.addClass('image')
return d;
}
buildReadable = function(doc) {
var s = WIPS.App.Storage;
var month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var d = new Date();
var formatedDate = d.getDate() + ' ' + month[d.getMonth()] + ' ' + d.getFullYear() + ' ' + d.getHours() + ':' + d.getMinutes()
readable.document = document;
$container = $('<div />');
$header = $('<div class="wips_summary_header" />');
$header.append('<div class="wips_summary_title" style="width:205px; font-weight: bold;">WIP Policy Configuration</div>');
$header.append('<div class="wips_summary_date" style="width:195px; text-align: center;">' + formatedDate + '</div>');
if(oem_shortname.match("Alcatel"))
$header.append('<div class="wips_summary_logo" style="width:85px;"><img src="/images/alcatel-apwizardlogo.jpg" alt="Alcatel" style="float:right;"/></div>');
else if(oem_shortname.match("Aruba"))
$header.append('<div class="wips_summary_logo" style="width:91px;"><img src="/images/aruba_logo.gif" alt="Aruba" style="float:right;"/></div>');
var $w = $('<div class="wips_summary_body" style="clear: both;">');
$w.append('<div class="headline">Rogue Classification</div>');
var hasRogueRules = false;
if (s.rogueRulesDeleted.length > 0) {
$w.append('<div class="mod_rule_title">Deleted Rules</div>');
var del_rul_len = s.rogueRulesDeleted.length - 1;
$.each(s.rogueRulesDeleted, function(i, val) {
var separator = (del_rul_len == i) ? '' : ',';
$w.append('<div class="deleted_rules">' + val.rogue_name + separator + '</div>');
});
hasRogueRules = true;
}
if (s.rogueRules.length > 0) {
var $update_rules = $('<div>');
var $unchanged_rules = $('<div>');
var has_updated   = false;
var has_unchanged = false;
for (var ri in s.rogueRules) {
var rule = s.rogueRules[ri];
var $div = $('<div class="rule_container">');
var rd = rule.data;
$div.append('<div class="rule_name"> ' + rd.rogue_name + ':</div>');
var str = ((rd.rogue_apsnumber.least != '') ? 'At least ' : 'At most ') +
((rd.rogue_apsnumber.least != '') ? rd.rogue_apsnumber.least : rd.rogue_apsnumber.most);
$div.append('<div class="rule_numb_of_disc name_column"># of discovering APs:</div>');
$div.append('<div class="rule_numb_of_disc value_column">' + str + '</div>');
str = '';
if (rd.rogue_signal.min == '' || rd.rogue_signal.max == '')
str = ((rd.rogue_signal.min != '') ? 'Min ' : 'Max ') +
((rd.rogue_signal.min != '') ? rd.rogue_signal.min : rd.rogue_signal.max) + ' dBm';
else
str = rd.rogue_signal.min + ' to ' + rd.rogue_signal.max + ' dBm';
$div.append('<div class="rule_signal_strg name_column">Signal strength:</div>');
$div.append('<div class="rule_signal_strg value_column">' + str + '</div>');
var str = (rd.rogue_ssid.match) ? 'Match ' : 'Does not match ';
str += rd.rogue_ssid.list.join(', ');
$div.append('<div class="rule_ssid name_column">SSIDs:</div>');
$div.append('<div class="rule_ssid value_column">' + str + '</div>');
$div.append('<div class="rule_classification name_column">Classification:</div>');
$div.append('<div class="rule_classification value_column">' + rd.rogue_classification + '</div>');
var confValueUnit = (rd.rogue_confidence == $.ui.tablePlugin.cellDefaults.indicateEmptyValue) ? '' : '%' ;
$div.append('<div class="rule_conf_level name_column">Confidence level:</div>');
$div.append('<div class="rule_conf_level value_column">' + rd.rogue_confidence + confValueUnit + '</div>');
$div.append('<div class="rule_enabled name_column">Enabled:</div>');
$div.append('<div class="rule_enabled value_column">' + ((rd.rogue_enabled == 'true') ? 'Yes' : 'No') + '</div>');
if (rule.action == 'unchanged') {
$unchanged_rules.append($div);
has_unchanged = true;
} else {
$update_rules.append($div);
has_updated = true;
}
}
if (has_unchanged) {
$w.append('<div class="mod_rule_title">Unmodified Rules</div>');
$w.append($unchanged_rules);
}
if (has_updated) {
$w.append('<div class="mod_rule_title modified_rules">Modified Rules</div>');
$w.append($update_rules);
}
hasRogueRules = true;
}
str = '';
$.each(s.newPolicies, function(i, val) {
if (str != '')
str += ',<br />';
str += i;
});
if (str != '') {
$w.append('<div class="new_policies name_column">New policies:</div>');
$w.append('<div class="new_policies value_column">' + str + '</div>');
hasRogueRules = true;
}
if (!hasRogueRules) {
$w.append('<div>No rogue classification rules defined</div>');
}
str = '';
$.each(s.clonedPolicies, function(i, val) {
if (str != '')
str += ',<br />';
str += i + ' (from profile <i>' + val.source + '</i>)';
});
if (str != '') {
$w.append('<div class="cloned_policies name_column">Clonoed policies:</div>');
$w.append('<div class="cloned_policies value_column">' + str + '</div>');
}
str = '';
$.each(s.deletedPolicies, function(i, val) {
if (str != '')
str += ',<br />';
str += i;
});
if (str != '') {
$w.append('<div class="deleted_policies name_column">Deleted policies:</div>');
$w.append('<div class="deleted_policies value_column">' + str + '</div>');
}
var i = 1;
for (var ri in s.changedPolicies) {
var pol = s.changedPolicies[ri];
$w.append('<div class="policy_name">Policy <span class="selectedWIPSName">' + ri + '</span></div>');
$w.append('<div class="hor_line" />');
if (pol.ap_groups.length > 0) {
$w.append('<div class="assigned_ap_grp name_column">Assigned AP Groups:</div>');
var assigned_ap_grps_length = pol.ap_groups.length - 1;
var $ap_grp_container = $('<div class="assigned_ap_grp_container">');
$.each(pol.ap_groups, function(i, val) {
var separator = (assigned_ap_grps_length == i) ? '' : ',';
$ap_grp_container.append('<div class="assigned_ap_grp_value">' + val + separator + '</div>');
});
var $values = $('<div class="assigned_ap_grp value_column">').append($ap_grp_container);
$w.append($values);
}
$w.append('<div class="h_title infrastructure">Infrastructure</div>');
$w.append('<div class="infrastructure name_column">Infrastructure:</div>');
$w.append('<div class="infrastructure value_column">' + ((pol.winf.multi_vendor) ? 'Multi-vendor' : 'All Aruba APs') + '</div>');
if (pol.winf.multi_vendor) {
str = '';
for (var ri in pol.winf.encryption_method) {
if (pol.winf.encryption_method[ri] == false)
continue;
if (str != '')
str += ', ';
str += ri;
}
$w.append('<div class="encrypt name_column">Encryption method:</div>');
$w.append('<div class="encrypt value_column">' + str + '</div>');
$w.append('<div class="winf_ssids name_column">SSIDs:</div>');
$w.append('<div class="winf_ssids value_column">' + pol.winf.assign_ssid.join(', ') + '</div>');
$w.append('<div class="channels_a name_column">Channels a:</div>');
$w.append('<div class="channels_a value_column">' + pol.winf.a_channel.split(':').join(', ') + '</div>');
$w.append('<div class="channels_b_g name_column">Channels b/g:</div>');
$w.append('<div class="channels_b_g value_column">' + pol.winf.g_channel.split(':').join(', ') + '</div>');
$w.append('<div class="wifi_n name_column">802.11n:</div>');
$w.append('<div class="wifi_n value_column">' + ((pol.winf.n11_active) ? 'Active' : 'Not active') + '</div>');
}
$w.append('<div class="h_title intrusion">Intrusion detection</div>');
$w.append('<div class="protect_level name_column">Detection level for infrastructure:</div>');
$w.append('<div class="protect_level value_column">' + ((pol.intrusion.struct_isCustom)? 'Custom' : pol.intrusion.struct_vsMode) + '</div>');
for (var ri in pol.intrusion.struct_rlist) {
var item = pol.intrusion.struct_rlist[ri];
$w.append(self.readable.imgval(item.name, item.checked));
}
$w.append('<div class="protect_level name_column">Detection level for clients:</div>');
$w.append('<div class="protect_level value_column">' + ((pol.intrusion.clients_isCustom)? 'Custom' : pol.intrusion.clients_vsMode) + '</div>');
for (var ri in pol.intrusion.clients_rlist) {
var item = pol.intrusion.clients_rlist[ri];
$w.append(self.readable.imgval(item.name, item.checked));
}
$w.append('<div class="h_title">Protection</div>');
$w.append('<div class="protect_level name_column">Protection level for infrastructure:</div>');
$w.append('<div class="protect_level value_column">' + ((pol.protection.isCustom)? 'Custom' : pol.protection.vsMode) + '</div>');
for (var ri in pol.protection.rlist) {
var item = pol.protection.rlist[ri];
$w.append(self.readable.imgval(item.name, item.checked));
}
$w.append('<div class="protect_level name_column">Protection level for clients:</div>');
$w.append('<div class="protect_level value_column">' + ((pol.protection.clients_isCustom)? 'Custom' : pol.protection.clients_vsMode) + '</div>');
for (var ri in pol.protection.clients_rlist) {
var item = pol.protection.clients_rlist[ri];
$w.append(self.readable.imgval(item.name, item.checked));
}
if (pol.protection.containment_unfolded) {
$w.append('<div class="wired_cont name_column">Wired containment:</div>');
$w.append('<div class="wired_cont value_column">' + ((pol.protection.containment_wired == 'true')? 'On' : 'Off') + '</div>');
$w.append('<div class="wireless_cont_cont name_column">Wireless containment:</div>');
$w.append('<div class="wireless_cont value_column">' + pol.protection.containment_wireless + '</div>');
}
}
$container.append($header);
$container.append($w);
return $container;
}
