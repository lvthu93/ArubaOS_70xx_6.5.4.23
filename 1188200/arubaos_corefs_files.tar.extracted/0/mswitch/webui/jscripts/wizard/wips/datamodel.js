WIPS.cp = function () {
WIPS.App.Storage.changedPolicies[WIPS.App.Storage.currentPolicy] =
WIPS.App.Storage.changedPolicies[WIPS.App.Storage.currentPolicy] || {};
return WIPS.App.Storage.changedPolicies[WIPS.App.Storage.currentPolicy];
}
WIPS.setPolicy = function(newPol) {
for (var p in WIPS.App.Storage.changedPolicies) {
var pol = WIPS.App.Storage.changedPolicies[p];
if (defined(pol.SAVED) && pol.SAVED == 'REALLY SAVED')
continue;
delete WIPS.App.Storage.changedPolicies[p];
}
WIPS.App.Storage.currentPolicy = newPol;
}
WIPS.cpSave = function() {
WIPS.cp().SAVED = 'REALLY SAVED';
}
WIPS.App.Storage = {
rogueRules: [],
rogueRulesDeleted: [],
currentPolicy: "",
newPolicies: {},
clonedPolicies: {},
deletedPolicies: {},
changedPolicies: {}
};
WIPS.getSetupData = function() {
return (defined(WIPS.App._finishXML)) ? WIPS.App._finishXML : null;
}
