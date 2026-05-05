function debug (e, dir) {
if(window.console){
if (dir)
console.dir(e);
else
console.log(e);
}
};
$(document).ready(init);
function init () {
BWCalc.main()
disableMouseSelection();
};
var XML_PATH = '/screens/wzxml/';
var xml_help_file = 'bwcalc_help.xml';
var BWCalc = {
main: function() {
this.selected_tab = 'single';
this.single_tab = $('#single_application_tab');
this.multi_tab = $('#multiple_applications_tab');
this.single_app = $('#single_application');
this.multi_app = $('#multiple_application');
this.single_help = $('#helpSingle');
this.multi_help = $('#helpMulti');
var xml_help = $.fn.LoadXmlFile( {xmlUrl: XML_PATH + xml_help_file} );
this.single_help.html($('helpSingle helpText', xml_help).text());
this.multi_help.html($('helpMulti helpText', xml_help).text());
this.single_tab.bind('click', function () {BWCalc.openTab('single');})
this.multi_tab.bind('click', function () {BWCalc.openTab('multi');})
this.dependency_list = {
spectrum: {
'null'   : [] ,
'2.4' : BWCalc.Data.spectrum[0],
'5'   : BWCalc.Data.spectrum[1]
},
rate: {
'null'    : [] ,
'802.11b' : BWCalc.Data.rate[1],
'802.11a' : BWCalc.Data.rate[0],
'802.11g' : BWCalc.Data.rate[0],
'802.11n' : BWCalc.Data.rate[0]
}
};
this.singleObj.init();
this.multiObj.init();
},
Data: {
band: new Array(
{label:'2.4Ghz', value: 2.4},
{label: '5Ghz', value: 5 }
),
spectrum: new Array (
[ '802.11b', '802.11g', '802.11n' ],
[ '802.11a', '802.11n' ]
),
rate : new Array (
[ 6, 9, 12, 18, 24, 36, 48, 54 ],
[ 1, 2, 5.5, 11 ]
),
protocol : new Array(
'SIP',
'Cisco - Skinny',
'Avaya - H.323',
'Spectralink',
'Alcatel - NoE',
'Vocera'
),
codec: new Array(
{label:'G711-64kbps', value: 64 },
{label:'G729A-8kbps', value: 8 },
{label:'G728-16kbps', value: 16 },
{label:'G723.1a-6.3kbps', value: 6.3 },
{label:'AMR-12.2kbps', value: 12.2 }
),
sample: [
{label:'10ms', value: 10 },
{label:'20ms', value: 20 },
{label:'30ms', value: 30 },
{label:'40ms', value: 40 }
]
},
singleObj: {
init: function() {
var panel = new BWCalc.fieldsPanelSingle();
panel.init($('div.single_app_body'));
this.chart.init();
var self = this;
this.calculate = function(result) {
if (result.isDefined) {
self.chart.refresh(result);
} else {
self.chart.notReadyState();
}
}
panel.addHandler('calculate', this.calculate);
},
chart: {
init: function() {
this.single_informer_ready = $('#single_app_informer .chart_ready');
this.single_informer_not_ready = $('#single_app_informer .chart_not_ready');
this.single_informer_calls = $('#single_app_informer .informer_total_calls');
this.single_informer_avaible = $('#single_app_informer .informer_avaible_bw');
},
refresh: function(data) {
this.single_informer_calls.text(data['calls']);
this.single_informer_avaible.text(data['total']+' Mbps');
this.readyState();
},
readyState: function() {
this.single_informer_not_ready.hide();
this.single_informer_ready.show();
},
notReadyState: function () {
this.single_informer_ready.hide();
this.single_informer_not_ready.show();
}
}
},
multiObj: {
init: function() {
var panelID = 1;
this.panels = [];
var self = this;
this.chart.init();
this.wirelessCalcHandler = function(result) {
self.showResult();
};
this.panelsCalcHandler = function(result) {
self.showResult();
};
this.enableOrDisableHandler = function() {
self.showResult();
};
this.deleteHanlder = function(panel) {
for (var i=0; i < self.panels.length; i++) {
if (self.panels[i].id == panel.id) {
self.panels.splice(i, 1);
break;
}
}
self.showResult();
};
this.showResult = function() {
var flag_isDefined = true;
var wirelessResult = this.WireleesPanel.getResult();
if (wirelessResult.isDefined) {
var projectsResults = {
total        : wirelessResult.ab,
used         : 0,
applications : 0,
calls        : 0
};
for (var i = 0; i < this.panels.length; i++) {
if (this.panels[i].isDisabled()) {
var panelResult = this.panels[i].getResult();
if (panelResult.isDefined) {
projectsResults.used  += ( panelResult.app * 1 );
projectsResults.calls  += ( panelResult.calls * 1 );
projectsResults.applications++;
} else {
flag_isDefined = false;
break;
}
}
};
if (projectsResults.applications == 0) {
flag_isDefined = false;
}
} else {
flag_isDefined = false;
}
if (flag_isDefined) {
projectsResults.used= Math.round(projectsResults.used * 1000);
projectsResults.used /= 1000 * 1000;
this.chart.refresh(projectsResults);
} else {
this.chart.notReadyState();
}
};
this.WireleesPanel = new BWCalc.fieldsPanelWireless();
this.WireleesPanel.init($('div.line-separator'));
this.WireleesPanel.addHandler('calculate', this.wirelessCalcHandler);
this.$panelsContainer = $('#multiple_application .app_scroll');
this.$app_pattern = $('#multiple_application .pattern');
this.$add_button = $('#add_multi_app');
this.$add_button.click(function(){
var newPanel = self.$app_pattern.clone().removeClass('pattern');
disableMouseSelection(newPanel.find('input:text'));
self.$panelsContainer.append(newPanel);
var newObjPanel = new BWCalc.fieldsPanelMulti();
newObjPanel.init(newPanel, panelID++);
newObjPanel.addHandler('calculate', self.panelsCalcHandler);
newObjPanel.addHandler('enableOrDisable', self.enableOrDisableHandler);
newObjPanel.addHandler('delete', self.deleteHanlder);
self.panels.push(newObjPanel);
self.showResult();
});
this.$add_button.click();
},
chart: {
init: function() {
this.multi_chart = $('#multi_chart');
this.multi_total = $('#multiple_app_informer .informer_total_bw span');
this.multi_usage = $('#multiple_app_informer .informer_used_bw span');
this.multi_informer_text = $('#multiple_app_informer .informer_text');
this.multi_informer_results = $('#multiple_app_informer .informer_results');
this.multi_unused = $('#multiple_app_informer .results_unused');
this.multi_used = $('#multiple_app_informer .results_used');
this.multi_informer_status = $('#multiple_app_informer .informer_status span');
},
refresh: function (data) {
var values = [];
var persent = 100 / data['total'];
var used_persent = parseInt(data['used']*persent);
var unused_persent = used_persent >100 ? 0 : 100-used_persent;
var slice_colors = ['#0f0', '#f00', '#999'];
values = [used_persent, 0, unused_persent];
if (data['used'] > data['total']) {
values = [0, used_persent, unused_persent];
this.multi_used.removeClass('blue').addClass('red bold');
this.multi_usage.parent('span').removeClass('blue').addClass('red');
this.multi_used.text('Available bandwidth exceeded by '+(used_persent-100)+'%');
this.multi_unused.html('&nbsp;');
} else {
if (used_persent == 0 || used_persent == 100) {
slice_colors = ['#0f0', '#999', '#999'];
}
this.multi_used.removeClass('red bold').addClass('blue');
this.multi_usage.parent('span').removeClass('red').addClass('blue');
this.multi_unused.text('Unused: '+unused_persent+'%');
this.multi_used.text('Used: '+used_persent+'%');
}
if ((data['applications'])==1) var informer_header_1 = 'Projection for '+data['applications']+' application, '
else var informer_header_1 = 'Projection for '+data['applications']+' applications, '
if (data['calls'] == 1) var informer_header_2 = data['calls']+' total call';
else var informer_header_2 = data['calls']+' total calls';
this.multi_informer_status.text(informer_header_1 + informer_header_2);
this.multi_total.text(data['total']);
this.multi_usage.text(data['used']);
this.readyState();
this.multi_chart.sparkline(values, { type:'pie', sliceColors : slice_colors, width:'55px', height:'55px' });
},
readyState: function() {
this.multi_informer_text.hide();
this.multi_informer_results.show();
},
notReadyState: function () {
this.multi_informer_results.hide();
this.multi_informer_text.show();
}
}
},
openTab: function (tabName) {
var elements = {
single: {
tab  : BWCalc.single_tab,
app  : BWCalc.single_app,
help : BWCalc.single_help
},
multi: {
tab  : BWCalc.multi_tab,
app  : BWCalc.multi_app,
help : BWCalc.multi_help
}
};
if (BWCalc.selected_tab != tabName) {
elements[BWCalc.selected_tab].tab.removeClass('selected');
elements[BWCalc.selected_tab].app.hide();
elements[BWCalc.selected_tab].help.hide();
BWCalc.selected_tab = tabName;
elements[tabName].tab.addClass('selected');
elements[tabName].app.show();
elements[tabName].help.show();
}
}
};
BWCalc.fieldsPanel = function() {}
$.extend(BWCalc.fieldsPanel.prototype, {
init: function(template) {
this.result = {isDefined: false};
this.handlers = {};
this.$template = template;
this.fields = {};
this.notCheckForCalculate = [];
this.FormulaObj = new Formula();
},
addField: function(fieldName, data) {
var $field = this.$template.find('.'+ fieldName);
this.fields[fieldName] = $field;
if (data) $field.setValues(data);
return $field;
},
addNotCheckForCalculate: function(fieldName) {
this.notCheckForCalculate.push(fieldName);
},
getField: function(fieldName) {
return this.fields[fieldName];
},
getResult: function() {
return this.result;
},
addDependency: function(boss,dependent, rules ) {
var $boss = this.fields[boss];
var $dependent = this.fields[dependent];
$boss.bind('change', function(e) {
var $this = $(this);
var newVal = $this.val();
var newDependValue = rules[newVal];
if (typeof(newDependValue) != 'undefined') {
$dependent.setValues(newDependValue);
}
})
},
addCalculateBehavior: function(behavior) {
var self = this;
for (var i in behavior) {
this.fields[i].bind(behavior[i], function() {
self.calculate();
});
}
},
getValues: function() {
var values = {};
for(var i in this.fields) {
var val = this.fields[i].getVal();
if (val == 'null') val = null;
values[i] = val ;
}
return values;
},
calculate: function() {
var args = this.getValues();
var result = {}
var flag_have_null = false;
for (var i in args) {
if (jQuery.inArray(i, this.notCheckForCalculate) >= 0) {
continue;
}
if (args[i] == null) {
flag_have_null = true;
break
}
}
if (flag_have_null) {
result = {};
result.isDefined = false;
} else {
result = this.formula(args);
result.isDefined = true;
}
this.result = result;
this.runHandler('calculate', [ result ])
return result;
},
formula: function(args) {
return {};
},
addHandler: function(name, func) {
if (typeof( this.handlers[name] ) == 'undefined') {
this.handlers[name] = new Array();
}
this.handlers[name].push(func);
},
runHandler: function(name, args) {
if (this.handlers[name]) {
for (var i = 0; i < this.handlers[name].length; i++) {
this.handlers[name][i].apply(this, args);
}
}
}
});
BWCalc.fieldsPanelSingle = function() {}
BWCalc.fieldsPanelSingle.prototype = new BWCalc.fieldsPanel();
$.extend(BWCalc.fieldsPanelSingle.prototype, {
init: function(template) {
this.constructor.prototype.init.apply(this, [ template ]);
this.addField('band', BWCalc.Data.band);
this.addField('spectrum', []);
this.addField('rate', []);
this.addDependency('band','spectrum', BWCalc.dependency_list.spectrum);
this.addDependency('spectrum', 'rate', BWCalc.dependency_list.rate);
this.addField('protocol', BWCalc.Data.protocol);
this.addField('codec', BWCalc.Data.codec);
this.addField('sample', BWCalc.Data.sample);
this.addField('checkbox_rtcp').check('off');
this.addNotCheckForCalculate('protocol');
var self = this;
this.$checkbox_overhead = this.addField('checkbox_overhead');
this.$overhead = this.addField('overhead');
this.$overhead.enterOnlyDigits();
this.$checkbox_overhead.click(function() {
var siblin = $(this).siblings();
if (this.checked) {
self.$overhead.attr("disabled","");
siblin.removeClass('disabled');
} else {
siblin.addClass('disabled');
self.$overhead.attr("disabled","true");
}
})
this.$overhead.attr("disabled","true");
this.$checkbox_overhead.check('off');
var calcBehavior = {
band              : 'change',
spectrum          : 'change',
rate              : 'change',
codec             : 'change',
sample            : 'change',
checkbox_rtcp     : 'click',
checkbox_overhead : 'click',
overhead          : 'keyup'
};
this.addCalculateBehavior(calcBehavior);
},
formula: function(args) {
var rateIndex = this.fields['rate'][0].options.selectedIndex
if (this.fields['rate'][0].options[0].value == 'null') rateIndex--;
args.rateIndex = rateIndex;
var r = this.FormulaObj.calculate([ 'cc', 'ab' ], args);
r.calls = Math.floor(r.cc);
r.total = r.ab;
return r
}
});
BWCalc.fieldsPanelMulti = function() {}
BWCalc.fieldsPanelMulti.prototype = new BWCalc.fieldsPanel();
$.extend(BWCalc.fieldsPanelMulti.prototype, {
init: function(template, id) {
this.id = id;
this.constructor.prototype.init.apply(this, [ template ]);
var self = this;
this.addField('protocol', BWCalc.Data.protocol);
this.addField('codec', BWCalc.Data.codec);
this.addField('sample', BWCalc.Data.sample);
this.addField('overhead').enterOnlyDigits();
this.addField('calls').enterOnlyDigits();
this.addField('checkbox_rtcp').check('off');
this.addNotCheckForCalculate('protocol');
var app_number = this.id;
this.$name = this.$template.find('.name');
this.$name.val('Application ' + app_number);
this.details = this.$template.find('.details_button');
this.details.tooltip({
bodyHandler: function() {
if (self.result['isDefined']) {
var $res = $('#multi_tooltip table').clone();
for (var i in self.result){
$res.find('.'+i).text(Math.round(self.result[i]));
}
return $res;
} else {
return 'Please, specify all needed data';
};
}
});
this.$mainCheckbox = this.$template.find('.enable_app');
this.$mainCheckbox.check().click(function() {
if ($(this).attr('checked')) {
self.$name.attr("disabled","");
for (var i in self.fields) {
self.fields[i].attr("disabled","");
}
self.$template.removeClass('disabled');
self.details.removeClass('disabled');
} else {
self.$template.addClass('disabled');
self.details.addClass('disabled');
self.$name.attr("disabled","true");
for (var i in self.fields) {
self.fields[i].attr("disabled","true");
}
}
self.runHandler('enableOrDisable', []);
});
this.$deleteButton = this.$template.find('.delete_button');
this.$deleteButton.click(function() {
self.deletePanel();
})
var calcBehavior = {
codec         : 'change',
sample        : 'change',
checkbox_rtcp : 'click',
overhead      : 'keyup',
calls         : 'keyup'
};
this.addCalculateBehavior(calcBehavior);
this.$template.setFocus();
},
deletePanel: function() {
this.$template.remove();
this.runHandler('delete', [this]);
},
isDisabled: function() {
return this.$mainCheckbox[0].checked;
},
formula: function(args) {
if (!args.calls ) args.calls = 0
var r = this.FormulaObj.calculate('app', args);
return r
}
});
BWCalc.fieldsPanelWireless= function() {}
BWCalc.fieldsPanelWireless.prototype = new BWCalc.fieldsPanel();
$.extend(BWCalc.fieldsPanelWireless.prototype, {
init: function(template) {
this.constructor.prototype.init.apply(this, [ template ]);
this.addField('band', BWCalc.Data.band);
this.addField('spectrum', []);
this.addField('rate', []);
this.addDependency('band','spectrum', BWCalc.dependency_list.spectrum);
this.addDependency('spectrum', 'rate', BWCalc.dependency_list.rate);
var calcBehavior = {
band              : 'change',
spectrum          : 'change',
rate              : 'change'
};
this.addCalculateBehavior(calcBehavior);
},
formula: function(args) {
var rateIndex = this.fields['rate'][0].options.selectedIndex
if (this.fields['rate'][0].options[0].value == 'null') rateIndex--;
args.rateIndex = rateIndex;
var r = this.FormulaObj.calculate('ab', args);
return r
}
});
