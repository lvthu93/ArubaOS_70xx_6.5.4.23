function Formula (formulas)  {
var result = {};
var formulasDefault =  {
slen : '( {codec} * 1000 / ( 8 * 1000 ) ) * {sample}',
flen : '{slen} + 40 + 28',
fps  : '1000 / {sample}',
ub   : function() {
var ub = ( this.get('flen') * this.get('fps') * 8 ) / 1000;
if (this.get('checkbox_rtcp')) ub = ub  + (ub * 0.05);
return ub;
},
oh   : function() {
var oh = 0;
if (typeof(this.get('checkbox_overhead'))  == 'undefined') {
oh = this.get('overhead') * 1;
} else {
if ( this.get('checkbox_overhead') )  oh = this.get('overhead') * 1;
}
return oh;
},
br   : '({ub} + {oh}) * 2',
ab   : function() {
var avaible_bandwidth = new Array(
[ 6, 6, 5.4, 4.8, 4.2, 3.6, 3, 1.8  ],
[ 1.2528, 1.026, 0.6282, 0.39 ]
);
avaible_bandwidth[0].reverse();
avaible_bandwidth[1].reverse();
var i = 0
if (this.get('spectrum') == '802.11b') i = 1;
return avaible_bandwidth[i][this.get('rateIndex')];
},
cc  : '({ab} * 1000) / {br}',
app : '{br} * {calls}'
};
var delimiterStart = '{';
var delimiterEnd = '}';
var formula = $.extend(formulasDefault, formulas);
this.calculate = function(formulas, args) {
result = {}
result = args;
if (typeof(formulas)  == 'string'){
var formulas = new Array(formulas);
}
for (var i = 0; i < formulas.length; i++){
this.get(formulas[i]);
}
return result;
};
this.get = function(formulaName) {
var r;
if (typeof(result[formulaName]) != 'undefined') {
r = result[formulaName];
} else {
r  = this.processFormula(formulaName);
}
return r;
};
this.processFormula = function(formulaName) {
var formulaString = formula[formulaName];
var r;
if (typeof(formula[formulaName]) == 'string') {
try {
while ( formulaString.indexOf(delimiterEnd) > 0) {
var beginDelimiter = formulaString.indexOf(delimiterStart);
var endDelimiter = formulaString.indexOf(delimiterEnd);
var variableName = formulaString.substring(beginDelimiter + 1, endDelimiter);
var variableValue = this.get(variableName);
formulaString = formulaString.substring(0, beginDelimiter) + variableValue + formulaString.substring(endDelimiter + 1);
};
} catch (e) {
alert('Error in the formula: ' + formulaName);
}
r = eval(formulaString) ;
} else if (typeof(formula[formulaName]) == 'function') {
r = formula[formulaName].call(this);
}
result[formulaName] = r;
return result[formulaName];
};
}
