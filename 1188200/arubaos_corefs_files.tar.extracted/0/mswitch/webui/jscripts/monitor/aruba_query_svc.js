function clone(o) {
if(o == null || typeof(o) != "object") {
return o;
}
var _cloned_o = {};
if(o instanceof Array) {
_cloned_o = [];
for(var key in o) {
_cloned_o[key] = clone(o[key]);
}
} else {
$.extend(true, _cloned_o, o);
}
return _cloned_o;
}
function internalPurge(obj) {
if(obj == null) return;
var a = obj.attributes, i, l, n;
if (a) {
l = a.length;
for (i = 0; i < l; i += 1) {
n = a[i].name;
if (typeof obj[n] === 'function') {
obj[n] = null;
}
}
}
a = obj.childNodes;
if (a) {
l = a.length;
for (i = 0; i < l; i += 1) {
internalPurge(obj.childNodes[i]);
}
}
return;
}
function purge() {
if(arguments.length == 0) {
return;
}
var _ix=0;
for(_ix=0; _ix<arguments.length; _ix++) {
internalPurge(arguments[_ix]);
}
_ix = null;
return;
}
function fnGetPercentValues	(arr_percent_value) {
var i=0,
sum = 0,
large_num_position = -1,
PERCENT = 100,
arr_percent_integer = [],
arr_percent_decimal = [],
len = arr_percent_value.length;
if (arr_percent_value==null || len==0)
return [];
for (i=0;i<len;i++) {
arr_percent_integer[i] = parseInt(arr_percent_value[i]);
arr_percent_decimal[i] = arr_percent_value[i] - arr_percent_integer[i];
arr_percent_integer[i] = (arr_percent_integer[i]==0)?1:arr_percent_integer[i];
sum = sum + arr_percent_integer[i];
}
while(sum!==PERCENT) {
if (sum<PERCENT) {
large_num_position = arr_percent_decimal.indexOf(Math.max.apply(Math, arr_percent_decimal));
arr_percent_integer[large_num_position]++;
arr_percent_decimal[large_num_position]=-1;
} else if (sum>PERCENT) {
large_num_position = arr_percent_integer.indexOf(Math.max.apply(Math, arr_percent_integer));
arr_percent_integer[large_num_position]--;
}
sum =0;
len = arr_percent_integer.length;
for(i=0;i<len;i++) {sum = sum + arr_percent_integer[i];}
}
return arr_percent_integer;
}
function aqsOoo(enable) {
this._enable_ = (enable != null) ? enable : false;
this.ooo = function(level, str, args) {
if(this._enable_ == false || window.console == null ||
window.console.firebug == null) {
return;
}
var args   = arguments;
var lvlstr = {
"AQS_INFO":console.info,
"AQS_WARN":console.warn,
"AQS_DEBUG":console.debug,
"AQS_ERROR":console.error,
"AQS_LOG":console.log
};
if(lvlstr[level] != null) {
lvlstr[level]("aqsOoo[%s]: %s", level, str);
} else {
lvlstr["AQS_ERROR"]("aqsOoo, invalid level detected\n");
}
}
}
function exportUtility() {
this._ID = "exportUtility";
this._line_break = "\n";
this._separator  = ",";
function exportException(obj) {
this.id      = obj["id"];
this.message = obj["msg"];
this.caller  = obj["caller_fn"];
}
exportException.prototype.toString = function() {
var _err = "Exception caught @"+this.id+" : " + this.caller + "() : " + this.message;
return _err;
}
this._extension = {"csv":true};
this.show = function(filename, id) {
if(filename == null || filename == "" ||
this._extension[filename.split(".").pop()] == null) {
throw new exportException({
"id":((new Date()).getUTCSeconds()),
"msg":"filename is empty or null",
"caller_fn":"show"
});
}
var _vm = null, str = "<form id='export_csv_form' method='post' target='csv_target' ";
str += "action='"+filename+"' style='display: none'>";
str += "<input type='hidden' name='operand' value='' />";
str += "<input type='hidden' name='type' value='1' />";
str += "<input type='hidden' name='fname' value='"+filename+"' /></form>";
str += "<iframe name='csv_target' style='display: none' src='/images/arubalogo.gif'>";
str += "</iframe>";
if(id == null || id == "") {
_vm = document.getElementById('export_form');
} else {
_vm = document.getElementById(id);
}
if(_vm == null) {
throw new exportException({
"id":((new Date()).getUTCSeconds()),
"msg":"Invalid _vm",
"caller_fn":"show"
});
}
_vm.innerHTML = str;
return;
}
this.submit = function(content, exp_obj) {
this.show(exp_obj["filename"]);
var f = document.getElementById("export_csv_form");
if(f == null) {
throw new exportException({
"id":((new Date()).getUTCSeconds()),
"msg":"Unable to find CSV form",
"caller_fn":"submit"
});
return;
}
f.elements['operand'].value = content;
f.submit();
return;
}
this.convertToCsv = function(status, data, setTitle) {
if(status == false) {
throw new exportException({
"id":((new Date()).getUTCSeconds()),
"msg":"Query result is false",
"caller_fn":"convertToCsv"
});
return;
} else if(data == null) {
throw new exportException({
"id":((new Date()).getUTCSeconds()),
"msg":"data set is empty",
"caller_fn":"convertToCsv"
});
return;
}
var csv_str = "", _type = "", _ix = 0;
for(_ix=0; _ix<data.length; _ix++) {
_type = data[_ix]["type"];
switch(_type) {
case "single_row_table":
case "single_row_table_pagination":
csv_str += this.convertTableCsv(data[_ix]["data"], setTitle);
break;
default:
}
}
return csv_str;
}
this.convertTableCsv = function(data, setTitle) {
var _key = "", _ix = 0, _col = [], _row = [], _tmp_row = [];
var _columns = data["columns"], _rows = data["rows"];
for(_key in _columns) {
_col.push(_columns[_key]["label"]);
}
for(_ix=0; _ix<_rows.length; _ix++) {
_tmp_row = [];
for(_key=0; _key<_rows[_ix].length; _key++) {
if(_rows[_ix][_key]["value"] instanceof Array ||
_rows[_ix][_key]["value"]["data"] instanceof Array) {
var str = "", _formatting = _rows[_ix][_key]["formatting"];
var _data_type = _rows[_ix][_key]["data_type"];
if(_data_type.match(/array/)) {
var _id = 0, _dptr = _rows[_ix][_key]["value"]["data"];
var _tmp_dptr = [];
for(_id in _dptr) {
_tmp_dptr.push(_dptr[_id]["value"]);
}
str = _tmp_dptr.join(",");
} else if(_formatting.match("percent")) {
if(_formatting == "long_form_percent") {
_rows[_ix][_key]["value"].splice(3, 1);
_rows[_ix][_key]["value"].splice(1, 1);
}
str = _rows[_ix][_key]["value"].join("/");
} else {
str = _rows[_ix][_key]["value"].join(",");
}
_rows[_ix][_key]["value"] = str;
}
if(typeof(_rows[_ix][_key]['value']) == "object") {
var str = "", currDisplay = _rows[_ix][_key]["display"];
if(currDisplay == 'percentbar')
str = _rows[_ix][_key]['value']['value'];
_rows[_ix][_key]["value"] = str;
}
_tmp_row.push(_rows[_ix][_key]["value"]);
}
_row.push(_tmp_row);
}
if(setTitle) {
return (this.serializeCsv(_col) + this.serializeCsv(_row).replace(/\n$/,""));
} else {
return (this.serializeCsv(_row).replace(/\n$/,""));
}
}
this.serializeCsv = function(obj) {
var _ix = 0, _dix = 0, csv_str = "", _dbl_quote = '"';
if(obj instanceof Array) {
for(_ix=0; _ix<obj.length; _ix++) {
if(obj[_ix] instanceof Array) {
csv_str += this.serializeCsv(obj[_ix]);
} else {
csv_str += (_ix > 0) ? this._separator : "";
if(typeof obj[_ix]["data"] == "object") {
for(_dix=0; _dix<obj[_ix]["data"].length; _dix++) {
csv_str += obj[_ix]["data"][_dix]["value"];
if(_dix < obj[_ix]["data"].length - 1) {
csv_str += ";";
}
}
} else {
csv_str += (obj[_ix].match(/\,/) ? (_dbl_quote + obj[_ix] + _dbl_quote) : obj[_ix]);
}
}
}
csv_str += this._line_break;
}
return csv_str;
}
}
function ArubaHelpSvc(ArubaUI) {
this._ID         = "ArubaHelpService";
this.xmlDoc      = null;
this.ui_svc      = ArubaUI;
this._cache      = [];
this._init       = false;
this.init = function() {
var _ix = 0, _data = [];
if(this._init == false) {
_data = monHelpJSON["data"];
for(_ix=0; _ix<_data.length; _ix++) {
var obj = _data[_ix];
this._cache[obj["field_name"]] = clone(obj);
}
this._init  = true;
}
return ;
}
this.getValue = function(tag, data) {
if(tag == null || tag == "" || data == null || data == "") {
return "";
}
if(data[tag] != null) {
return data[tag];
} else if(data[0][tag] != null) {
return data[0][tag];
}
return "";
}
this.getHelp = function(fname, dtype, idx, is_cont) {
var _ix = 0, _found = false, _rslt = {"title":"", "content":""};
var _cont_flag = (is_cont == null ? false : true);
var _ETAG = "help_entry", _HEADER = "help_header", _CONTENT = "help_content";
var _OENTRIES = "overriden_entries", _DETAILS = "help_details";
var _OENTRY = "overriden_entry";
this.init();
if(this._cache[fname] != null) {
var _oe = this._cache[fname][_DETAILS][_OENTRIES] || {help_entry:[]};
var _oet = _oe[_ETAG] || [], _ooe = _oe[_OENTRY] || null;
for(_ix=0; _ix<_oet.length; _ix++) {
var _ptr = _oet[_ix];
if(_ptr["device_type"] == dtype) {
_rslt = {
"title":this.getValue(_HEADER, _ptr),
"content":this.getValue(_CONTENT, _ptr)
}
_found = true;
if(_found) break;
}
}
var _ptr = [], _index = (idx != null && !isNaN(parseInt(idx)) ? idx : -1);
if(_found == false && _ooe != null) {
if((_ooe instanceof Array) == true) {
for(_ix=0; _ix<_ooe.length; _ix++) {
_ptr = _ooe[_ix];
if(WebUtil.in_array(dtype, _ptr["device_type"]) == true) {
if(_index >= 0) {
_rslt = {
"title":this.getValue(_HEADER, _ptr[_ETAG][_index]),
"content":this.getValue(_CONTENT, _ptr[_ETAG][_index])
};
} else {
_rslt = {
"title":this.getValue(_HEADER, _ptr[_ETAG]),
"content":this.getValue(_CONTENT, _ptr[_ETAG])
};
}
_found = true;
if(_found) break;
}
}
} else {
_ptr = _ooe;
if(_index >= 0) {
_rslt = {
"title":this.getValue(_HEADER, _ptr[_ETAG][_index]),
"content":this.getValue(_CONTENT, _ptr[_ETAG][_index])
};
_found = true;
}
}
}
if(_found == false) {
_rslt = {
"title":this.getValue(_HEADER, this._cache[fname][_DETAILS][_ETAG]),
"content":this.getValue(_CONTENT, this._cache[fname][_DETAILS][_ETAG])
}
}
}
return clone(_rslt);
}
}
function ArubaUIService(arubaDataModel) {
this._ID         = "ArubaUIService";
this.devList     = arubaDataModel["data_model"]["aruba_model"]["device_list"];
this.fieldList   = arubaDataModel["data_model"]["aruba_model"]["field_list"];
this.dataCapList = arubaDataModel["data_model"]["aruba_model"]["data_type_capability_list"];
this.catList     = arubaDataModel["data_model"]["aruba_model"]["category_list"];
this.colGroupList= arubaDataModel["data_model"]["aruba_model"]["column_group_list"];
this.opList      = arubaDataModel["data_model"]["aruba_model"]["operator_list"];
this.devRelList  = arubaDataModel["data_model"]["aruba_model"]["device_relationship_list"];
this.globalFilterOp = arubaDataModel["globalFilterOperator"];
this.ahs         = new ArubaHelpSvc(this);
this.colwidth = new Array();
this.colwidth["comp_usage_top_aps"] = [55, 30];
this.colwidth["comp_usage_app_by_sess_count"] = [60, 35];
this.colwidth["comp_usage_sess_count"] = [22, 26, 23, 16];
this.colwidth["comp_usage_collabration_apps"] = [35, 30, 30];
this.colwidth["comp_controller_cl_summary"] = [20, 7, 7, 9];
this.colwidth["comp_controller_cl_details"] = [10, 10, 7, 7, 7, 13];
this.time_t = {
"init":null,
"summer-time":null,
"timezone":"",
"offset_hour":0,
"offset_min":0,
"offset_val":null
};
this.getUiPropertyii = function(obj) {
var rslt = [];
if(this.devList[obj["datasrc"]["device_type"]]) {
rslt["device_list"] = this.devList[obj["datasrc"]["device_type"]];
rslt["field_name"]  = this.fieldList[obj["datasrc"]["field_name"]];
rslt["data_cap"]    = this.dataCapList[rslt["field_name"]["data_type"]]
}
return rslt;
}
this.getDeviceTypeDisplayString = function(device_type) {
if(typeof device_type != "string" || device_type == null ||
device_type == "" || device_type.length == 0) {
return "Unknown device type";
}
switch(device_type) {
case "ap":
return device_type.toUpperCase();
case "ssid":
return "WLAN";
case "sta":
return "Client";
case "vap":
return "Virtual AP";
case "radio":
case "network":
var f = device_type.charAt(0).toUpperCase();
return (f + device_type.substr(1));
case "wms_event_type_info":
return "Event Type Info";
default:
return device_type;
}
}
this.getFieldQualitativeFields = function(dev_type, field_name) {
if(dev_type == null || (field_name == null || field_name.length == 0)) {
return null;
}
if(this.devList[dev_type]["device_fields"][field_name] == null)
return null;
var _qfield  = this.devList[dev_type]["device_fields"][field_name]["qualitative_field"] || null;
return _qfield;
}
this.getGroupByDataByField = function(group_by_field, dev_type, filter,comp_obj) {
var rslt = null, _gfield = "", dev_list = this.devList[dev_type];
if(dev_list != null && dev_list["group_by"] != null &&
dev_list["group_by"]["group_by_field_info_list"] != null) {
if(group_by_field == "custom") {
for(_gfield in dev_list["group_by"]["group_by_field_info_list"]) {
rslt = dev_list["group_by"]["group_by_field_info_list"][_gfield];
return rslt;
}
} else if(filter != null) {
var _idx = 0, _rsi = 0, _rsfi = 0, _rslt_agg_val = "", _filter_objs = [],_fname="";
if(filter != null && filter.length > 0) {
for(_idx=0; _idx<filter.length; _idx++) {
if(filter[_idx]["isDrillDown"] == true) {
_fname = filter[_idx]["name"];
if (comp_obj && comp_obj["datasrc"]["map_group_by"] && _fname == comp_obj["datasrc"]["map_group_by"]["filter_name"]){
_fname = comp_obj["datasrc"]["map_group_by"]["group_by_name"];
}
if (dev_list["group_by"]["group_by_field_info_list"][_fname] == undefined){
if ((_fname =this.getFieldName(_fname,dev_type)) == null)
continue;
}
_filter_objs.push(
dev_list["group_by"]["group_by_field_info_list"][_fname]);
}
}
}
if((rslt = clone(dev_list["group_by"]["group_by_field_info_list"][group_by_field])) == null) {
return null;
}
for(_rsi=0; _rsi < rslt["fields"].length; _rsi++) {
_rsfi = 0;
var _tmp = rslt["group_by_aggregates"][_rsi];
if(_tmp.match(/mapped/)) continue;
for(_idx=0; _idx < _filter_objs.length; _idx++) {
if((_rsfi = $.inArray(rslt["fields"][_rsi], _filter_objs[_idx]["fields"])) >= 0) {
var _tmp2 = _filter_objs[_idx]["group_by_aggregates"][_rsfi];
if(_tmp2.match(/mapped/)) {
_tmp = "mapped";
}
}
}
rslt["group_by_aggregates"][_rsi] = _tmp;
}
return rslt;
} else {
rslt = clone(dev_list["group_by"]["group_by_field_info_list"][group_by_field]);
return rslt;
}
}
return rslt;
}
this.getDisplayField = function(field_name, dev_type, agg_type) {
var _ui_prop = this.getUiProperty(field_name, dev_type);
if(_ui_prop["dev_list"]["device_fields"][field_name] == null)
return null;
var display_field = _ui_prop["dev_list"]["device_fields"][field_name]["display_field"];
switch(agg_type) {
case "count":
case "count_distinct":
return null;
default:
return display_field;
}
}
this.getFieldName = function(display_field, dev_type) {
var dev_list = this.devList[dev_type];
var field_name = null;
for (field_name in dev_list['device_fields']){
if (dev_list['device_fields'][field_name]["display_field"] == display_field){
return field_name;
}
}
return null;
}
this.getFieldCategories = function(device_type) {
var outjs = {'field_categories':{}};
if(device_type == null)
return outjs;
var keyField = this.getObjectPropertySheetFilter(device_type)['key_field'];
var _ui_prop = this.getUiProperty(keyField,device_type);
var field_categories = _ui_prop["dev_list"]["field_category_list"];
for (var fc in field_categories) {
if(field_categories[fc]["is_list_tab_fields"])
continue;
var fc_name = field_categories[fc]["name"];
var fc_entry = {};
fc_entry["field"] = field_categories[fc]["fields"].join(" ");
fc_entry["is_default"] = field_categories[fc]["is_default"];
fc_entry["display_string"] = _ui_prop["cat_list"][fc_name]["display_name"];
outjs["field_categories"][fc_name] = fc_entry;
}
return outjs;
}
this.getFieldGroupAggValue = function(injs, group_by_data, fieldName) {
if(this.isGroupByQuery(injs) == false) {
return null;
}
if(injs["datasrc"]["group_by_agg"] != null &&
injs["datasrc"]["group_by_agg"]["fields"] != null &&
fieldName != null) {
for(var i=0;i<injs['datasrc']['group_by_agg']['fields'].length;i++) {
if(fieldName == injs['datasrc']['group_by_agg']['fields'][i]['field_name'])
return injs["datasrc"]["group_by_agg"]["fields"][i]['agg_val'];
}
}
if(group_by_data["group_by_aggregates"] != null && fieldName != null) {
var idx = $.inArray(group_by_data['group_by_aggregates']['fields'],fieldName);
return group_by_data["group_by_aggregates"][idx];
}
return null;
}
this.rebuildColumnHeaders = function(resp, injs, max_hdr_idx) {
var _rslt = {
"disp_fields"   : []
, "qualitative" : []
, "key_fields"  : []
, "relationship": []
, "hdr_total"   : 0
};
var _ixh = 0, _group_by_data = null, _dvc_type = injs["datasrc"]["device_type"], _disp_field_idx = null;
var disp_field = null, _grp_agg_type = "", _assoc_col_hdr = this.makeHeaderHashTable(resp["header"]);
var _hdr_lookup = [], _key_field = (injs["datasrc"]["inserted_fields"] && injs["datasrc"]["inserted_fields"]["key"])? injs["datasrc"]["inserted_fields"]["key"] : null, _q_field = "", _key_field_idx = -1;
var _group_by_disp_field = null, _ui_prop = null, _disp_field = null, _q_idx = null, _wptr = null, _grp_property = null;
var _excl_list = injs["datasrc"]["excluded_columns"] ? injs["datasrc"]["excluded_columns"]["field"] : null;
if(_key_field == null) {
_key_field = this.getObjectPropertySheetFilter(injs["datasrc"]["device_type"]);
if(_key_field && _key_field["key_field"]) {
_key_field = _key_field["key_field"];
} else {
_key_field = null;
}
}
if(this.isGroupByQuery(injs) == true) {
_group_by_data = this.getGroupByDataByField(injs["datasrc"]["group_by"], _dvc_type,
(injs["filter"]["filter_list"] || null),injs);
_group_by_disp_field = this.getDisplayField(injs["datasrc"]["group_by"], _dvc_type, _grp_agg_type);
if(_group_by_disp_field != null) {
_disp_field_idx = _assoc_col_hdr[_group_by_disp_field] || -1;
_rslt["disp_fields"].push({"field":_group_by_disp_field, "idx":_disp_field_idx});
_rslt["key_fields"].push(injs["datasrc"]["group_by"]);
_rslt["relationship"][_group_by_disp_field] = {
"key_field"       : injs["datasrc"]["group_by"]
, "key_idx"       : (_assoc_col_hdr[injs["datasrc"]["group_by"]] || -1)
, "disp_field_idx": (_assoc_col_hdr[_group_by_disp_field] || -1)
};
_hdr_lookup[_group_by_disp_field] = true;
} else {
_disp_field = injs['datasrc']['group_by'];
if((_disp_field_idx = _assoc_col_hdr[_disp_field]) == null) {
_disp_field_idx = -1;
}
_rslt["disp_fields"].push({"field":_disp_field, "idx":_disp_field_idx});
_rslt["key_fields"].push(injs["datasrc"]["group_by"]);
_rslt["relationship"][_disp_field] = {
"key_field"       : _disp_field
, "key_idx"       : _disp_field_idx
, "disp_field_idx": _disp_field_idx
};
_hdr_lookup[_disp_field] = true;
}
} else {
_rslt["key_fields"].push(_key_field);
if((_key_field_idx = _assoc_col_hdr[_key_field]) == null) {
_key_field_idx = -1;
}
for(_ixh=0; _ixh<resp["header"].length; _ixh++) {
_ui_prop = this.getUiProperty(resp["header"][_ixh], _dvc_type);
if(this.isNameColumn(_ui_prop, resp["header"][_ixh])) {
if((_disp_field_idx = _assoc_col_hdr[resp["header"][_ixh]]) == null) {
_disp_field_idx = -1;
}
if(WebUtil.in_array(_key_field, _excl_list, " ") == false) {
_rslt["disp_fields"].push({"field":resp["header"][_ixh], "idx":_ixh});
}
_hdr_lookup[resp["header"][_ixh]] = true;
if(resp["header"][_ixh] == _key_field) {
_rslt["relationship"][_key_field] = {
"key_field"       : _key_field
, "key_idx"       : _key_field_idx
, "disp_field_idx": _key_field_idx
};
}
} else if((_q_field = this.getQualitativeField(resp["header"][_ixh], _dvc_type)) != null) {
_q_idx = _assoc_col_hdr[_q_field] || -1;
_rslt["qualitative"][resp["header"][_ixh]] = {"field":resp["header"][_q_idx], "idx":_q_idx};
_hdr_lookup[resp["header"][_q_idx]] = true;
} else if(resp["header"][_ixh] == _key_field) {
_rslt["relationship"][_key_field] = {
"key_field"       : _key_field
, "key_idx"       : _key_field_idx
, "disp_field_idx": _key_field_idx
};
}
}
}
for(_ixh=0; _ixh<max_hdr_idx; _ixh++) {
_wptr = resp["header"][_ixh];
var aggValue = this.getFieldGroupAggValue(injs,_group_by_data, _wptr);
if((disp_field = this.getDisplayField(_wptr, _dvc_type, aggValue)) == null) {
if(_hdr_lookup[_wptr]) continue;
else if((_wptr != _key_field) && (_rslt["relationship"][_wptr] != null)) continue;
else if((_wptr == _key_field) &&
!this.isRequestContainsField(injs, _wptr)) continue;
else if(_excl_list != null &&
$.inArray(_wptr, _excl_list.split(" ")) >= 0) continue;
_rslt["disp_fields"].push({"field":resp["header"][_ixh], "idx":_ixh});
} else {
if(_hdr_lookup[disp_field]) continue;
if((_disp_field_idx = _assoc_col_hdr[disp_field]) == null) continue;
else if(_rslt["relationship"][disp_field] != null) continue;
_rslt["disp_fields"].push({"field":disp_field, "idx":_disp_field_idx});
_rslt["relationship"][disp_field] = {
"key_field"       : resp["header"][_ixh]
, "key_idx"       : _ixh
, "disp_field_idx": _disp_field_idx
};
}
}
_rslt["hdr_total"] = _rslt["disp_fields"].length;
return _rslt;
}
this.isRequestContainsField = function(injs, field) {
var _found = false;
if(injs["datasrc"]["columns"]) {
_found = WebUtil.in_array(field, injs["datasrc"]["columns"]["column"].join(", "));
} else if(injs["datasrc"]["field_name"]) {
_found = WebUtil.in_array(field, injs["datasrc"]["field_name"], " ");
} else if(injs["datasrc"]["view"]) {
;
}
return _found;
}
this.makeHeaderHashTable = function(hdrs) {
var _hash_tbl = [], _idx = 0;
for(_idx=0; _idx<hdrs.length; _idx++) {
_hash_tbl[hdrs[_idx]] = _idx;
}
return _hash_tbl;
}
this.makeDrillDownHashTable = function(injs) {
var _hash_tbl = [], _idx = 0, filters = injs["filter"];
if(filters == null || filters["filter_list"] == null ||
filters["filter_list"].length == 0 || this.isGroupByQuery(injs) == false) {
return _hash_tbl;
}
for(_idx=0; _idx<filters["filter_list"].length; _idx++) {
if(filters["filter_list"][_idx]["isDrillDown"]) {
_hash_tbl[filters["filter_list"][_idx]["name"]] = _idx;
}
}
return _hash_tbl;
}
this.getUiDispString = function(ui_prop, injs) {
if(injs != null && injs["datasrc"] != null && injs["datasrc"]["disp_string"] != null) {
return injs["datasrc"]["disp_string"];
} else if(ui_prop["display_string"]) {
var display_str = ui_prop["display_string"];
if(ui_prop["override_display_string"]) {
var overRide = ui_prop["override_display_string"];
if(overRide["display_props"].length) {
$(overRide["display_props"]).each(function(key, arr){
if(arr["display_props"]["device_type"] == injs["datasrc"]["device_type"]) {
display_str = arr["display_props"]["display_string"];
}
})
} else if(injs != null && injs["datasrc"] != null && injs["datasrc"]["device_type"] != "" && overRide["display_props"]["device_type"] == injs["datasrc"]["device_type"]) {
display_str = overRide["display_props"]["display_string"];
}
}
return display_str;
} else if(ui_prop["image"]) {
return ui_prop["image"];
}
return "";
}
this.getUiColorCode = function(ui_prop, injs) {
if(ui_prop["color_code"]) {
var color_code = ui_prop["color_code"];
return color_code;
}
return "";
}
this.getUiUnit = function(_ui_prop) {
if(_ui_prop['disp_prop']['unit']) {
return _ui_prop['disp_prop']['unit'];
}
}
this.isGroupByQuery = function(obj) {
if(obj["datasrc"]["group_by"] == null) {
return false;
}
return true;
}
this.getQualitativeField = function(field_name, dev_type) {
var _ui_prop = this.getUiProperty(field_name, dev_type);
if(_ui_prop['dev_list']['device_fields'][field_name] == null)
return null;
var qualitative_field = _ui_prop["dev_list"]["device_fields"][field_name]["qualitative_field"];
return qualitative_field;
}
this.unescapeUiValue = function(obj) {
if(obj == null || obj["value"] == null || typeof obj["value"] != "string") {
return obj;
}
var _idx, _special_chars = {
"lt":"<",
"gt":">",
"quot":"\"",
"#x27":"'",
"#x2F":"/",
"amp":"&"
};
for(_idx in _special_chars) {
var _value = "", _pattern = "&"+_idx+";";
if(obj["value"].match(_pattern)) {
_value = obj["value"].replace(new RegExp(_pattern, "g"), _special_chars[_idx])
obj["value"] = _value;
}
}
}
this.padZero = function(num, length, is_trailing) {
if(num == null) {
return "00";
}
var ix=0, numStr = num.toString();
if(numStr.length < length) {
for(ix=numStr.length; ix<length; ix++) {
if(is_trailing != null && is_trailing == true) {
numStr = numStr + "0";
} else {
numStr = "0" + numStr;
}
}
}
return numStr;
}
this.evalValue = function(value) {
if(value == null) {
return 0;
}
var _rval = eval(value);
if(typeof _rval == "number" && isNaN(_rval)) {
return 0;
}
return _rval;
}
this.setSummerTime = function() {
var xDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml+"?show clock summer-time");
var dataNode = xDoc ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
return;
}
var _ix = 0, nodes = dataNode.getElementsByTagName("data");
var idx = 0, iNode = "", root_pattern = new RegExp(/clock summer-time (.*)/);
var pattern = [
(new RegExp(/clock summer-time is not enabled/)),
(new RegExp(/clock summer-time ([a-zA-Z]+) recurring (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+) (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+) ([\-]*[0-9]+) ([0-9]+)/)),
(new RegExp(/clock summer-time ([a-zA-Z]+) recurring (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+) (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+) ([\-]*[0-9]+)/i)),
(new RegExp(/clock summer-time ([a-zA-Z]+) recurring (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+) (first|last|[0-9]+) (sunday|monday|tuesday|wednesday|thursday|friday|saturday) (january|february|march|april|may|june|july|august|september|october|november|december) ([0-9]+\:[0-9]+)/))
];
for(idx=0; idx<nodes.length; idx++) {
iNode = nodes[idx].hasChildNodes() ? nodes[idx].firstChild.nodeValue : "";
for(_ix=0; _ix<pattern.length; _ix++) {
if(iNode.match(pattern[_ix])) {
var test = iNode.match(pattern[_ix]);
switch(_ix) {
case 0:
default:
this.time_t["summer-time"] = false;
break;
case 1:
this.time_t["summer-time"] = true;
this.time_t["timezone"]    = test[1];
this.time_t["su_sweek"]    = test[2];
this.time_t["su_sday"]     = test[3];
this.time_t["su_smonth"]   = test[4];
this.time_t["su_stime"]    = test[5];
this.time_t["su_eweek"]    = test[6];
this.time_t["su_eday"]     = test[7];
this.time_t["su_emonth"]   = test[8];
this.time_t["su_etime"]    = test[9];
this.time_t["offset_hour"] = parseInt(test[10]);
this.time_t["offset_min"]  = parseInt(test[11]);;
break;
case 2:
this.time_t["summer-time"] = true;
this.time_t["timezone"]    = test[1];
this.time_t["su_sweek"]    = test[2];
this.time_t["su_sday"]     = test[3];
this.time_t["su_smonth"]   = test[4];
this.time_t["su_stime"]    = test[5];
this.time_t["su_eweek"]    = test[6];
this.time_t["su_eday"]     = test[7];
this.time_t["su_emonth"]   = test[8];
this.time_t["su_etime"]    = test[9];
this.time_t["offset_hour"] = parseInt(test[10]);
this.time_t["offset_min"]  = 0;
break;
case 3:
this.time_t["summer-time"] = true;
this.time_t["timezone"]    = test[1];
this.time_t["su_sweek"]    = test[2];
this.time_t["su_sday"]     = test[3];
this.time_t["su_smonth"]   = test[4];
this.time_t["su_stime"]    = test[5];
this.time_t["su_eweek"]    = test[6];
this.time_t["su_eday"]     = test[7];
this.time_t["su_emonth"]   = test[8];
this.time_t["su_etime"]    = test[9];
this.time_t["offset_hour"] = 0;
this.time_t["offset_min"]  = 0;
break;
}
}
if(this.time_t["summer-time"] != null) {
break;
}
}
}
if(this.time_t["summer-time"] == true) {
this.setInSummerTimePeriod();
}
purge(xDoc);
return;
}
this.setInSummerTimePeriod = function() {
var day_mapping   = {"sunday":0, "monday":1, "tuesday":2, "wednesday":3, "thursday":4,
"friday":5, "saturday":6};
var month_mapping = {"january":1, "february":2, "march":3, "april":4, "may":5, "june":6,
"july":7, "august":8, "september":9, "october":10, "november":11, "december":12};
var tstamp = this.getTimestamp();
var start_tstamp = this.getTimestamp();
var start_date = null, start_obj = {
"week":this.time_t["su_sweek"],
"day":day_mapping[this.time_t["su_sday"]],
"month":(month_mapping[this.time_t["su_smonth"]]-1),
"hour":this.time_t["su_stime"].split(":")[0],
"min":this.time_t["su_stime"].split(":")[1]
};
var end_date = null, end_obj = {
"week":this.time_t["su_eweek"],
"day":day_mapping[this.time_t["su_eday"]],
"month":(month_mapping[this.time_t["su_emonth"]]-1),
"hour":this.time_t["su_etime"].split(":")[0],
"min":this.time_t["su_etime"].split(":")[1]
};
if(month_mapping[this.time_t["su_smonth"]] > month_mapping[this.time_t["su_emonth"]]) {
start_tstamp.year--;
}
start_date = this.setDateObj(start_obj, start_tstamp);
end_date   = this.setDateObj(end_obj, tstamp);
curr_date  = this.getDateObject(tstamp);
this.time_t["summer-time"] = (curr_date >= start_date && curr_date < end_date) ? true : false;
purge(day_mapping, month_mapping, tstamp, start_obj,
end_obj, start_date, end_date, curr_date);
return;
}
this.setDateObj = function(date_obj, tstamp) {
var date_ptr = new Date(tstamp["year"], date_obj["month"], 1, date_obj["hour"], date_obj["min"]);
var diff = date_obj["day"] - date_ptr.getDay();
if(diff < 0) {
diff = 7 + diff;
}
switch(date_obj["week"]) {
case "first":
date_ptr = new Date(date_ptr.setDate(date_ptr.getDate() + diff));
break;
case "last":
date_ptr = new Date(tstamp["year"], date_obj["month"]+1, 0);
diff = date_ptr.getDay() - date_obj["day"];
date_ptr = new Date(date_ptr.setDate(date_ptr.getDate() - diff));
break;
default:
var week_int = (!isNaN(parseInt(date_obj["week"])) ? parseInt(date_obj["week"]) : 0);
var diff = (week_int * 7) - date_ptr.getDay();
date_ptr = new Date(date_ptr.setDate(date_ptr.getDate() + diff));
}
return date_ptr;
}
this.getDateObject = function(o) {
var _k="", d = new Date();
if(o["year"] == null || o["month"] == null) {
return null;
}
for(_k in o) {
switch(_k) {
case "date": d.setDate(o[_k]); break;
case "month": d.setMonth(o[_k] - 1); break;
case "year": d.setFullYear(o[_k]); break;
case "hour": d.setHours(o[_k]); break;
case "minute": d.setMinutes(o[_k]); break;
case "second": d.setSeconds(o[_k]); break;
default: ;
}
}
return d;
}
this.setTimezoneOffset = function() {
if(this.time_t["init"] != null) {
return;
}
this.setSummerTime();
if(this.time_t["summer-time"] == true) {
this.time_t["offset_val"]  = (this.time_t["offset_hour"]*60 + this.time_t["offset_min"]) * 60 * 1000;
return;
}
var xDoc = WebUtil.execXml(WebUtil.execFPCliCommandXml+"?show clock timezone");
var dataNode = xDoc ? WebUtil.getResult(xDoc) : null;
if(WebUtil.isError(dataNode)) {
this.time_t["init"] = null;
return;
}
var nodes = dataNode.getElementsByTagName("data");
var iNode, dix, ix, pattern = [
(new RegExp(/clock timezone ([a-zA-Z]*) (-?[0-9]+) ([0-9]+)/)),
(new RegExp(/clock timezone (.*) (.*)/))
];
for(dix=0; dix<nodes.length; dix++) {
iNode = nodes[dix].hasChildNodes() ? nodes[dix].firstChild.nodeValue : "";
if(iNode == "") continue;
for(ix=0; ix<pattern.length; ix++) {
if(iNode.match(pattern[ix])) {
switch(ix) {
case 0:
this.time_t["init"]        = true;
this.time_t["timezone"]    = RegExp.$1;
this.time_t["offset_hour"] = parseInt(RegExp.$2);
this.time_t["offset_min"]  = parseInt(RegExp.$3);
break;
case 1:
this.time_t["init"]        = true;
this.time_t["timezone"]    = RegExp.$1;
this.time_t["offset_hour"] = parseInt(RegExp.$2);
this.time_t["offset_min"]  = 0;
break;
default:
}
if(this.time_t["init"] == true) {
this.time_t["offset_val"]  = (this.time_t["offset_hour"]*60 + this.time_t["offset_min"]) * 60 * 1000;
return;
}
}
}
}
purge(xDoc, pattern);
return;
}
this.getTimestamp = function() {
var month_mapping = {"Jan":1, "Feb":2, "Mar":3, "Apr":4, "May":5, "Jun":6,
"Jul":7, "Aug":8, "Sep":9, "Oct":10, "Nov":11, "Dec":12};
var struct = {
"hour":0, "minute":0, "second":0, "day":1, "month":1, "year":2010, "apm":"am"
}
var cmd = "show clock";
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?"+cmd);
var dataNode = (xDoc) ? WebUtil.getResult(xDoc) : null;
if(dataNode != null) {
var row = dataNode.getElementsByTagName("data");
for(var i=0; i<row.length; i++) {
var str = row[i].hasChildNodes() ? row[i].firstChild.nodeValue : "";
this.currentTimeString = str;
var tstr = str.match(new RegExp(/(.*)[\ ]+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[\ ]+(.*)[\ ]+(.*):(.*):(.*)[\ ]+(.*)[\ ]+(.*)/));
if(tstr && tstr.length > 1) {
struct["day"] = RegExp.$1;
struct["month"] = (month_mapping[RegExp.$2]);
var dateStr=RegExp.$3;
if(dateStr.charAt(0)=="0") {
struct["date"]  = parseInt(dateStr.charAt(1));
} else {
struct["date"]  = parseInt(dateStr);
}
var hourStr=RegExp.$4;
if(hourStr.charAt(0)=="0") {
struct["hour"] = this.padZero(parseInt(hourStr.charAt(1)), 2);
} else {
struct["hour"] = parseInt(hourStr);
}
var minStr=RegExp.$5;
if(minStr.charAt(0)=="0") {
struct["minute"]  = this.padZero(parseInt(minStr.charAt(1)), 2);
} else {
struct["minute"]  = parseInt(minStr);
}
var secStr=RegExp.$6;
if(secStr.charAt(0)=="0") {
struct["second"]  = this.padZero(parseInt(secStr.charAt(1)), 2);
} else {
struct["second"]  = parseInt(secStr);
}
struct["name"]  = RegExp.$7;
struct["year"]  = parseInt(RegExp.$8);
}
}
var padding = "00";
var negative = this.time_t.offset_hour < 0;
var tzOffSetHrs = negative ? this.time_t.offset_hour * -1 : this.time_t.offset_hour;
tzOffSetHrs = tzOffSetHrs.toString();
tzOffSetHrs = padding.substring(0,padding.length - tzOffSetHrs.length) + tzOffSetHrs;
tzOffSetHrs = negative ? "-" + tzOffSetHrs : "+" + tzOffSetHrs;
var tzOffSetMin = this.time_t.offset_min.toString();
tzOffSetMin = padding.substring(0,padding.length - tzOffSetMin.length) + tzOffSetMin;
var tzOffSet = tzOffSetHrs+tzOffSetMin;
var newDateStr = struct["day"]+" "+ RegExp.$2 +" "+struct["date"]+" "+struct["year"]+" "+struct["hour"]+":"+struct["minute"]+":"+struct["second"]+" GMT"+tzOffSet+" ("+struct["name"]+")";
this.currentUnixTime = new Date(newDateStr).getTime() / 1000;
if(struct["hour"] == "00" ){
struct["hour"]=12;
struct["apm"]  = "am";
}else if(struct["hour"] >= 12 && struct["apm"] == 'am') {
if (struct["hour"] > 12)
struct["hour"] = this.padZero(struct["hour"] - 12, 2);
struct["apm"]  = "pm";
} else if (struct["hour"] < 12 && struct["apm"] == 'pm') {
struct["hour"] = struct["hour"];
struct["apm"]  = "am";
}
}
purge(xDoc, month_mapping);
return struct;
}
this.isKeyFilter = function(dvctype, fname) {
var _ui_prop = [];
if(fname == null) {
return false;
}
if(dvctype == null && (dvctype = this.getDeviceTypeByFieldName(fname)) == null) {
return "";
}
_ui_prop = this.getUiProperty(fname, dvctype);
if(fname == _ui_prop["dev_list"]["key_field"]) {
return true;
}
return false;
}
this.separateKeyFilter = function(dvctype, fname, value) {
var _rslt = [], _dev = "", _ix = 0;
if(dvctype == null && (dvctype = this.getDeviceTypeByFieldName(fname)) == null) {
return _rslt;
}
if(this.isKeyFilter(dvctype, fname) == true) {
return _rslt;
if(this.isHiddenFromUser(this.devList[dvctype], fname) == false) {
_rslt.push(
{
"name":fname,
"comp_operator":"equals",
"value":value
}
);
} else {
var nameFields = this.getNameFields(dvctype, fname, true);
var nameValues = value.split(" ");
for(_ix=0; _ix<nameFields.length; _ix++) {
_rslt.push(
{
"name":nameFields[_ix],
"comp_operator":"equals",
"value":(nameValues[_ix] ? nameValues[_ix] : "")
}
);
}
}
} else {
_rslt.push(
{
"name":fname,
"comp_operator":"equals",
"value":value
}
)
}
return _rslt;
}
this.getDrillDownList = function(dev_type, filters, group_by, type , comp_obj) {
var _group_by_fields = clone(this.devList[dev_type]["group_by"]["group_by_fields"]);
if(_group_by_fields == null) {
return [];
}
var dev_list = this.devList[dev_type], _filter_objs = [];
var _group_by_obj = this.getGroupByDataByField(group_by, dev_type, filters);
var _idx = 0, _gix = 0, _rsfi = 0;
if(filters != null && filters instanceof Array) {
for(_idx=0; _idx<filters.length; _idx++) {
if((filters[_idx]['isDrillDown'] == null) || (filters[_idx]["isDrillDown"] == false)) continue;
var _fname = filters[_idx]["name"];
if (comp_obj && comp_obj["datasrc"]["map_group_by"] && _fname == comp_obj["datasrc"]["map_group_by"]["filter_name"]){
_fname = comp_obj["datasrc"]["map_group_by"]["group_by_name"];
}
if (dev_list["group_by"]["group_by_field_info_list"][_fname] == undefined){
if ((_fname =this.getFieldName(_fname,dev_type)) == null)
continue;
}
for(_gix=0; _gix<_group_by_fields.length; _gix++) {
if(_group_by_fields[_gix] == _fname) {
_group_by_fields.splice(_gix, 1);
}
_filter_objs.push(
dev_list["group_by"]["group_by_field_info_list"][_fname]);
}
}
}
if(type == null && _filter_objs.length > 0) {
for(_idx=0; _idx < _filter_objs.length; _idx++) {
for(_gix=_group_by_fields.length-1; _gix>=0; _gix--) {
if((_rsfi = $.inArray(_group_by_fields[_gix], _filter_objs[_idx]["fields"])) >= 0) {
var _tmp2 = _filter_objs[_idx]["group_by_aggregates"][_rsfi];
if(_tmp2.match(/mapped/)) {
_group_by_fields.splice(_gix, 1);
}
}
}
}
}
if(type != null && type == "2d_pie_drilldown") {
if(group_by != null && typeof(group_by) == "string" && group_by.length > 0) {
for(_gix=0; _gix<_group_by_fields.length; _gix++) {
if(_group_by_fields[_gix] == group_by) {
}
}
}
}
return _group_by_fields;
}
this.getPefTabList = function(data) {
if((data !=null) && (data['group_by'] != null)) {
var currGroupBy = data['group_by'];
}
var groupByFields= [];
var device_type = 'fw_visibility_rec', tabsList = [];
groupByFields = this.getDrillDownList(device_type,
data["filter"]["filter_list"], currGroupBy,null,data);
if(currGroupBy == null) {
currGroupBy = groupByFields[0];
}
var _model = WebUtil.getSwitchModel();
for(var i=0;i<groupByFields.length;i++) {
if(!(/^Aruba(?:62|65|32|34|36|60)/.test(_model)) && groupByFields[i] == "app_category_id") {
continue;
}
var _ui_prop = null, display_field = null;
_ui_prop = this.getUiProperty(groupByFields[i], device_type);
if((display_field = this.getDisplayField(groupByFields[i], device_type)) != null) {
_ui_prop = this.getUiProperty(display_field, device_type);
}
tabsList.push({
"group_by":       groupByFields[i],
"display_string": this.getUiDispString(_ui_prop["disp_prop"]),
"selected":       (groupByFields[i] == currGroupBy ? true : false)
});
}
return tabsList;
}
this.getPefHeadLessTableList = function(data) {
if((data !=null) && (data['group_by'] != null)) {
var currGroupBy = data['group_by'];
}
var avoid_list = [];
var i=0, headlessTblList = [], device_type = 'fw_visibility_rec';
var groupByFields = this.getDrillDownList(device_type,
data["filter"]["filter_list"], currGroupBy);
if(currGroupBy == null) {
currGroupBy = groupByFields[0];
}
for(i=0; i<groupByFields.length; i++) {
if(groupByFields[i] == currGroupBy || avoid_list.indexOf(groupByFields[i]) > -1 ) continue;
headlessTblList.push({
"group_by": groupByFields[i],
"fields":   "fw_total_bytes",
"aggs":     "sum"
});
}
return headlessTblList;
}
this.getDeviceTypeByFieldName = function(fname) {
var _dev = "", _wdevList = null, _count = 0;
for(_dev in this.devList) {
if(_dev == "") continue;
_wdevList = this.devList[_dev]["device_fields"];
if(_wdevList[fname] != null) {
switch(_wdevList[fname]["value_derivation"]["type_of_value"]) {
case "simple":
case "simple_value_derived_from_related_device":
case "computed_from_other_fields":
return _dev;
default:
;
break;
}
}
}
return _dev;
}
this.getColumnGroup = function(fname,dtype) {
var uiProp = this.getUiProperty(fname,dtype);
if(uiProp['disp_prop']['column_group'] != null) {
var colGroup = uiProp['disp_prop']['column_group'];
return uiProp['col_group_list'][colGroup]['display_name'];
}
return null;
}
this.getDeviceTypeGroupString = function(fname, dtype) {
var _dev = "", _show = false, _wdevList = null, _count = 0;
var _wdevList = this.devList[dtype] || null;
var _ui_prop  = this.getUiProperty(fname, dtype);
if(_wdevList == null || _wdevList["device_fields"] == null) {
return "";
} else if(AQS.getHashValue().match(/mwips/)) {
return "";
}
if(_ui_prop["field_list"]["count_of_device"] ||
this.isNameColumn(_ui_prop, fname) == true) {
return "";
}
if(_wdevList["device_fields"][fname] != null) {
var _rel_type = _wdevList["device_fields"][fname]["value_derivation"];
switch(_rel_type["type_of_value"]) {
case "simple_value_derived_from_related_device":
_dev = _rel_type[_rel_type["type_of_value"]]["related_device"];
_show = _rel_type[_rel_type["type_of_value"]]["display_related_device_in_ui"] || false;
if(_dev != dtype && _show == true) {
return this.getDeviceTypeDisplayString(_dev);
}
return "";
break;
default:
;
break;
}
}
return "";
for(_dev in this.devList) {
if(_dev == "") continue;
_wdevList = this.devList[_dev]["device_fields"];
if(_wdevList[fname] != null) {
switch(_wdevList[fname]["value_derivation"]["type_of_value"]) {
case "simple_value_derived_from_related_device":
case "computed_from_other_fields":
if(_dev != dtype) {
return this.getDeviceTypeDisplayString(_dev);
}
return "";
break;
default:
;
break;
}
}
}
return _dev;
}
this.isFieldNameInDevType = function(fname, dev_type) {
if(fname == null || fname == "" || dev_type == null || dev_type == "") {
return false;
}
var flag = false;
if(this.devList[dev_type] != null &&
this.devList[dev_type]["device_fields"][fname] != null) {
flag = true;
}
return flag;
}
this.getUiStringLen = function(ui_prop, which, aggType) {
var _ix = 0, possible_value = [], tokenized_str = ui_prop["display_string"].split(" ");
var displayStringLength = ui_prop['display_string'].length;
var wstr = "", mm_value = ui_prop["min_length_in_chars"];
if((aggType != null) && (aggType == 'count_distinct'))
mm_value = 6;
return mm_value;
}
this.getDevRelationshipType = function(dev_type, to_dev_type) {
var key = "";
if(dev_type == null || to_dev_type == null) {
return null;
}
for(key in this.devRelList) {
if(this.devRelList[key]["device"] == dev_type &&
this.devRelList[key]["related_to_device"] == to_dev_type) {
return {
"name":key,
"device":dev_type,
"related_to_device":to_dev_type,
"device_relationship_type":this.devRelList[key]["device_relationship_type"],
"device_relationship_fields":this.devRelList[key]["device_relationship_fields"]
};
}
}
return null;
}
this.getUiProperty = function(fname, dvctype) {
var rslt = [];
if(fname == null || dvctype == null) {
return rslt;
}
rslt["dev_list"]   = this.devList[dvctype];
rslt["field_list"] = this.fieldList[fname];
rslt["disp_prop"]  = rslt["field_list"]["display_props"];
rslt["data_type"]  = this.dataCapList[rslt["field_list"]["data_type"]];
rslt["cat_list"]   = this.catList;
rslt["col_group_list"]   = this.colGroupList;
return rslt;
}
this.getFieldNameProperty = function(fname) {
if(fname == null || this.fieldList[fname] == null) {
return null;
}
return this.fieldList[fname];
}
this.getDefaultUiValueFormat = function(ui_prop) {
var str = "";
switch(ui_prop["data_type"]["type"]) {
case "unsigned_int_8":
case "unsigned_int_16":
case "unsigned_int_32":
case "unsigned_int_64":
case "signed_int_8":
case "signed_int_16":
case "signed_int_32":
case "signed_int_64":
str = "0";
break;
case "ip_address":
str = "0.0.0.0";
break;
case "mac_address":
str = "00:00:00:00:00:00";
break;
case "field_array":
case "fixed_size_array":
str = this.getFixedDistributionValue(ui_prop, null);
break;
default:
}
return str;
}
this.setUiValueFormat = function(row, idx, ui_prop) {
var value = "", rslt = "";
if(row == null || row[idx] == null) {
return this.getDefaultUiValueFormat(ui_prop);
}
value = row[idx];
switch(ui_prop["data_type"]["type"]) {
case "timestamp":
rslt = WmsHelper.fmtIntlTime(value, this.time_t["offset_val"]);
return rslt;
case "enum":
var key = "", enum_details = ui_prop["field_list"]["enum_details"];
for(key in enum_details) {
if(enum_details[key]["value"] == parseInt(value)) {
return enum_details[key]["display_string"];
}
}
return "";
case "field_array":
case "fixed_size_array":
case "variable_size_array":
return this.getFixedDistributionValue(ui_prop, value);
case "bitmask":
return this.getBitmaskValue(ui_prop, value);
default:
return this.getDataValue(ui_prop, value);
}
}
this.isDefaultValue = function(val, ui_prop) {
var default_val = this.getDefaultUiValueFormat(ui_prop);
return (val == default_val) ? true : false;
}
this.getBasenameByDeviceType = function(device_type,comp_name) {
var idx = 0;var comp_names = [];
for(idx=0; idx<AQS.basenameMapping.length; idx++) {
if(AQS.basenameMapping[idx]["device_type"] == device_type) {
if (AQS.basenameMapping[idx]["comp_name"] == undefined)
return AQS.basenameMapping[idx]["basename"].replace("#", "");
else if ( AQS.basenameMapping[idx]["comp_name"] == comp_name)
return AQS.basenameMapping[idx]["basename"].replace("#", "");
else {
comp_names = AQS.basenameMapping[idx]["comp_name"];
for (var i = 0 ; i < comp_names.length; i ++){
if (comp_names[i] == comp_name)
return AQS.basenameMapping[idx]["basename"].replace("#", "");
}
}
}
}
return "";
}
this.getTimeDisplayStr = function(input) {
var obj = null, ret_time = input;
if(ret_time instanceof String && !isNaN(ret_time)) {
ret_time = (new Date(ret_time)).valueOf() / 1000;
} else if(typeof ret_time == "string") {
ret_time = this.convertToSeconds(ret_time);
}
var hour = parseInt(ret_time / 3600), min = 0, sec = 0;
min = parseInt((ret_time - (hour * 3600)) / 60);
sec = parseInt((ret_time - (hour * 3600) - (min * 60)));
obj = {
"hour":hour,
"min":min,
"sec":sec
};
return obj;
}
this.mapValToIntValue = function(disp_str, field_name) {
if(field_name == null) return "error.1";
var _wfl = "";
if((_wfl = this.fieldList[field_name]) != null) {
switch(_wfl["data_type"]) {
case "enum":
var _ix = 0, _img_ptr = null, _enum_details = _wfl["enum_details"];
if(disp_str == "") {
return _enum_details[_ix]["value"];
}
for(_ix in _enum_details) {
_img_ptr = _enum_details[_ix]["image"] || null;
if(_enum_details[_ix]["display_string"] == disp_str ||
(_img_ptr != null && _img_ptr == disp_str) ||
_ix == disp_str) {
return _enum_details[_ix]["value"];
}
}
break;
case "bitmask":
var _bit = parseInt(disp_str), _bitmask_details = _wfl["bitmask_details"];
return Math.pow(2, _bit);
case "timestamp":
var value = this.convertToSeconds(disp_str);
return value;
default:
return disp_str;
}
}
return "error.2";
}
this.getObjectPropertySheetFilter = function(devtype) {
var ix=0, _rs = [];
if(devtype == "network" || devtype == "system" || devtype == "hwmon_sys_info" || devtype == "controller_ip" || devtype == "licensing_info" || devtype == "hwmon_sensor_stats" || devtype == "hwmon_sensor_descs" || devtype == "controller_info") {
return _rs;
} else if(this.devList[devtype]) {
_rs["key_field"] = this.devList[devtype]["key_field"];
var _tmp = this.getFilterProperty([_rs["key_field"]], devtype);
var implodedOps = _tmp[0]["operators"].join(",");
if(WebUtil.in_array("equals", implodedOps) == true) {
_rs["operator"] = "equals";
} else if(WebUtil.in_array("matches", implodedOps) == true) {
_rs["operator"] = "matches";
}
}
return _rs;
}
this.setUiProperty = function(ui_obj, type, table_obj) {
if(type != null && ui_obj["disp_prop"][type] != null) {
var str = ui_obj["disp_prop"][type];
switch(type) {
case "category":
if(ui_obj["cat_list"][str]) {
return ui_obj["cat_list"][str]["display_name"];
}
break;
case "formatting":
if(str == "custom_processing" || str == "custom_formatting") {
return "";
} else if(str == "kmg_rate") {
return "kmg";
}
return str;
break;
default:
return str;
break;
}
}
switch(type) {
case "color":
case "image":
if(table_obj != null && table_obj["enable"] == true) {
var _color = "default", _hist_details = ui_obj["field_list"]["display_props"]["histogram_details"];
if(_hist_details != null) {
var _max_val = -1, _cmp_val = eval(table_obj["value"]);
if(isNaN(_cmp_val)) {
return "default";
}
if(ui_obj["field_list"]["percent_of"] != null) {
_cmp_val = parseFloat((_cmp_val * 100).toFixed(2));
}
for(var key in _hist_details["range_list"]) {
_max_val = _hist_details["range_list"][key]["end_range"];
}
for(var key in _hist_details["range_list"]) {
var _rlist = _hist_details["range_list"][key];
if(_cmp_val >= _rlist["start_range"] && _cmp_val < _rlist["end_range"]) {
_color = _rlist["color_code"] ? _rlist["color_code"] : "default";
return (_color.match("dist_normal") ? "default" : _color);
} else if(_max_val == _rlist["end_range"] && _cmp_val >= _max_val) {
_color = _rlist["color_code"] ? _rlist["color_code"] : "default";
return (_color.match("dist_normal") ? "default" : _color);
}
}
} else if(ui_obj["field_list"]["enum_details"] != null) {
var _cc = "", key = "";
var _cmp_val = "";
try {
_cmp_val = eval(this.mapValToIntValue(table_obj["value"], ui_obj["field_list"]["field_name"]));
} catch (e) {
_cmp_val = "";
}
var _enum_details = ui_obj["field_list"]["enum_details"] || [];
if(isNaN(_cmp_val)) {
return "default";
}
for(key in _enum_details) {
if(_enum_details[key]["value"] == _cmp_val) {
_cc = type == "color" ? (_enum_details[key]["color_code"] || "default") :
(_enum_details[key]["image"] || "");
if(type == "color") _cc = ui_obj["field_list"]["display_props"]["text_color_code"] || _cc;
if(_cc != "default" && _cc.toString().length == 0) {
_cc = type == "color" ? "default" : null;
}
return _cc;
}
}
}
}
if(type == 'image')
return null;
else
return "default";
break;
case "formatting":
default: return "";
}
}
this.getFilterProperty = function(data, dev_type,datasrc) {
var ix=0, result=[], lix=-1, _ui_prop = "";
var filter_struct = {
"name"              : ""
, "data_type"       : ""
, "is_filterable"   : false
, "operators"       : []
, "possible_values" : []
, "user_action"     : ""
};
if(goog.isDefAndNotNull(datasrc) && goog.isDefAndNotNull(datasrc.is_filterable_false)) {
if(!goog.isArray(datasrc.is_filterable_false.field_name)) {
datasrc.is_filterable_false.field_name = [datasrc.is_filterable_false.field_name];
}
}
var groupByDisplayField = "";
if(datasrc != null) {
if(datasrc['group_by'] != null) {
groupByDisplayField = this.getDisplayField(datasrc['group_by'],dev_type,'mapped');
if(groupByDisplayField == null)
groupByDisplayField = datasrc['group_by'];
}
}
if(data && data.length > 0) {
for(ix=0; ix<data.length; ix++) {
_ui_prop = this.getUiProperty(data[ix], dev_type);
lix = result.push(clone(filter_struct));
result[(lix-1)]["name"] = data[ix];
result[(lix-1)]["data_type"] = this.getUiDataType(_ui_prop["data_type"], data[ix]);
if(groupByDisplayField != "") {
if(data[ix] == groupByDisplayField) {
result[(lix-1)]["is_filterable"] = true;
} else {
result[(lix-1)]["is_filterable"] = false;
}
} else {
result[(lix-1)]["is_filterable"] = _ui_prop["data_type"]["is_filterable"];
if(goog.isDefAndNotNull(datasrc) && goog.isDefAndNotNull(datasrc.is_filterable_false) && datasrc.is_filterable_false.field_name.indexOf(data[ix]) > -1) {
result[(lix-1)]["is_filterable"] = false;
}
}
result[(lix-1)]["operators"] = clone(_ui_prop["data_type"]["permitted_operators"]);
if(_ui_prop["data_type"]["type"] == "enum" ||
_ui_prop["data_type"]["type"] == "bitmask") {
var iy=0, tmp = this.getDataDetails(_ui_prop, "list");
for(iy in tmp) {
result[(lix-1)]["possible_values"].push(this.getUiDispString(tmp[iy]));
}
}
result[(lix-1)]["user_action"] = result[(lix-1)]["is_filterable"] == true ?
'ADD_UPDATE_FILTER' : '';
}
}
purge(_ui_prop, tmp);
return result;
}
this.getFieldnameByView = function(dvctype, view_name, all, ui_prop) {
var _category = null, _i, _wptr = this.devList[dvctype]["field_category_list"];
var _all = (all == null) ? false : all;
var _entries = [];
if(_wptr == null) {
return "";
}
for(_i in _wptr) {
if(_i == null) continue;
if(view_name != null && view_name.toString().length > 0) {
if(_i == view_name) {
_category = _wptr[_i];
break;
}
} else if(all == true && ui_prop != null) {
if(_category == null) {
_category = [];
}
_category[_wptr[_i]["name"]] = {
"field":_wptr[_i]["fields"].join(" "),
"is_default":_wptr[_i]["is_default"],
"display_string":ui_prop["cat_list"][_i]["display_name"]
};
} else {
if(_wptr[_i]["is_default"] == true) {
_category = _wptr[_i];
}
}
}
return _category;
}
this.validateContent = function(haystack, type, icase) {
var _flag = true, _icase = icase == null ? false : icase;
var _haystack_ = haystack, needle = "", _needle_ = "";
if(haystack != null && haystack != "" && haystack.toString().length > 0) {
switch(type) {
case "controller_role":
needle = WebUtil.isMaster("string");
break;
case "mgmt_user_role":
needle = ArciHelper.perm.role;
break;
case "ems_enabled":
needle = ArciHelper.isEms;
break;
case "model":
needle = WebUtil.getSwitchModel();
break;
case "license_feature":
default:
needle = "";
break;
}
if(_icase == false) {
_haystack_ = haystack.toString().toLowerCase();
_needle_   = needle.toString().toLowerCase();
}
if(type == "license_feature") {
if(_haystack_) _haystack_ = _haystack_.toUpperCase();
_flag = this.isLicenseKeysInstalled(_haystack_);
} else if(type == "enable_feature") {
_flag = WebUtil.isFeatureEnabled(_haystack_);
} else if(type == "ems_enabled") {
_flag = needle === eval(haystack);
} else {
_flag = WebUtil.in_array(_needle_, _haystack_);
}
}
return _flag;
}
this.isLicenseKeysInstalled = function(licenseList) {
var checkLicenses;
if(licenseList != null)
checkLicenses = licenseList.split(',');
for(var i=0;i<checkLicenses.length;i++) {
if(WebUtil.isLicenseKeysInstalled(checkLicenses[i]) == false)
return false;
}
return true;
}
this.convertToSeconds = function(input) {
var rslt = 0;
if(typeof input == "number") {
rslt = input;
} else if(typeof input == "string" && !isNaN(input)) {
rslt = parseInt(input);
} else if(input.match(new RegExp(/(.*) hour (.*) min (.*) sec/))) {
rslt = (parseInt(RegExp.$1) * 3600) + (parseInt(RegExp.$2) * 60) + parseInt(RegExp.$3);
} else if(input.match(new RegExp(/(.*) hour (.*) min/))) {
rslt = (parseInt(RegExp.$1) * 3600) + (parseInt(RegExp.$2) * 60);
} else if(input.match(new RegExp(/(.*) hour/))) {
rslt = (parseInt(RegExp.$1) * 3600);
}
return rslt;
}
this.getBitmaskValue = function(header, value) {
if(header == null) {
return "";
}
var _val = (value == null || value == "") ? 0 : parseInt(value);
var _bitmask_details = header["field_list"]["bitmask_details"][_val];
if(_bitmask_details != null && _bitmask_details["display_string"]) {
return _bitmask_details["display_string"];
}
return "";
}
this.getFixedDistributionValue = function(header, value, is_2d_pie) {
var _vals = {"data":[]}, _ix, _array_details = header["field_list"]["array_details"];
var _cnt = 0, _val_array = ((value == null) ? null : value.split(",")), _total_val = 0;
for (var _ui = 0; _val_array && _ui < _val_array.length; _ui++) {
_total_val += parseInt(_val_array[_ui]);
}
for(_ix in _array_details) {
var _div_value = ((_val_array && _val_array[_cnt] == 0 || _total_val == 0) ? 0 :
((parseInt(_val_array[_cnt]) / _total_val) * 100).toFixed(0));
if(is_2d_pie) {
_div_value = _val_array[_cnt];
}
_last_idx = _vals["data"].push({
"value": _div_value,
"color": _array_details[_ix]["color_code"]
});
_vals["data"][(_last_idx-1)]["x"] = _array_details[_ix]["fd_display_string"] || _array_details[_ix]["display_string"];
_cnt++;
}
return _vals;
}
this.getDataValue = function(header, value, for_filter) {
switch(header["data_type"]["type"]) {
case "timestamp":
var rslt = "";
if(for_filter) {
var tkey = "", ret_time = this.getTimeDisplayStr(value);
for(tkey in ret_time) {
if(ret_time[tkey] == 0) continue;
rslt += (rslt.length > 0) ? " " : "";
rslt += ret_time[tkey] + " " + tkey;
}
} else {
rslt = WmsHelper.fmtIntlTime(value, this.time_t["offset_val"]);
}
return rslt;
case "bitmask":
return this.getBitmaskValue(header, value);
case "field_array":
case "fixed_size_array":
case "variable_size_array":
return this.getFixedDistributionValue(header, value);
case "enum":
if(header["field_list"]["enum_details"]) {
if(!isNaN(parseInt(value)) && value > -1) {
var prop = header["field_list"]["enum_details"][parseInt(value)];
return prop != null ? this.getUiDispString(header["field_list"]["enum_details"][parseInt(value)]) : "--";
}
return value;
}
case "unsigned_int_8":
case "unsigned_int_16":
case "unsigned_int_32":
case "unsigned_int_64":
case "signed_int_8":
case "signed_int_16":
case "signed_int_32":
case "signed_int_64":
if(header["field_list"]["display_props"]["histogram_details"] != null) {
var _iy = 0;
}
return value;
default:
return value;
}
}
this.isHiddenFromUser = function(dev_type, fname) {
if(dev_type == null || dev_type.length == 0 || fname == null || fname.length == 0) {
dev_type = this.getDeviceTypeByFieldName(fname);
if(dev_type == null) {
throw new Error("isHiddenFromUser() : dev_type="+dev_type+", fname="+fname);
return false;
}
return eval(dev_type["device_fields"][fname]["is_hidden_from_user"]);
} else if(dev_type["device_fields"][fname] != null &&
dev_type["device_fields"][fname]["is_hidden_from_user"] != null) {
return eval(dev_type["device_fields"][fname]["is_hidden_from_user"]);
}
return false;
}
this.getNameFields = function(dev_type, fname, ret_array, excl_list) {
var _ret_as_array = (ret_array != null && ret_array == true ? true : false);
var _excluded_list = (excl_list == null ? [] : excl_list);
if(fname != null) {
var ui_prop = this.getUiProperty(fname, dev_type);
if(ui_prop["dev_list"]["name_fields"]) {
if(_ret_as_array == true) {
return ui_prop["dev_list"]["name_fields"];
} else {
return ui_prop["dev_list"]["name_fields"].join(",");
}
}
} else {
var _iy=0, _ix=0, _name_fields = clone(this.devList[dev_type]["name_fields"]);
for(_iy=0; _iy<_excluded_list.length; _iy++) {
for(_ix=0; _ix<_name_fields.length; _ix++) {
if((_excluded_list[_iy] == _name_fields[_ix]) || (_name_fields[_ix] == null)) {
_name_fields.splice(_ix, 1);
}
}
}
if(_ret_as_array == true) {
return _name_fields;
} else {
return _name_fields.join(",");
}
}
return "";
}
this.getKeyFields = function(fname, dtype) {
var dvc_type = (dtype == null ? null : dtype), ui_prop = [];
if(dvc_type == null) {
dvc_type = this.getDeviceTypeByFieldName(fname);
}
if(dvc_type != null && (dvc_type != "network" || dvc_type != "system" || dvc_type != "hwmon_sys_info" || dvc_type != "controller_ip" || dvc_type != "licensing_info" || dvc_type != "hwmon_sensor_stats" || dvc_type != "hwmon_sensor_descs" || dvc_type != "controller_info")) {
ui_prop = this.getUiProperty(fname, dvc_type);
if(ui_prop["dev_list"]["key_field"]) {
return ui_prop["dev_list"]["key_field"]
}
}
return "";
}
this.setUiPercentValues = function(_d, ui_prop, is_prepercent) {
var _ix = 0, _value=null, _pct_of = ui_prop["field_list"]["percent_of"];
if(_pct_of == null || _d["value"] == "N/A") {
return;
}
var _pct_ui_prop = null, _pct_dtype = this.getDeviceTypeByFieldName(_pct_of);
var _pct_short_form = false;
var _ppct = is_prepercent != null && is_prepercent == true ? true : false;
_pct_ui_prop = this.getUiProperty(_pct_of, _pct_dtype);
if(_d["value"] == "") {
_d["value"] = "0/0";
}
var value = _d["value"].split("/");
if(value.length != 2) {
;
} else if(_pct_ui_prop["disp_prop"] == null) {
_d["value"] = value;
} else {
var _d_fmt = ui_prop["disp_prop"]["formatting"] ?  ui_prop["disp_prop"]["formatting"] : this.getUiDataType(ui_prop["data_type"]);
var _fl_fmt = _pct_ui_prop["disp_prop"]["formatting"] ?  _pct_ui_prop["disp_prop"]["formatting"] : this.getUiDataType(_pct_ui_prop["data_type"]);
_d["value"] = [value[0], _d_fmt, value[1], _fl_fmt];
}
if(ui_prop["disp_prop"]["display_only_percent_value"] != null) {
_pct_short_form = eval(ui_prop["disp_prop"]["display_only_percent_value"]);
}
_d["formatting"] = _pct_short_form ? "short_form_percent" : "long_form_percent";
if(_ppct == true) {
_d["formatting"] = "prepercent";
if(value) {
_d["value"]  = value[0];
}
}
purge(_pct_ui_prop);
return;
}
this.isNameColumn = function(ui_prop, fname) {
var _rslt = false, name_fields = "";
if(ui_prop["dev_list"]["name_fields"]) {
name_fields = ui_prop["dev_list"]["name_fields"].join(",");
_rslt = WebUtil.in_array(fname, name_fields);
}
return _rslt;
}
this.getColumnHeaders = function(dev_type, datasrc,currStateInfo) {
var h = [], nfh = [], fname = "", _ui_prop = [], _hist_tbl = false;
var fieldList = [];
var defaultFieldList = [];
if(datasrc != null) {
if(datasrc["table_type"] && datasrc["table_type"] == "history") {
_hist_tbl = true;
}
}
if((_hist_tbl == true) && currStateInfo == null) {
nfh.push({
"keys":'time',
"values":"Time"
});
}
if(dev_type == null || dev_type.length <= 0) {
return h;
} else if(this.devList[dev_type]["device_fields"]) {
var _excl_flag = false, _excl_list = "";
if(datasrc != null && datasrc["excluded_columns"] != null) {
_excl_list = datasrc["excluded_columns"]["field"].replace(" ", ",");
_excl_flag = true;
}
if(currStateInfo == null)  {
for(fname in this.devList[dev_type]["device_fields"]) {
fieldList.push(fname);
}
} else {
if(currStateInfo != null) {
var fieldCategories = this.getFieldCategories(dev_type);
if((currStateInfo['category'] != null) && (fieldCategories['field_categories'][currStateInfo['category']] != null))
defaultFieldList = fieldCategories['field_categories'][currStateInfo['category']]['field'].split(' ');
else if(currStateInfo['pageDescrColumns'].length > 0) {
defaultFieldList = currStateInfo['pageDescrColumns'];
} else if('default_cols' in fieldCategories['field_categories']) {
defaultFieldList = fieldCategories['field_categories']['default_cols']['field'].split(' ');
}
if(currStateInfo['columns'].length > 0)
fieldList = currStateInfo['columns'];
else if(currStateInfo['columns'].length == 0) {
fieldList = defaultFieldList;
}
}
}
for(var i=0;i<fieldList.length;i++) {
var fname = fieldList[i];
if((fname == "time") && (_hist_tbl == true)) {
nfh.push({
"keys":fname,
"values":"Time",
"mandatory":true,
'movable': false
});
continue;
}
_ui_prop = this.getUiProperty(fname, dev_type);
if(this.isHiddenFromUser(this.devList[dev_type], fname) == true) {
continue;
}
var isNameColumn = this.isNameColumn(_ui_prop, fname);
var isMandatory=false,isMovable=true;
if($.inArray(fname,defaultFieldList) > -1)
isMandatory = true;
if(isNameColumn) {
isMandatory = true;
isMovable = false;
}
if (isNameColumn && !_hist_tbl) {
if(_excl_flag == true && WebUtil.in_array(fname, _excl_list) == true) {
continue;
}
nfh.push({
"keys":fname,
"values":this.getUiDispString(_ui_prop["disp_prop"]),
"mandatory":isMandatory,
'movable': isMovable
});
} else {
if(_hist_tbl == true) {
if(_ui_prop["field_list"]["is_a_statistic"] == true &&
_ui_prop["data_type"]["is_a_stat_trendable"] == true) {
h.push({
"keys":fname,
"values":this.getUiDispString(_ui_prop["disp_prop"]),
"mandatory":isMandatory,
'movable' : isMovable
});
}
}  else {
if(_excl_flag == true && WebUtil.in_array(fname, _excl_list) == true) {
continue;
}
h.push({
"keys":fname,
"values":this.getUiDispString(_ui_prop["disp_prop"]),
"mandatory":isMandatory,
'movable' : isMovable
});
}
}
}
h = nfh.concat(h);
for(var i=0;i<h.length;i++) {
if(h[i]['keys'] == 'time' && _hist_tbl == true)
continue;
var colGroup = this.getColumnGroup(h[i]['keys'],dev_type);
if(colGroup != null)
h[i]['member_of_group'] = colGroup;
else
h[i]['member_of_group'] = this.getDeviceTypeGroupString(h[i]['keys'],dev_type);
if(currStateInfo == null) {
delete h[i]['mandatory'];
delete h[i]['movable'];
}
}
}
return h;
}
this.getDataDetails = function(data_prop, type, data) {
var _flist = data_prop["field_list"];
if(type == "dist" || type == "list" || type == "distribution") {
switch(_flist["data_type"]) {
case "enum": return _flist["enum_details"];
case "bitmask": return _flist["bitmask_details"];
case "case_sensitive_string":
case "case_insensitive_string":
return data["data"];
case "field_array":
case "fixed_size_array":
var ix=0, _data=[];
for(ix=0; ix<data["data"].length; ix++) {
_data = data["data"][ix]["value"].split(",");
}
return _data;
case "unsigned_int_8":
case "unsigned_int_16":
case "unsigned_int_32":
case "unsigned_int_64":
return data["data"];
default: return [];
}
} else if(type == "histogram") {
switch(_flist["data_type"]) {
case "unsigned_int_8":
case "unsigned_int_16":
case "unsigned_int_32":
case "unsigned_int_64":
case "signed_int_8":
case "signed_int_16":
case "signed_int_32":
case "signed_int_64":
case "time":
return _flist["display_props"]["histogram_details"];
default: return [];
}
}
}
this.getHistogramChartProperty = function(ui_prop, val, type, dd_bucket_filters) {
var _obj = null;
switch (type) {
case "color":
_obj = "";
for (var _key in ui_prop["range_list"]) {
var suip = ui_prop["range_list"][_key], qp = ui_prop["query_params"], _bt = qp["bucket_type"];
var curr_legend = "", _buckets = qp[_bt]["buckets"];
if(_bt == "equal_width_buckets") {
curr_legend = qp[_bt]["start_range"] + (qp[_bt]["increments"] * val);
} else if(_bt == "variable_width_buckets") {
curr_legend = _buckets[val];
}
if (curr_legend >= suip["start_range"] && curr_legend <= suip["end_range"]) {
_obj = (dd_bucket_filters[0] && dd_bucket_filters[1] && curr_legend >= dd_bucket_filters[0]
&& curr_legend < dd_bucket_filters[1]) ? "yellow" : suip["color_code"];
break;
} else if (ui_prop["below_range_bucket_present"] && curr_legend <= ui_prop["start_range_bucket"]
&& suip["start_range"] <= ui_prop["start_range_bucket"]) {
_obj = (dd_bucket_filters[1] && curr_legend < dd_bucket_filters[1]) ? "yellow" : suip["color_code"];
break;
} else if (ui_prop["above_range_bucket_present"] && curr_legend >= ui_prop["end_range_bucket"]
&& suip["end_range"] >= ui_prop["end_range_bucket"]) {
_obj = (dd_bucket_filters[0] && curr_legend >= dd_bucket_filters[0]) ? "yellow" : suip["color_code"];
break;
}
}
break;
case "legends":
_obj = [];
var qp = ui_prop["query_params"], _bt = qp["bucket_type"], _buckets, _no_of_iterations;
if (qp) {
if (_bt == "equal_width_buckets") {
_no_of_iterations = parseInt(qp[_bt]["num_buckets"]) + 1;
} else if (_bt == "variable_width_buckets") {
_buckets = qp[_bt]["buckets"];
_no_of_iterations = _buckets.length;
}
if (ui_prop["below_range_bucket_present"] == true && _bt == "equal_width_buckets") {
_obj.push("<");
}
for (var ix = 0; ix < _no_of_iterations; ix++) {
var _sq_val;
if (_bt == "equal_width_buckets") {
_sq_val = (qp[_bt]["start_range"] + qp[_bt]["increments"] * ix).toString();
} else if (_bt == "variable_width_buckets") {
_sq_val = _buckets[ix];
}
_obj.push(_sq_val);
}
if (ui_prop["above_range_bucket_present"] == true && _bt == "equal_width_buckets") {
_obj.push(">");
}
if (ui_prop["invalid_value_bucket_present"] == true) {
_obj.push("N/A");
}
}
break;
default:
}
return _obj;
}
this.getChartProperty = function(target, cobj, ui_prop) {
var obj = null;
switch(target) {
case "2d_pie":
case "tree_chart":
case "2d_pie_separated":
case "2d_pie_drilldown":
case "circle_chart":
case "pageTabs":
obj = {
"type":"PieChart",
"tooltip":true,
"maxnumpie":(cobj["maxnumpie"] ? clone(cobj["maxnumpie"]) : 9),
"display_total": ((cobj['display_total'] != null) ? cobj['display_total'] : true),
'show_labels' : ((cobj['show_labels'] != null) ? cobj['show_labels'] : true),
"legend_lines_num":(cobj["legend_lines_num"] ? clone(cobj["legend_lines_num"]) : 9),
"separated":("2d_pie_separated" == target ? true : false)
};
if(cobj["sortingSeries"]) {
if(obj.maxnumpie) {
delete obj.maxnumpie;
}
obj.sortingSeries = (cobj["sortingSeries"] != "") ? false : true;
}
if(cobj['total_value'] != null)
obj['total_value'] = cobj['total_value'];
if(cobj['key_field_name'] != null)
obj['key_field_name'] = cobj['key_field_name'];
break;
case "2d_line":
obj = {
"type":"LineCategoryChart",
"tooltip":true,
"allow_decimals":false,
"title":clone(cobj["title"]),
"legends":clone(cobj["legends"]),
"show_legend":clone(eval(cobj["showlegend"])),
"ytitle":(cobj["ytitle"] ? clone(cobj["ytitle"]) : ""),
"ymin": ((typeof(ui_prop) != "undefined") ? this.getChartYmin(ui_prop["disp_prop"]) : 0)
};
if(typeof(cobj["sortingSeries"]) != "undefined")
obj["sortingSeries"] =clone(cobj["sortingSeries"]);
if(cobj["ymax"]) {
obj["ymax"] =  clone(cobj["ymax"]);
}
if(typeof(ui_prop) != "undefined") {
var ymax = this.getChartYmax(ui_prop["disp_prop"]);
if(ymax != null) {
obj["ymax"] = ymax;
}
}
if(cobj["mode"] != null) {
obj["mode"] = clone(cobj["mode"]);
};
if(cobj['colors'] != null) {
var temp_color = clone(cobj['colors']);
if(temp_color.length && temp_color.join("").length) {
obj['colors'] = cobj['colors'];
}
}
break;
case "scatter_plot":
obj = {
"type":"PlotChart",
"tooltip":true,
"xtitle":clone(cobj["xtitle"]),
"ytitle":clone(cobj["ytitle"]),
"legends":clone(cobj["legends"]),
};
if(cobj["ymax"] && cobj["ymax"] != "") {
obj["ymax"] =  clone(cobj["ymax"]);
}
if(cobj["ymin"] && cobj["ymin"] != "") {
obj["ymin"] =  clone(cobj["ymin"]);
}
if(cobj["yaxis"]) {
obj["yaxis"] =  clone(cobj["yaxis"]);
}
if(cobj["ymax"]) obj["ymax"] =  clone(cobj["ymax"]);
break;
case "area_chart":
obj = {
"type":"StackedAreaChart",
"mode":clone(cobj["mirror"]),
"allow_decimals":false,
"stacking":"normal",
"tooltip":true,
"sortingSeries":clone(cobj["sortingSeries"]),
"title":clone(cobj["title"]),
"legends":clone(cobj["legends"].reverse()),
"show_legend":clone(eval(cobj["showlegend"])),
"ytitle":(cobj["ytitle"] ? clone(cobj["ytitle"]) : ""),
"colors":(cobj["colors"] ? clone(cobj["colors"].reverse()) : "")
};
if(cobj["ymax"]) obj["ymax"] =  clone(cobj["ymax"]);
break;
case "area_ns_chart":
obj = {
"type":"StackedAreaChart",
"mode":clone(cobj["mirror"]),
"allow_decimals":false,
"tooltip":true,
"title":clone(cobj["title"]),
"legends":clone(cobj["legends"]),
"show_legend":clone(eval(cobj["showlegend"])),
"ytitle":(cobj["ytitle"] ? clone(cobj["ytitle"]) : "")
};
if(cobj["ymax"]) obj["ymax"] =  clone(cobj["ymax"]);
break;
case "bar_chart":
obj = {
"type":"BarHistogramChart",
"tooltip":true,
"title":clone(cobj["title"]),
"legends":clone(cobj["legends"])
};
break;
case "squished_histogram":
obj = {
"type":"squished_histogram",
"legends":clone(cobj["legends"]),
"formatting":clone(cobj["formatting"]),
"increments":clone(cobj["increments"]),
"num_buckets":clone(cobj["num_buckets"]),
"start_range":clone(cobj["start_range"])
};
break;
case "fixed_distribution":
obj = {
"type":"fixed_distribution",
"legends":clone(cobj["legends"])
};
break;
case "port_view":
obj = {
"legends":clone(cobj["legends"]),
"background":clone(cobj["background"])
};
break;
case "gauge":
var polt_bands;
if (cobj) {
polt_bands = cobj.y_axis.plotBands;
} else {
polt_bands = [{from: 0,to: 33,color: 'green'},  {from: 34,to: 66,color: 'orange'}, {from: 67,to: 100,color: 'red'}];
}
obj = {
"type": "gauge",
"title_position":"bottom",
"separated": true,
"startAngle": -90,
"endAngle": 90,
"pointer_image":"pointer.png",
"plotBorderWidth":0,
"highlight_color": "yellow",
y_axis: {
"min_value":"0",
"max_value":"100",
show_tick:false,
"plotBands": polt_bands
}
};
break;
default:
break;
}
return obj;
}
this.setCustomFormatting = function(obj) {
var _flag = true;
switch(obj["fname"]) {
case "wms_event_wve":
var value = "", _wobj = null, nrow = [], idx = 0, ixh = obj["ixh"];
value = obj["row"][ixh];
if(value != null && value.length > 0) {
nrow = value.split(";");
for(idx=0; idx<nrow.length; idx++) {
_wobj = clone(obj["struct"]);
if(idx == 0) {
_wobj["label"]      = this.getUiDispString(obj["ui_prop"]["disp_prop"], obj["injs"]);
} else {
_wobj["label"]      = "";
}
_wobj["value"]      = nrow[idx];
_wobj["color"]      = this.setUiProperty(obj["ui_prop"], "color");
_wobj["formatting"] = this.setUiProperty(obj["ui_prop"], "formatting");
_wobj["category"]   = this.setUiProperty(obj["ui_prop"], "category");
_wobj["left_click"]["ability"]    = true;
_wobj["left_click"]["event_type"] = "openUrl";
_wobj["left_click"]["target_id"]  = "http://www.wve.org/entries/show/"+nrow[idx];
_wobj["right_click"]["ability"]   = false;
obj["obj"]["data"].push(_wobj);
}
} else if(value == "") {
_wobj = clone(obj["struct"]);
_wobj["label"] = this.getUiDispString(obj["ui_prop"]["disp_prop"], obj["injs"]);
_wobj["value"] = "";
_wobj["color"]      = this.setUiProperty(obj["ui_prop"], "color");
_wobj["formatting"] = this.setUiProperty(obj["ui_prop"], "formatting");
_wobj["category"]   = this.setUiProperty(obj["ui_prop"], "category");
_wobj["left_click"]["ability"]  = false;
_wobj["right_click"]["ability"] = false;
}
break;
default:
_flag = false;
break;
}
return _flag;
}
this.getFiltersFromModel = function(data, devtype) {
var _key = "";
var _ptr = (_ptr ? _ptr : {"filter_prop":"", "filter_list":[]});
_ptr["filter_prop"] = {
"operator":data["global_operator"]
};
for(_key in data["filter_list"]) {
if(_key == "filter") {
var _nested = this.getFiltersFromModel(data["filter_list"][_key], devtype);
if(_nested != null && _nested["filter_list"].length > 0) {
_ptr["filter_list"].push(_nested);
}
} else {
var _staging = null, _f = data["filter_list"][_key];
if(_f["filter"] != null) {
_staging = this.getFiltersFromModel(_f["filter"], devtype);
} else {
_staging = {
"dtype":devtype,
"name":_f["field_name"],
"operator":_f["comp_operator"],
"value":_f["value"]
}
if(_f["value2"]) {
_staging["value2"] = _f["value2"];
}
}
_ptr["filter_list"].push(_staging);
}
}
return _ptr;
}
this.initFilterObject = function(o) {
if(o["filter"] != null) {
return;
}
o["filter"] = {
"filter_prop":{
"operator":"and"
},
"filter_list":[]
};
}
this.concatBuiltInFilters = function(wobj, bfilter) {
if(bfilter != null && bfilter["filter_list"] != null) {
if(wobj["filter"] == null) {
wobj["filter"] = clone(bfilter);
} else if(wobj["filter"]["filter_list"] != null) {
wobj["filter"]["filter_list"].concat(bfilter["filter_list"]);
if(wobj["filter"]["filter_prop"]["operator"] !=
bfilter["filter_prop"]["operator"]) {
wobj["filter"]["filter_prop"]["operator"] = bfilter["filter_prop"]["operator"];
}
}
}
}
this.getBuiltInFilters = function(obj) {
var _ui_prop = obj["ui_prop"] || null;
var _field_name = obj["field_name"] || null;
var _device_type = obj["device_type"] || null;
var _bfilters = [], _global_op = "and";
if(obj == null) {
return null;
} else if(_ui_prop == null) {
if(_field_name == null) {
return null;
} else if(_device_type == null) {
_device_type = this.getDeviceTypeByFieldName(_field_name);
}
_ui_prop = this.getUiProperty(_field_name, _device_type);
}
var _field_prop = _ui_prop["dev_list"]["device_fields"][_field_name];
if(_field_prop != null) {
var _fattr   = _field_prop["value_derivation"]["simple_value_derived_from_related_device"] || null;
var _filters = (_fattr != null) ? _fattr["filter"] || null : null;
if(_filters != null && _filters["global_operator"] != null) {
_global_op = _filters["global_operator"];
}
if(_filters != null && _filters["filter_list"] != null) {
_bfilters = this.getFiltersFromModel(_filters, _fattr["related_device"]);
}
}
return _bfilters;
}
this.setNameValuePairValue = function(row, header, headerLength, data_struct, injs,
xml, is_pop_parent, obj, target) {
var _cstm_proc_hdr = "", _nfidx = 0, _set_key_as_filter = false;
var _ex_header = clone(header);
if(target != "detailed_property_sheet") {
if (injs['name'].match(/comp_ssid_summary/) == null)
header = (injs["datasrc"]["columns"] ? injs["datasrc"]["columns"]["column"] : header);
if(injs["datasrc"]["set_key_field_as_filter"] != null) {
_set_key_as_filter = eval(injs["datasrc"]["set_key_field_as_filter"]);
_key_field_filter = this.getKeyFields(header["key_fields"][0]);
var _tmp_hdr = [], _key_field_filter_struct = {};
for(_nfidx=0; _nfidx<header["hdr_total"]; _nfidx++) {
if(header["disp_fields"][_nfidx]["filter"] == _key_field_filter) {
_key_field_filter_struct = {
"dtype":injs["datasrc"]["device_type"],
"name":header["disp_fields"][_nfidx]["field"],
"operator":"equals",
"value":row[_nfidx]
}
row.splice(_nfidx, 1);
} else {
_tmp_hdr.push(header["disp_fields"][_nfidx]["field"]);
}
}
header = clone(_tmp_hdr);
}
}
var _disp_oo = {
"flag":false,
"field_name":"",
"header_id":"",
"ui_prop":[]
}
if(injs["datasrc"]["disp_out_of"] != null) {
_disp_oo["flag"] = eval(injs["datasrc"]["disp_out_of"]);
_disp_oo["field_name"] = injs["datasrc"]["disp_out_of_field_name"];
_disp_oo["ui_prop"] = this.getUiProperty(injs["datasrc"]["disp_out_of_field_name"],
injs["datasrc"]["device_type"]);
}
if(_disp_oo["flag"] == true) {
for(ixh=0; ixh<header["hdr_total"]; ixh++) {
if(header["disp_fields"][ixh]["field"] == _disp_oo["field_name"]) {
header["disp_fields"].splice(ixh, 1);
_disp_oo["header_id"] = ixh;
header["hdr_total"] = header["disp_fields"].length;
}
}
}
var licence_total_field = "",
show_max_field = {},
show_max_value = {}
v_field_name = "",
sm_field_name = "",
sm_max_field = "",
valid_bit_mapping = {};
if (injs["datasrc"]["show_max_mapping"] && injs["datasrc"]["show_max_mapping"]["map_field"]) {
for (var sm=0; sm<injs["datasrc"]["show_max_mapping"]["map_field"].length; sm++) {
sm_field_name = injs["datasrc"]["show_max_mapping"]["map_field"][sm]["field_name"];
sm_max_field = injs["datasrc"]["show_max_mapping"]["map_field"][sm]["max_field_name"];
show_max_field[sm_field_name] = sm_max_field;
}
}
for(ixh=0; ixh<header["hdr_total"]; ixh++) {
if(injs["datasrc"]["check_valid_bit"] && eval(injs["datasrc"]["check_valid_bit"])) {
v_field_name = header["disp_fields"][ixh]["field"];
if(v_field_name.indexOf("_valid_bit") > 0) {
valid_bit_mapping[v_field_name] = parseInt(row[ixh]);
continue;
}
v_field_name = v_field_name + "_valid_bit";
if (valid_bit_mapping[v_field_name]!==undefined) {
if (valid_bit_mapping[v_field_name]!==1) {
continue;
}
}
}
if (injs["datasrc"]["show_max_mapping"] && injs["datasrc"]["show_max_mapping"]["map_field"]) {
sm_field_name = header["disp_fields"][ixh]["field"];
if(sm_field_name.indexOf("_max") != -1) {
show_max_value[sm_field_name] = parseInt(row[ixh]);
continue;
}
}
var _colon_flag = false, _wobj = clone(data_struct);
if(header["disp_fields"][ixh]["field"] == "") {
obj["data"].push(_wobj);
continue;
}
var _ui_prop = this.getUiProperty(header["disp_fields"][ixh]["field"],
injs["datasrc"]["device_type"]);
if(_ui_prop["disp_prop"]["formatting"] != null &&
_ui_prop["disp_prop"]["formatting"] == "custom_formatting") {
var _set_custom_formatting = this.setCustomFormatting(
{
"row":row,
"ixh":ixh,
"fname":header["disp_fields"][ixh]["field"],
"struct":data_struct,
"obj":obj,
"target":target,
"injs":injs,
"ui_prop":_ui_prop
}
);
if(_set_custom_formatting == true) continue;
}
if(is_pop_parent == false) {
obj["name"] = xml["qname"]
obj["type"] = injs["type"];
if(target == "detailed_property_sheet") {
obj["type"] = "name_value_pair";
obj["component_title"] = "";
} else if(target == "bucketed_summary") {
obj["type"] = "bucketed_summary";
obj["component_title"] = this.getDeviceTypeDisplayString(injs["datasrc"]["device_type"]);
} else if (target == "name_value_pair") {
obj["component_title"] = injs["datasrc"]["disp_title_string"];
}
obj["result"] = xml["result"];
is_pop_parent = true;
}
if(target == "detailed_property_sheet") {
if(header["disp_fields"][ixh]["field"] == _ui_prop["dev_list"]["name_fields"][_nfidx]) {
if(obj["component_title"].length > 0) {
obj["component_title"] += " - ";
obj["component_title"] += this.setUiValueFormat(row, ixh, _ui_prop);
} else {
obj["component_title"] =  this.setUiValueFormat(row, ixh, _ui_prop);
}
_nfidx++;
}
_colon_flag = true;
}
if(_cstm_proc_hdr.length > 0 && WebUtil.in_array(header["disp_fields"][ixh]["field"], _cstm_proc_hdr)) {
continue;
}
var _albl = this.getDeviceTypeGroupString(header["disp_fields"][ixh]["field"],
injs["datasrc"]["device_type"]);
if(_albl.toString().length > 0) {
_albl += " ";
}
_wobj["field_name"]  = header["disp_fields"][ixh]["field"];
_wobj["device_type"] = injs["datasrc"]["device_type"];
_wobj["label"] = _albl + this.getUiDispString(_ui_prop["disp_prop"], injs);
_wobj["value"] = this.setUiValueFormat(row, ixh, _ui_prop);
if(injs["datasrc"]["data_conversion"] && injs["datasrc"]["data_conversion"] == "no") {
if(row && row[ixh]) {
_wobj["value"] = row[ixh];
} else {
_wobj["value"] = _wobj["value"] ? _wobj["value"] : 0;
}
}
_wobj["color"] = this.setUiProperty(_ui_prop, "color");
_wobj["display"] = (_ui_prop["data_type"]["type"].match(/array/) ? "fixed_distribution" : "default");
_wobj["formatting"] = this.setUiProperty(_ui_prop, "formatting");
_wobj["category"] = this.setUiProperty(_ui_prop, "category");
_wobj["data_type"] = this.getUiDataType(_ui_prop["data_type"],
header["disp_fields"][ixh]["field"],
{"field_list":_ui_prop["field_list"]});
if (injs["datasrc"]["show_max_mapping"] && injs["datasrc"]["show_max_mapping"]["map_field"]) {
sm_field_name   = _wobj["field_name"];
sm_max_field    = show_max_field[sm_field_name];
if (sm_max_field) {
_wobj["value"] = _wobj["value"] + " (" + show_max_value[sm_max_field] + ")";
}
}
if(!injs["datasrc"]["no_aqs_help"]) {
_wobj["help_prop"] = this.ahs.getHelp(header["disp_fields"][ixh]["field"],
injs["datasrc"]["device_type"]);
} else {
delete _wobj["help_prop"];
}
_wobj['unit'] = this.getUiUnit(_ui_prop);
var colGroup = this.getColumnGroup(header['disp_fields'][ixh]['field'], injs["datasrc"]["device_type"]);
if(colGroup != null)
_wobj["member_of_group"] = colGroup;
this.setUiPercentValues(_wobj, _ui_prop);
if (injs["datasrc"]["override_display_string"] && injs["datasrc"]["override_display_string"]["fields"]) {
var arrFields = [];
if (injs["datasrc"]["override_display_string"]["fields"] instanceof Array) {
arrFields = injs["datasrc"]["override_display_string"]["fields"];
} else {
arrFields.push(injs["datasrc"]["override_display_string"]["fields"]);
}
for (var ds=0; ds<arrFields.length; ds++) {
if (header['disp_fields'][ixh]['field'] === arrFields[ds]["field_name"]) {
_wobj['label'] = arrFields[ds]["display_string"];
}
}
}
if(_colon_flag == true) {
_wobj["label"] += ":";
}
if(_set_key_as_filter == true) {
this.initFilterObject(_wobj);
_wobj["filter"]["filter_list"].push(_key_field_filter_struct);
}
if(injs["datasrc"]["column_filter"] != null) {
this.initFilterObject(_wobj);
var column_filters = injs["datasrc"]["column_filter"]["filter"];
_wobj["filter"]["filter_list"] =
_wobj["filter"]["filter_list"].concat(clone(column_filters));
}
if(injs["filter"] != null && injs["filter"]['filter_list'] != null && injs['filter']['filter_list'].length > 0) {
this.initFilterObject(_wobj);
_wobj["filter"]["filter_prop"]["operator"] = injs["filter"]["filter_prop"]["operator"];
_wobj["filter"]["filter_list"] =
_wobj["filter"]["filter_list"].concat(clone(injs["filter"]['filter_list']));
}
var _tmp_filter = this.getBuiltInFilters(
{"field_name":header["disp_fields"][ixh]["field"], "ui_prop":_ui_prop});
this.concatBuiltInFilters(_wobj, _tmp_filter);
if(this.isDefaultValue(_wobj["value"], _ui_prop) == false) {
this.setLeftClickProperty(_ui_prop, injs, _wobj, false);
this.setLeftClickAddedProperty(_ui_prop, _wobj,"",injs);
}
if(_disp_oo["flag"] == true) {
_wobj["value"] += " out of ";
_wobj["value"] += this.setUiValueFormat(row, _disp_oo["header_id"],
_disp_oo["ui_prop"]);
_wobj["data_type"] = "case_insensitive_string";
}
if(target == "detailed_property_sheet") {
var _cstm_processing = this.isCustomProcessing(_ui_prop);
if(_cstm_processing["flag"] == true) {
if(_cstm_proc_hdr.length == 0) {
_cstm_proc_hdr = _cstm_processing["rheader"];
} else {
_cstm_proc_hdr += " " + _cstm_processing["rheader"];
}
this.setCustomProcessing(_ui_prop, _wobj, row, header, _cstm_processing);
}
}
if (_wobj['field_name'].match(/ap_name|ssid/) && injs['name'].match(/comp_client_summary_i/)){
_wobj['filter']['filter_list'][0]['name'] = _wobj['field_name'];
_wobj['filter']['filter_list'][0]['value'] =  _wobj['value'];
_wobj['filter']['filter_list'][0]['disp_string'] = _wobj['value'];
}
obj["data"].push(_wobj);
}
}
this.setListNameValuePairValueDistStyle = function(row, header, headerLength, data_struct,
injs, xml, is_pop_parent, obj, target) {
var _cstm_proc_hdr = "", _nfidx = 0;
var _ex_header = clone(header);
header = (injs["datasrc"]["columns"] ? injs["datasrc"]["columns"]["column"] : header);
switch(target) {
case "name_value_pair":
var _lbl_ix = 0, _val_ix = 1;
var _colon_flag = false, _wobj = clone(data_struct);
if(header["disp_fields"][_val_ix]["field"] == "") {
obj["data"].push(_wobj);
return;
}
var _lbl_ui_prop = this.getUiProperty(header["disp_fields"][_lbl_ix]["field"],
injs["datasrc"]["device_type"]);
var _val_ui_prop = this.getUiProperty(header["disp_fields"][_val_ix]["field"],
injs["datasrc"]["device_type"]);
if(_lbl_ui_prop["disp_prop"]["formatting"] != null &&
_lbl_ui_prop["disp_prop"]["formatting"] == "custom_formatting") {
var _set_custom_formatting = this.setCustomFormatting(
{
"row":row,
"ixh":_val_ix,
"fname":header["disp_fields"][_lbl_ix]["field"],
"struct":data_struct,
"obj":obj,
"target":target,
"injs":injs,
"ui_prop":_lbl_ui_prop
}
);
if(_set_custom_formatting == true) return;
}
if(is_pop_parent == false) {
obj["name"] = xml["qname"]
obj["type"] = injs["type"];
if(target == "detailed_property_sheet") {
obj["type"] = "name_value_pair";
obj["component_title"] = "";
} else if(target == "bucketed_summary") {
obj["type"] = "bucketed_summary";
obj["component_title"] = this.getDeviceTypeDisplayString(injs["datasrc"]["device_type"]);
} else if(target == "name_value_pair") {
if(injs["datasrc"]["disp_title_string"] != null) {
obj["component_title"] = injs["datasrc"]["disp_title_string"];
}
}
obj["result"] = xml["result"];
is_pop_parent = true;
}
if(target == "detailed_property_sheet") {
if(header["disp_fields"][_lbl_ix]["field"] == _lbl_ui_prop["dev_list"]["name_fields"][_nfidx]) {
if(obj["component_title"].length > 0) {
obj["component_title"] += " - ";
obj["component_title"] += this.setUiValueFormat(row, _val_ix, _lbl_ui_prop);
} else {
obj["component_title"] =  this.setUiValueFormat(row, _val_ix, _lbl_ui_prop);
}
_nfidx++;
}
_colon_flag = true;
}
if(_cstm_proc_hdr.length > 0 && WebUtil.in_array(header["disp_fields"][_val_ix]["field"], _cstm_proc_hdr)) {
return;
}
_wobj["field_name"]  = header["disp_fields"][_val_ix]["field"];
_wobj["device_type"] = injs["datasrc"]["device_type"];
_wobj["label"] = this.setUiValueFormat(row, _lbl_ix, _lbl_ui_prop);
if(_wobj["label"].length >0 ) _wobj["label"] + ":";
_wobj["value"] = this.setUiValueFormat(row, _val_ix, _val_ui_prop);
_wobj["color"] = this.setUiProperty(_val_ui_prop, "color");
_wobj["display"] = (_val_ui_prop["data_type"]["type"].match(/array/) ? "fixed_distribution" : "default");
_wobj["formatting"] = this.setUiProperty(_val_ui_prop, "formatting");
_wobj["category"] = this.setUiProperty(_lbl_ui_prop, "category");
_wobj["data_type"] = this.getUiDataType(_val_ui_prop["data_type"],
header["disp_fields"][ixh]["field"],
{"field_list":_val_ui_prop["field_list"]});
_wobj["help_prop"] = this.ahs.getHelp(header["disp_fields"][_val_ix]["field"], injs["datasrc"]["device_type"]);
this.setUiPercentValues(_wobj, _val_ui_prop);
if(_colon_flag == true) {
_wobj["label"] += ":";
}
if(injs["datasrc"]["column_filter"] != null) {
this.initFilterObject(_wobj);
var column_filters = injs["datasrc"]["column_filter"]["filter"];
_wobj["filter"]["filter_list"] =
_wobj["filter"]["filter_list"].concat(clone(column_filters));
}
if(injs["filter"] != null && injs["filter"].length > 0) {
this.initFilterObject(_wobj);
_wobj["filter"]["filter_prop"]["operator"] = injs["filter"]["filter_prop"]["operator"];
_wobj["filter"]["filter_list"] =
_wobj["filter"]["filter_list"].concat(clone(injs["filter"]));
}
var _tmp_filter = this.getBuiltInFilters(
{"field_name":header["disp_fields"][ixh]["field"], "ui_prop":_lbl_ui_prop});
this.concatBuiltInFilters(_wobj, _tmp_filter);
var _item_filter = {
"dtype":injs["datasrc"]["device_type"],
"name":header["disp_fields"][_lbl_ix]["field"],
"operator":"equals",
"value": this.setUiValueFormat(row, _lbl_ix, _lbl_ui_prop)
}
this.initFilterObject(_wobj);
_wobj["filter"]["filter_list"] =
_wobj["filter"]["filter_list"].concat(_item_filter);
if(this.isDefaultValue(_wobj["value"], _val_ui_prop) == false) {
this.setLeftClickProperty(_val_ui_prop, injs, _wobj, false);
this.setLeftClickAddedProperty(_val_ui_prop, _wobj);
}
if(target == "detailed_property_sheet") {
var _cstm_processing = this.isCustomProcessing(_val_ui_prop);
if(_cstm_processing["flag"] == true) {
if(_cstm_proc_hdr.length == 0) {
_cstm_proc_hdr = _cstm_processing["rheader"];
} else {
_cstm_proc_hdr += " " + _cstm_processing["rheader"];
}
this.setCustomProcessing(_val_ui_prop, _wobj, row, header, _cstm_processing);
}
}
obj["data"].push(_wobj);
break;
default:
break;
}
return;
}
this.setListTypeDistData = function(row, header, name_colid, data_struct, injs, obj, target) {
var ixh = 0, _ui_prop = [], _wobj = {}, _tmp = [];
for(ixh=0; ixh<header.length; ixh++) {
_wobj = clone(data_struct);
if(header[ixh] == "") {
obj["data"]["dataset"].push(_wobj);
}
_ui_prop = this.getUiProperty(header[ixh], injs["datasrc"]["device_type"]);
_name_fields = _ui_prop["dev_list"]["name_fields"].join(",");
obj["data_type"] = this.getUiDataType(_ui_prop["data_type"], _ui_prop["field_list"]["field_name"]);
obj["component_title"] = this.getUiDispString(_ui_prop["disp_prop"]);
if(row != null)
_tmp = this.getFixedDistributionValue(_ui_prop, row[ixh], true);
obj["data"]["dataset"] = clone(_tmp["data"]);
}
return ;
}
this.getSortFromFilter = function(obj) {
var ix=0;
if(obj["filter"] && obj["filter"]["filter_list"].length) {
for(ix=0; ix<obj["filter"]["filter_list"].length; ix++) {
if(obj["filter"]["filter_list"][ix]["sort_by"] == null) continue;
if(obj["filter"]["filter_list"][ix]["sort_by"].length > 0) {
return obj["filter"]["filter_list"][ix];
}
}
}
return null;
}
this.alterCliList = function(target, obj, data_struct, xml, injs, index) {
var airgroup=[];
airgroup['Reason']=[
"User Allowed",
"User Allowed",
"User role is disallowed for this service",
"User role is not present in shared-role list of this server",
"User name is not present in shared-user list of this server",
"Users AP information is not available",
"User's AP Group is not present in server's shared AP-Group list",
"User is not in server's shared AP FQLN neighborhood",
"User is not in server's shared AP RF neighborhood",
"Server registration is required but server is not registered in CPPM/Controller",
"User group is not present in shared-group list of this server",
"Servers AP information is not available",
"User and Server are not in the same AP group",
"User is not in the Server's AP FQLN neighborhood",
"User is not in the Server's AP RF neighborhood"
];
var ixr=0, ixh=0,_c_val=null, is_pop_parent=false;
if(injs.name.match(/usage_air_group/)) {
injs.datasrc.columns = {"column":["Service", "Devices"]};
}
var resp, xml_response_status = "SUCCESS";
if(xml["re"][index]) {
resp= xml["re"][index]["t"]
}else if(xml["re"]["ERROR"]){
resp = xml["re"]["ERROR"];
xml_response_status = "FAILURE";
}else{
resp = xml["re"]["t"];
}
switch(target) {
case "single_row_table_pagination":
if(obj["data"]["columns"] == null) {
obj["data"]["columns"] = [];
}
if(obj["data"]["rows"] == null) {
obj["data"]["rows"] = [];
}
if(resp == null) {
resp = {"th":[], "r":[]};
var cli = injs["datasrc"]["cli"];
if(cli.match(/show alarms/i)) {
resp["th"]["h"] = ["Class", "Time", "Description"];
}
}
var _header = resp["th"]["h"];
var colreason = null;
var help_index = 0;
for(ixh=0; ixh<_header.length; ixh++) {
if (_header[ixh].match(/Why Not Accessible/))
colreason = ixh;
if (_header[ixh].match(/Why Not Accessible/) && injs["name"].match(/comp_near_access_devices|comp_far_access_devices/)){
continue;
}
var _wobj = clone(data_struct);
if(is_pop_parent == false) {
obj["name"] = injs["name"];
obj["type"] = injs["type"];
obj["result"] = "SUCCESS";
is_pop_parent = true;
}
_wobj["field_name"]  = "";
_wobj["device_type"] = "";
_wobj["label"]      = _header[ixh];
_wobj["colid"]      = ixh;
_wobj["data_type"]  = "case_insensitive_string";
_wobj["display"]    = "default";
_wobj["min_width"]  = _header[ixh].length + 5;
_wobj["max_width"]  = _header[ixh].length + 5;
_wobj["sortable"]   = false;
_wobj["formatting"] = "";
_wobj["color"]      = "default";
_wobj["member_of_group"] = "";
_wobj["help_prop"] = this.ahs.getHelp(injs.name, "", help_index++);
obj["data"]["columns"][_header[ixh]] = _wobj;
}
var _rows = (resp["r"])?resp["r"]:[];
var value = "";
if(_rows.length == null && _rows["c"] != null) {
_rows = [_rows];
}
for(ixr=0; ixr<_rows.length; ixr++) {
_wobj = [];
for(ixh=0; ixh<_header.length; ixh++) {
if (colreason == ixh && injs["name"].match(/comp_near_access_devices|comp_far_access_devices/))
continue;
var _cur_width = obj["data"]["columns"][_header[ixh]]["min_width"];
var _new_width = _rows[ixr]["c"][ixh].length + 5;
if (colreason == ixh)
_new_width = 67;
var width = (_new_width > _cur_width ? _new_width : _cur_width);
obj["data"]["columns"][_header[ixh]]["min_width"] = width;
obj["data"]["columns"][_header[ixh]]["max_width"] = width;
value = (colreason == ixh)?(airgroup['Reason'][_rows[ixr]["c"][ixh]]):_rows[ixr]["c"][ixh];
var _row_obj = {
"value":value,
"color":"default",
"display":"default",
"data_type":"case_insensitive_string",
"formatting":"",
"name_field_value":"",
"key_field_value":""
};
_wobj.push(_row_obj);
}
obj["data"]["rows"].push(_wobj);
}
if(!obj["table_prop"]) {
obj["table_prop"] = {
"pagination":{
"start_row_index":0,
"num_rows":_rows.length
},
"total_rows":_rows.length,
"filtered_rows":0,
"history_table":false
}
}
break;
case "link_table":
case "single_row_link_table_pagination":
if(is_pop_parent == false) {
obj["name"] = injs["name"];
obj["type"] = injs["type"];
obj["result"] = "SUCCESS";
is_pop_parent = true;
}
if(xml_response_status == "FAILURE"){
obj["result_type"] = "errorMessage";
obj["data"]["text"] = "N/A";
return obj;
}
if(obj["data"]["columns"] == null) {
obj["data"]["columns"] = [];
}
if(obj["data"]["rows"] == null) {
obj["data"]["rows"] = [];
}
var _header = resp["th"]["h"];
var colid = -1;
for(ixh=0; ixh<_header.length; ixh++) {
if(injs.name.match(/usage_air_group/) && injs.datasrc.columns.column.indexOf(_header[ixh]) == -1) {
continue;
}
colid++;
var _wobj = clone(data_struct);
_wobj["field_name"]  = "";
_wobj["device_type"] = "";
_wobj["label"]      = _header[ixh];
_wobj["colid"]      = colid;
_wobj["data_type"]  = "case_insensitive_string";
_wobj["display"]    = "default";
_wobj["min_width"]  = _header[ixh].length;
_wobj["width"]  = _header[ixh].length;
_wobj["max_width"]  = _header[ixh].length;
_wobj["sortable"]   = false;
_wobj["formatting"] = "";
_wobj["color"]      = "default";
_wobj["member_of_group"] = "";
_wobj["help_prop"]  = {"title":"", "content":""};
obj["data"]["columns"][_header[ixh]] = _wobj;
}
if(injs.name.match(/usage_air_group/)) {
obj["data"]["columns"]["Devices"] = clone(_wobj);
obj["data"]["columns"]["Devices"]["label"] = "Devices";
obj["data"]["columns"]["Devices"]["data_type"]  = "unsigned_number";
obj["data"]["columns"]["Devices"]["formatting"]  = "kmg";
obj["data"]["columns"]["Devices"]["colid"]  = ++colid;
}
var _rows = (resp["r"])?resp["r"]:[];
if(_rows.length == null && _rows["c"] != null) {
_rows = [_rows];
}
var _count_obj = {};
var app_name = [];
var app_count = [];
if(injs.name.match(/usage_air_group/)) {
var _idx = _header.indexOf(injs.datasrc.columns.column[0]);
for(ixr=0; ixr<_rows.length; ixr++) {
var compdata = _rows[ixr]["c"][_idx] || _rows[ixr]["c"][0];
if(_count_obj.hasOwnProperty(compdata)) {
_count_obj[compdata]++;
_rows.splice(ixr,1);
ixr--;
} else {
_count_obj[compdata] = 1;
}
}
}
for(ixr=0; ixr<_rows.length; ixr++) {
_wobj = [];
for(ixh=0; ixh<_header.length; ixh++) {
if(injs.name.match(/usage_air_group/) && injs.datasrc.columns.column.indexOf(_header[ixh]) == -1) {
continue;
}
var _cur_width = obj["data"]["columns"][_header[ixh]]["min_width"];
var _new_width = _rows[ixr]["c"][ixh].length + 5;
var width = (_new_width > _cur_width ? _new_width : _cur_width);
obj["data"]["columns"][_header[ixh]]["min_width"] = width;
obj["data"]["columns"][_header[ixh]]["max_width"] = width;
var _row_obj = {
"value":_rows[ixr]["c"][ixh] || _rows[ixr]["c"][0],
"color":"default",
"display":"default",
"data_type":"case_insensitive_string",
"formatting":"",
"name_field_value":"",
"key_field_value":""
};
_wobj.push(_row_obj);
}
if(injs.name.match(/usage_air_group/)) {
_wobj.push(clone(_row_obj));
_wobj[_wobj.length -1]["value"] = _count_obj[_row_obj["value"]];
_wobj[_wobj.length -1]["data_type"] = "unsigned_number";
_wobj[_wobj.length -1]["formatting"] = "kmg";
}
obj["data"]["rows"].push(_wobj);
}
for(var i=0; i< obj["data"]["rows"].length; i++) {
for(var j=i+1; j<obj["data"]["rows"].length; j++) {
if(obj["data"]["rows"][i][1]["value"] < obj["data"]["rows"][j][1]["value"]) {
var tmp = clone(obj["data"]["rows"][i]);
obj["data"]["rows"][i] = clone(obj["data"]["rows"][j]);
obj["data"]["rows"][j] = clone(tmp);
}
}
}
if(!obj["table_prop"]) {
obj["table_prop"] = {
"pagination":{
"start_row_index":0,
"num_rows":_rows.length
},
"total_rows":_rows.length,
"filtered_rows":0,
"history_table":false
}
}
break;
}
return obj;
}
this.alterFuncPtr = function(injs, outjs) {
var _rslt = [];
outjs["name"] = injs["datasrc"]["query_name"];
outjs["type"] = injs["type"];
outjs["data"]  = [];
outjs["result"] = "SUCCESS";
outjs["filter"] = injs["filter"];
_rslt = eval("AQS."+injs["datasrc"]["func_name"])(injs);
outjs["data"] = clone(_rslt);
purge(_rslt);
return outjs;
}
this.alterList = function(target, outjs, data_struct, jsonResponse, injs) {
var ixr=0, ixh=0, resp=jsonResponse["list_response"], _c_val=null, is_pop_parent=false;
switch(target) {
case 'dynamic_filter' :
outjs['name'] = jsonResponse['qname'];
outjs['type'] = injs['type']
outjs['result'] = jsonResponse['result'];
for(var i=0; i<resp["row"].length; i++) {
var slotRoleProperties = this.getUiProperty(resp["header"][0], injs["datasrc"]["device_type"]);
outjs['data'].push({
'member_id': resp['row'][i][1],
'member_role':this.getDataValue(slotRoleProperties,resp['row'][i][0]) + '-' + resp['row'][i][1]
});
}
break;
case "gauge":
var header = resp["header"];
outjs["data"] = [];
var totalValue = 0;
outjs['name'] = jsonResponse['qname'];
outjs['result'] = jsonResponse['result'];
outjs['type'] = target;
outjs["data_type"] = "";
outjs["formatting"] = "";
var chart_prop;
var resp_data_set = {
"title": injs["datasrc"]["display_name"],
"value": value,
"units":"",
"formatting":"",
};
if(outjs["data"]["dataset"] == null) {
outjs["data"] = {"dataset":[], "datasrc":clone(injs["datasrc"])};
}
var _wobj = clone(resp_data_set);
var value;
var percentage = 100;
var _ui_prop = {};
_ui_prop = this.getUiProperty(header[0], injs["datasrc"]["device_type"]);
switch(injs["datasrc"]["gaugefor"]) {
case "cpu":
var cpuload_idle    = parseInt(resp["row"][0][0]) / 100;
value               = parseFloat((percentage - cpuload_idle).toFixed(2));
break;
case "memory":
var total_memory =  parseInt(resp["row"][0][0]);
var available_memory =  parseInt(resp["row"][0][1]);
value = parseFloat((percentage - ((available_memory / total_memory) * 100)).toFixed(2));
chart_prop = {
"y_axis": {
plotBands: [{
from: 0,
to: 93,
color: 'green'
}, {
from: 94,
to: 97,
color: 'orange'
}, {
from: 98,
to: 100,
color: 'red'
}]
}
};
break;
case "temperature":
var gauge_section   = parseInt(resp["row"][0][0]),
low             = parseInt(resp["row"][0][1]),
medium          = parseInt(resp["row"][0][2]),
high            = parseInt(resp["row"][0][3]);
low     = Math.floor((low * 100) / high);
medium  = Math.floor((medium * 100) / high);
var gaugeTemp = parseInt(healthPage.arr_temp_val[0][gauge_section]);
value = Math.floor((gaugeTemp * 100) / high);
high    = 100;
chart_prop = {
"y_axis": {
plotBands: [{
from: 0,
to: low,
color: 'green'
}, {
from: (low+1),
to: medium,
color: 'orange'
}, {
from: (medium+1),
to: high,
color: 'red'
}]
}
};
break;
case "fan":
value = resp["row"][0][0];
break;
}
_wobj.value = value;
if(!isNaN(value)) {
outjs["data"]["dataset"].push(_wobj);
}
outjs["chart_prop"] = this.getChartProperty(target,chart_prop);
this.setLeftClickProperty(_ui_prop, injs, outjs);
if(!outjs["left_click"]) {
outjs["left_click"] = {ability:false};
}
break;
case "name_value_pair":
case "detailed_property_sheet":
case "bucketed_summary":
case "tab_count":
outjs["data"] = [];
var _last_hdr_idx = resp["header"].length, _tmp_hdr_vals = [];
var _hdrs_obj = this.rebuildColumnHeaders(resp, injs, _last_hdr_idx);
if(injs["datasrc"]["distribution_style"] != null &&
eval(injs["datasrc"]["distribution_style"]) == true) {
if(resp["row"].length == 0) {
this.setListNameValuePairValueDistStyle(null, _hdrs_obj,
_last_hdr_idx, data_struct, injs, jsonResponse,
is_pop_parent, outjs, target, _key_field_idx);
}
for(ixr=0; ixr<resp["row"].length; ixr++) {
_wobj = clone(data_struct);
this.setListNameValuePairValueDistStyle(resp["row"][ixr],
_hdrs_obj, _last_hdr_idx,
data_struct, injs, jsonResponse, is_pop_parent,
outjs, target, _key_field_idx);
}
if((_c_val = this.getChartProperty(target)) != null) {
outjs["chart_prop"] = _c_val;
}
} else {
if(resp["row"].length == 0) {
this.setNameValuePairValue(null, _hdrs_obj, _last_hdr_idx,
data_struct, injs, jsonResponse, is_pop_parent,
outjs, target, _key_field_idx);
}
for(ixr=0; ixr<resp["row"].length; ixr++) {
_wobj = clone(data_struct);
this.setNameValuePairValue(resp["row"][ixr],
_hdrs_obj, _last_hdr_idx,
data_struct, injs, jsonResponse, is_pop_parent,
outjs, target, _key_field_idx);
}
if((_c_val = this.getChartProperty(target)) != null) {
outjs["chart_prop"] = _c_val;
}
}
if(typeof(injs['datasrc']['replace_value']) != "undefined" && injs['datasrc']['replace_value'] != "") {
outjs.data[0]["value"] = outjs.data[1]["value"];
}
if(typeof(injs['datasrc']['is_hidden_from_user_response']) != "undefined" && injs['datasrc']['is_hidden_from_user_response'] != "") {
var is_hidden_from_user_response = injs['datasrc']['is_hidden_from_user_response'].split(",");
for(var i=0; i< outjs.data.length; i++) {
if( is_hidden_from_user_response.indexOf(outjs.data[i]["field_name"]) > -1 ) {
outjs.data.splice(i,1);
i--;
}
}
}
break;
case "table_value_pair":
outjs["data"] = [];
var _last_hdr_idx = injs["datasrc"]["columns"]["column"].length, _tmp_hdr_vals = [];
var _num_cols = 2, _row_idx = 0, _col_idx = 0, _num_rows = _last_hdr_idx / _num_cols;
var _row_data = [], _hdr_na = 3;
_row_data["data"] = [];
injs["datasrc"]["columns"]["column"].splice(_hdr_na, 1, clone(injs["datasrc"]["columns"]["column"][2]));
resp["header"].splice(_hdr_na, 0, clone(resp["header"][2]));
if (resp["row"] && resp["row"].length > 0) {
resp["row"][0].splice(_hdr_na, 0, "N/A");
}
for (ixh = 0; ixh < _last_hdr_idx; ixh++) {
var _wobj = clone(data_struct);
var _ui_prop = this.getUiProperty(resp["header"][ixh], injs["datasrc"]["device_type"]);
_tmp_hdr_vals.push(_ui_prop);
if(is_pop_parent == false) {
outjs["name"] = jsonResponse["qname"]
outjs["type"] = injs["type"];
outjs["result"] = jsonResponse["result"];
outjs["data_type"] = "";
is_pop_parent = true;
}
_wobj["field_name"]  = resp["header"][ixh];
_wobj["device_type"] = injs["datasrc"]["device_type"];
_wobj["data_type"] = this.getUiDataType(_ui_prop["data_type"], resp["header"][ixh],
{"field_list":_ui_prop["field_list"]});
_wobj["display"] = _wobj["data_type"].match(/array/) ? "fixed_distribution" : "default";
_wobj["formatting"] = this.setUiProperty(_ui_prop, "formatting");
_wobj["color"] = this.setUiProperty(_ui_prop, "color");
if (resp["row"] && resp["row"].length > 0) {
_wobj["value"] = this.getDataValue(_tmp_hdr_vals[ixh], resp["row"][ixr][ixh]);
} else {
_wobj["value"] = this.getDefaultUiValueFormat(_ui_prop);
}
_wobj["help_prop"] = this.ahs.getHelp(resp["header"][ixh], injs["datasrc"]["device_type"]);
this.setUiPercentValues(_wobj, _ui_prop);
if (ixh != _hdr_na) {
if(_wobj["value"] != this.getDefaultUiValueFormat(_ui_prop)) {
if (_wobj["data_type"].match(/_array/)) {
this.setLeftClickProperty(_ui_prop,
injs, _wobj, true);
}
this.setLeftClickAddedProperty(_ui_prop, _wobj);
if(ixh == 2) {
_wobj["breakdown_field"] = "tx_data_dropped";
}
}
}
_row_data["data"].push(_wobj);
if (_col_idx == _num_cols - 1) {
if(injs["datasrc"]["disp_string"] != null &&
injs["datasrc"]["disp_string"]["tbl_row"] != null) {
_row_data["label"] = injs["datasrc"]["disp_string"]["tbl_row"][_row_idx];
} else {
_row_data["label"] = this.getUiDispString(_ui_prop["disp_prop"]).replace(/(Tx|TX|Rx|RX) /,
"") + ":";
}
if (_row_idx == 2 || _row_idx == 3) {
_row_data["type"] = "fixed_distribution";
for (var cidx = 0; cidx < 2; cidx++) {
for (var idx = 0; idx < _row_data["data"][cidx]["value"]["data"].length; idx++) {
_row_data["data"][cidx]["value"]["data"][idx]["left_click"] =
clone(_row_data["data"][cidx]["left_click"]);
_row_data["data"][cidx]["value"]["data"][idx]["right_click"] =
clone(_row_data["data"][cidx]["right_click"]);
}
_row_data["data"][cidx]["value"]["data"] = _row_data["data"][cidx]["value"]["data"];
}
var _array_details = _ui_prop["field_list"]["array_details"], _legends = {}, idx = 0;
_legends["label"] = "Legend";
_legends["type"] = "legend";
_legends["unit_of_measurement"] = "Mbps";
_legends["value"] = [];
for (ixd in _array_details) {
var _lgnd = {};
_lgnd["color"] = _row_data["data"][0]["value"]["data"][idx++]["color"];
_lgnd["value"] = _array_details[ixd]["display_string"].replace(/ to /, "-")
.replace(/ Mbps/, "");
_legends["value"].push(_lgnd);
}
_row_data["legend"] = _legends;
}
outjs["data"].push(clone(_row_data));
_row_idx++;
_row_data = [];
_row_data["data"] = [];
}
_col_idx = (_col_idx + 1) % _num_cols;
}
break;
case "table":
case "headless_table":
case "single_row_table":
case "single_row_table_pagination":
case "single_row_link_table_pagination":
case "link_array":
case "latest_message":
case "l3_redundancy":
case "link_table":
if(outjs["data"]["columns"] == null) {
outjs["data"]["columns"] = [];
}
if(outjs["data"]["rows"] == null) {
outjs["data"]["rows"] = [];
}
var _last_hdr_idx = resp["header"].length, _cnt = 0, _tmp_hdr_vals = [], _disp_field_name = null;
var _group_by_data = this.getGroupByDataByField(injs["datasrc"]["group_by"], injs["datasrc"]["device_type"],
(injs["filter"]["filter_list"] || null),injs);
var _hdrs_obj = this.rebuildColumnHeaders(resp, injs, _last_hdr_idx);
var _nidx = 0, _agg_value = null, _name_fields_obj = [];
var arr_help_text = [];
if (injs["datasrc"]["override_help_text"] && injs["datasrc"]["override_help_text"]["fields"]) {
if (injs["datasrc"]["override_help_text"]["fields"] instanceof Array) {
arr_help_text = injs["datasrc"]["override_help_text"]["fields"];
} else {
arr_help_text.push(injs["datasrc"]["override_help_text"]["fields"]);
}
}
var noLinkIdx = -1;
for(ixh=0; ixh<_hdrs_obj["hdr_total"]; ixh++) {
_agg_value = null;
var _wobj = clone(data_struct);
var _ui_prop = this.getUiProperty(_hdrs_obj["disp_fields"][ixh]["field"],
injs["datasrc"]["device_type"]);
_tmp_hdr_vals.push(_ui_prop);
if(injs["datasrc"]["custom_leftclick"] && injs["datasrc"]["custom_leftclick"]["no_left_click_condition"]) {
if(_hdrs_obj["disp_fields"][ixh]["field"] == injs["datasrc"]["custom_leftclick"]["no_left_click_condition"]["field_name"]) {
noLinkIdx = ixh;
}
}
if (is_pop_parent == false) {
outjs["name"] = jsonResponse["qname"]
outjs["type"] = injs["type"];
outjs["result"] = jsonResponse["result"];
is_pop_parent = true;
if(!outjs["field_categories"]) {
outjs["field_categories"] = [];
var field_categories = _ui_prop["dev_list"]["field_category_list"];
for (var fc in field_categories) {
if(field_categories[fc]["is_list_tab_fields"])
continue;
var fc_name = field_categories[fc]["name"];
var fc_entry = {};
fc_entry["field"] = field_categories[fc]["fields"].join(" ");
fc_entry["is_default"] = field_categories[fc]["is_default"];
fc_entry["display_string"] = _ui_prop["cat_list"][fc_name]["display_name"];
outjs["field_categories"][fc_name] = fc_entry;
}
}
}
if(this.isNameColumn(_ui_prop, _hdrs_obj["disp_fields"][ixh]["field"]) == true) {
_name_fields_obj.push({
"field_name":_hdrs_obj["disp_fields"][ixh]["field"],
"colid":ixh
});
}
if(this.isGroupByQuery(injs) == true) {
if((_disp_field_name = this.getDisplayField(injs["datasrc"]["group_by"],
injs["datasrc"]["device_type"],
_group_by_data)) != null) {
if(_hdrs_obj["disp_fields"][ixh]["field"] == _disp_field_name) {
_name_fields_obj.push({
"field_name": _hdrs_obj["disp_fields"][ixh]["field"]
, "colid"   : ixh
});
}
} else {
if(_hdrs_obj["disp_fields"][ixh]["field"] == injs["datasrc"]["group_by"]) {
_name_fields_obj.push({
"field_name": _hdrs_obj["disp_fields"][ixh]["field"]
, "colid"   : ixh
});
}
}
if(_hdrs_obj["relationship"][_hdrs_obj["disp_fields"][ixh]["field"]]) {
_agg_value = "mapped";
} else {
_agg_value = this.getFieldGroupAggValue(injs, _group_by_data,
_hdrs_obj["disp_fields"][ixh]["field"]);
}
}
_wobj["field_name"]  = _hdrs_obj["disp_fields"][ixh]["field"];
_wobj["device_type"] = injs["datasrc"]["device_type"];
if(injs["datasrc"]["columns_title"]) {
_wobj["label"]       = injs["datasrc"]["columns_title"]["column"][ixh];
} else {
_wobj["label"]       = this.getUiDispString(_ui_prop["disp_prop"], injs);
}
var unit = this.getUiUnit(_ui_prop);
if(unit != null)
_wobj['label'] = _wobj['label'] + ' (' + unit + ')';
_wobj["colid"]       = ixh;
if((_agg_value != null) && (_agg_value == 'count_distinct')) {
_wobj['data_type'] = 'unsigned_number';
} else {
_wobj["data_type"]   = this.getUiDataType(_ui_prop["data_type"],
resp['header'][ixh],
{"field_list":_ui_prop["field_list"]},
_agg_value);
}
if (injs["datasrc"]["override_data_type"]) {
if ( injs["datasrc"]["override_data_type"]["field_name"]===_hdrs_obj["disp_fields"][ixh]["field"] ) {
_wobj["data_type"] = injs["datasrc"]["override_data_type"]["data_type"];
}
}
_wobj["display"] = (_wobj["data_type"].match("array") ? _wobj["data_type"] : "default");
if (injs["datasrc"]["column_sort_ability"] && injs["datasrc"]["column_sort_ability"] == "false") {
_wobj["sortable"] = false;
} else {
_wobj["sortable"]   = _ui_prop["data_type"]["is_sortable"];
}
_wobj["formatting"] = this.setUiProperty(_ui_prop, "formatting");
_wobj["color"]      = this.setUiProperty(_ui_prop, "color");
_wobj["member_of_group"] = this.getDeviceTypeGroupString(resp['header'][ixh],
injs["datasrc"]["device_type"]);
if (arr_help_text.length!==0 && arr_help_text.indexOf(_hdrs_obj["disp_fields"][ixh]["field"])!=-1) {
_wobj["help_prop"]  = this.ahs.getHelp(jsonResponse['qname'], injs["datasrc"]["device_type"], ixh);
} else {
_wobj["help_prop"]  = this.ahs.getHelp(_hdrs_obj["disp_fields"][ixh]["field"], injs["datasrc"]["device_type"]);
}
if(target == 'headless_table') {
if((_wobj['isGroupByNameField'] != null) && (_wobj['isGroupByNameField'] == true)) {
_wobj["min_width"]  = _wobj["max_width"] = _wobj["width"] = "65%";
} else {
_wobj["min_width"]  = _wobj["max_width"] = _wobj["width"] = "35%";
}
} else {
_wobj["min_width"]  = _wobj["max_width"] = this.getUiStringLen(_ui_prop["disp_prop"],null,_wobj['agg_type']);
if(this.colwidth[injs['name']] != undefined) {
_wobj["width"] = _wobj["min_width"]  = _wobj["max_width"] = this.colwidth[injs['name']][ixh];
}
if(injs["datasrc"]["setFixedWidth"]) {
_wobj["setFixedWidth"] = true;
}
if(injs["datasrc"]["column_width"]) {
if(injs["datasrc"]["column_width"]["column"][ixh]) {
_wobj["width"] = _wobj["min_width"]  = _wobj["max_width"] = injs["datasrc"]["column_width"]["column"][ixh];
}
}
}
if(_wobj['formatting'] == 'percent_bar_kmg') {
_wobj['total_value'] = resp['total_rows_aggregate'][_hdrs_obj["disp_fields"][ixh]["idx"]];
_wobj['formatting'] = 'kmg';
_wobj['display'] = '';
if(!injs["datasrc"]["noPercentageBar"] || injs["datasrc"]["noPercentageBar"].indexOf(_wobj["field_name"]) == -1) {
_wobj['display'] = 'percentbar';
}
}
var colGroup = this.getColumnGroup(resp['header'][ixh], injs["datasrc"]["device_type"]);
if((colGroup != null) && (_wobj["member_of_group"] == ""))
_wobj['member_of_group'] = colGroup;
this.setUiPercentValues(_wobj, _ui_prop, true);
if(injs["datasrc"]["re_sortable"] != null) {
_wobj["sortable"] = eval(injs["datasrc"]["re_sortable"]);
}
if(_wobj["display"].match(/array/)) {
_wobj["display"] = "fixed_distribution";
}
if(injs["datasrc"]["show_image_only"] != null) {
var arrShowImageCol = [];
if (typeof(injs["datasrc"]["show_image_only"]["column"]) == "string") {
arrShowImageCol.push(injs["datasrc"]["show_image_only"]["column"]);
} else {
arrShowImageCol = injs["datasrc"]["show_image_only"]["column"];
}
if (arrShowImageCol.indexOf(resp['header'][ixh])!=-1) {
_wobj["show_image_only"] = true;
}
}
this.setLeftClickProperty(_ui_prop, injs, _wobj, true,
{"hdr_obj":_hdrs_obj, "group_agg":_group_by_data});
this.setLeftClickAddedProperty(_ui_prop, _wobj, target,injs,_ui_prop);
if (injs["datasrc"]["custom_leftclick"]) {
var field = [];
if (injs["datasrc"]["custom_leftclick"]["field"]) {
field = injs["datasrc"]["custom_leftclick"]["field"];
} else {
field.push( injs["datasrc"]["custom_leftclick"] );
}
for (var fld=0; fld<field.length; fld++) {
var custom_click_field = field[fld];
if (custom_click_field["filter_field"] == _hdrs_obj["disp_fields"][ixh]["field"]) {
if(custom_click_field["replaceKeyRowName"]) {
_wobj['left_click']['replaceKeyRowName'] = custom_click_field["replaceKeyRowName"];
}
}
}
}
outjs["data"]["columns"][_hdrs_obj["disp_fields"][ixh]["field"]] = _wobj;
}
var _nfi = 0, nameField = [];
for(_nfi=0; _nfi<_name_fields_obj.length; _nfi++) {
nameField.push(_name_fields_obj[_nfi]["field_name"]);
}
outjs["data"]["name_field"] = nameField;
var key_field_name  = _hdrs_obj["key_fields"][0];
var _disp_key_field = null;
if (key_field_name!==null) {
_disp_key_field = this.getDisplayField(key_field_name, injs["datasrc"]["device_type"], "none");
}
var _key_field_idx = -1;
if (_disp_key_field != null) {
_key_field_idx = _hdrs_obj["relationship"][_disp_key_field]["key_idx"];
} else if (key_field_name!=null) {
_key_field_idx = _hdrs_obj["relationship"][key_field_name]["key_idx"];
}
outjs["data"]["key_field"] = key_field_name + ":" + injs['datasrc']['device_type'];
var custom_color_field = false;
if(injs["datasrc"]["custom_field_color"]) {
custom_color_field = true;
}
for(ixr=0; ixr<resp["row"].length; ixr++) {
_wobj = [];
var nameFieldVal = [], key_field_val = resp["row"][ixr][_key_field_idx];
for(_nfi=0; _nfi<_name_fields_obj.length; _nfi++) {
nameFieldVal.push(this.getDataValue(_tmp_hdr_vals[_name_fields_obj[_nfi]["colid"]], resp["row"][ixr][_name_fields_obj[_nfi]["colid"]]));
}
for(ixh=0; ixh<_hdrs_obj["hdr_total"]; ixh++) {
var _new_ixh = ixh, _disp_field = _hdrs_obj["disp_fields"][ixh]["field"];
var _q_idx = 0, _qual_field = null, _qualitative = null;
if(_hdrs_obj["relationship"][_disp_field]) {
if(_hdrs_obj["relationship"][_disp_field]["disp_field_idx"] != -1) {
_new_ixh = _hdrs_obj["relationship"][_disp_field]["disp_field_idx"];
}
} else if(_hdrs_obj["disp_fields"][ixh]["idx"] != null) {
_new_ixh    = _hdrs_obj["disp_fields"][ixh]["idx"];
_q_idx      = _new_ixh;
if((_qual_field = _hdrs_obj["qualitative"][_disp_field]) != null) {
_qualitative = {
"idx":     _qual_field["idx"],
"val":     resp["row"][ixr][_qual_field["idx"]],
"ui_prop": this.getUiProperty(_qual_field["field"], injs["datasrc"]["device_type"])
};
}
}
var val = this.getDataValue(_tmp_hdr_vals[ixh], resp["row"][ixr][_new_ixh]);
var _hval = _hdrs_obj["disp_fields"][ixh]["field"];
var image_path = this.setUiProperty(_tmp_hdr_vals[ixh], "image", {"enable":true, "value":val});
if(injs["datasrc"]["show_icon"] && _hdrs_obj["disp_fields"][ixh]["field"]==injs["datasrc"]["show_icon"]["column"]["name"]) {
image_path = injs["datasrc"]["show_icon"]["column"]["icon"];
}
var _row_obj = {
"value":(val === image_path ? " " : val),
"color": (image_path != null && image_path.indexOf("images") >=0 ) ? "default" : (_qualitative  ? this.setUiProperty(_qualitative["ui_prop"], "color", {"enable":true, "value":_qualitative["val"]})
: this.setUiProperty(_tmp_hdr_vals[ixh], "color", {"enable":true, "value":val})),
"img":(image_path != null || image_path != "" ? image_path : null),
"display":"default",
"data_type":outjs["data"]["columns"][_hval]["data_type"],
"formatting":outjs["data"]["columns"][_hval]["formatting"],
'name_field_value':nameFieldVal,
'key_field_value':key_field_val
};
if(custom_color_field && injs["datasrc"]["custom_field_color"][_disp_field]) {
var color_field = injs["datasrc"]["custom_field_color"][_disp_field];
var cond = eval(resp["row"][ixr][color_field["color_by_field_pos"] - 1]+" "+color_field["operator"]+" "+color_field["color_by_value"]);
if(cond) _row_obj.color = "red";
}
this.setUiPercentValues(_row_obj, _tmp_hdr_vals[ixh]);
if(_row_obj["data_type"].match(/array/)) {
_row_obj["display"] = "fixed_distribution";
} else if(_tmp_hdr_vals[ixh]["field_list"]["display_props"]["histogram_details"] != null && target != "link_table") {
_row_obj["display"] = "squished_histogram";
} else if(outjs['data']['columns'][_hval]['display'] == 'percentbar') {
_row_obj['total_value'] = resp['total_rows_aggregate'][_new_ixh];
_row_obj['value']       = { "value"       : _row_obj['value'],
"total_value" : _row_obj['total_value'] };
_row_obj['display']     = 'percentbar';
_row_obj['formatting']  = 'kmg';
}
if (key_field_val==="") {
_row_obj['left_click'] = {"ability": false};
}
if (injs["datasrc"]["custom_leftclick"]) {
var field = [];
if (injs["datasrc"]["custom_leftclick"]["field"]) {
field = injs["datasrc"]["custom_leftclick"]["field"];
} else {
field.push( injs["datasrc"]["custom_leftclick"] );
}
for (var fld=0; fld<field.length; fld++) {
var custom_click_field = field[fld];
if(custom_click_field['noLeftClickForData'])
continue;
if (custom_click_field["filter_field"] == _hdrs_obj["disp_fields"][ixh]["field"]) {
var clc = custom_click_field;
var link = true;
if (noLinkIdx >= 0) {
noVal = this.getDataValue(_tmp_hdr_vals[noLinkIdx], resp["row"][ixr][noLinkIdx]);
if (noVal.toLowerCase() != "wireless") {
link = false;
}
}
_row_obj['left_click'] = {
'ability': link,
'not_use_parent_filter': true,
'page_level': true,
'use_key_row': false,
'override_display_string': _row_obj['value']
};
if(goog.isDefAndNotNull(clc["basename"])) {
_row_obj['left_click']['event_id'] = clc["basename"];
_row_obj['left_click']['target_id'] = clc["basename"];
}
if(goog.isDefAndNotNull(clc["event_type"])) {
_row_obj['left_click']['event_type'] = clc["event_type"];
}
if(goog.isDefAndNotNull(clc["filter_dtype"])) {
_row_obj['left_click']['dtype'] = clc["filter_dtype"];
}
if (clc["sourceID"]) {
_row_obj['left_click']['event_type'] = clc["event_type"];
_row_obj['left_click']['target_id'] = clc["targetID"];
_row_obj['left_click']['source_id'] = clc["sourceID"];
_row_obj['left_click']['use_key_row'] = true;
delete(_row_obj['left_click']['not_use_parent_filter']);
}
if ( custom_click_field['override_key_field'] === 'true' ) {
var ovr_key_field_name = custom_click_field["filter_by_field"];
var ovr_key_field_idx = $.inArray(ovr_key_field_name, resp["header"]);
var ovr_rd_key_field_value = resp["row"][ixr][ovr_key_field_idx];
var ovr_rd_key_field = ovr_key_field_name + ":" + custom_click_field["filter_dtype"];
_row_obj['left_click']['related_device_key_field'] = ovr_rd_key_field;
_row_obj['left_click']['related_device_key_field_value'] = ovr_rd_key_field_value;
}
if (goog.isDefAndNotNull(clc["use_key_row"]) && clc["use_key_row"] === "true") {
_row_obj['left_click']["use_key_row"] = true;
}
if (clc["loadtab"])
_row_obj['left_click']["loadtab"] = [{"tabName": clc["loadtab"]["tabName"],"itemName": clc["loadtab"]["itemName"]}]
if (clc["override_key_field_value"] && clc["override_key_field_value"] == _hdrs_obj["disp_fields"][ixh]["field"]) {
_row_obj["key_field_value"] = _row_obj['value'];
}
if (clc["filter_by_field"]) {
_row_obj['filters'] = {
"filter_list": [
{
"name": clc["filter_by_field"],
'value': _row_obj['value'],
'disp_string': _row_obj['value']
}
],
"filter_prop": {"operator": "and"},
'disp_string': _row_obj['value']
};
} else {
_row_obj['filters'] = {"filter_list": [{"name": _name_fields_obj[0]["field_name"],'value': nameFieldVal[0]}],"filter_prop": {"operator": "and"}};
}
}
}
}
_wobj.push(_row_obj);
}
outjs["data"]["rows"].push(_wobj);
}
if(injs["filter"]) {
if(outjs["filter"] == null) {
this.initFilterObject(outjs);
var _fup = [], dvctype = "", ifix = 0;
outjs["filter"]["filter_prop"]["operator"] = injs["filter"]["filter_prop"]["operator"];
for(ifix=0; ifix<injs["filter"]["filter_list"].length; ifix++) {
if(injs["filter"]["filter_list"][ifix]["device_type"] == null) {
dvctype = injs["datasrc"]["device_type"];
} else {
dvctype = injs["filter"]["filter_list"][ifix]["dtype"];
}
_fup = this.getUiProperty(injs["filter"]["filter_list"][ifix]["name"], dvctype);
if(injs["filter"]["filter_list"][ifix]["value"] == null  ||
(_fup["data_type"] != null &&
((_fup["data_type"]["type"].match(/^unsigned_int_/)
|| _fup["data_type"]["type"].match(/^enum/)
|| _fup["data_type"]["type"].match(/^bitmask/))
&& injs["filter"]["filter_list"][ifix]["value"] < 0)) ||
(injs["filter"]["filter_list"][ifix]["value"] == "") &&
typeof injs["filter"]["filter_list"][ifix]["value"] != "number") {
continue;
}
outjs["filter"]["filter_list"].push(clone(injs["filter"]["filter_list"][ifix]));
}
ifix = "";
if((ifix = this.getSortFromFilter(injs)) != null) {
outjs["filter"]["filter_list"].push(ifix);
}
}
var fix = "", _f_ui_prop = null;
for(fix=0; fix<outjs["filter"]["filter_list"].length; fix++) {
if(outjs["filter"]["filter_list"][fix]["value"]) {
var _dev_type = (outjs["filter"]["filter_list"][fix]["dtype"] ?
outjs["filter"]["filter_list"][fix]["dtype"] :
injs["datasrc"]["device_type"]);
_f_ui_prop = this.getUiProperty(outjs["filter"]["filter_list"][fix]["name"], _dev_type);
outjs["filter"]["filter_list"][fix]["value"] =  outjs["filter"]["filter_list"][fix]["value"];
}
if(outjs["filter"]["filter_list"][fix]["sort_by"] == null ||
outjs["filter"]["filter_list"][fix]["sort_by"].length == 0) continue;
if(outjs["filter"]["filter_list"][fix]["sort_by"] == "default") {
var _f_ui_prop = this.getUiProperty(outjs["filter"]["filter_list"][fix]["name"],
injs["datasrc"]["device_type"]);
outjs["filter"]["filter_list"][fix]["sort_by"] = _f_ui_prop["data_type"]["default_sort_order"];
}
}
}
if(!outjs["table_prop"]) {
outjs["table_prop"] = {
"pagination":{
"start_row_index":(injs["pagination"] ? injs["pagination"]["start_row_index"] : 0),
"num_rows":resp["row"].length
},
"total_rows":resp["total_row_count"] ? parseInt(resp["total_row_count"]) : resp["row"].length,
"filtered_rows":(resp["filtered_row_count"] ? parseInt(resp["filtered_row_count"]) : resp["total_row_count"]),
"history_table":false
};
if(resp['total_row_count'] != null)
outjs['table_prop']['total_row_count_available'] = true;
if(resp["pagination"] != null) {
this.setPaginationProperty(resp["pagination"], outjs);
}
}
if(injs["datasrc"]["disp_title_string"] != null) {
outjs["component_title"] = injs["datasrc"]["disp_title_string"];
}
if(injs["datasrc"]["filter_as_title"] && injs["datasrc"]["filter_as_title"]["field"]) {
var _filter_title_field = injs["datasrc"]["filter_as_title"]["field"];
for(var _filter_i = 0; _filter_i < injs["filter"]["filter_list"].length; _filter_i++) {
if(_filter_title_field == injs["filter"]["filter_list"][_filter_i].name && injs["filter"]["filter_list"][_filter_i].operator) {
outjs["container_title"] = injs["filter"]["filter_list"][_filter_i].value;
}
}
}
if(injs["cont_title_override"] != null) {
var _fname = this.getUiDispString(
(this.getUiProperty(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]))["disp_prop"]
) || "";
outjs["container_title"] = injs["datasrc"]["disp_title_string"] || _fname + " by " +
this.getDeviceTypeDisplayString(injs["datasrc"]["device_type"]);
} else if(injs["datasrc"]["set_custom_title"] && injs["datasrc"]["set_custom_title"] == "true" ) {
outjs["container_title"] = ACS.firewallTableTitle(injs["datasrc"]["group_by"]);
}
if (outjs.data && outjs.data.columns) {
var arrColid = [];
for (var column_name in outjs.data.columns) {
if (outjs.data.columns[column_name]['data_type'] === "case_sensitive_string" ||
outjs.data.columns[column_name]['data_type'] === "case_insensitive_string") {
arrColid.push(outjs.data.columns[column_name]['colid']);
}
}
if(arrColid.length>0 && outjs.data.rows && outjs.data.rows.length>0) {
var rows = outjs.data.rows,
row_count = outjs.data.rows.length;
for (var row = 0; row < row_count; row++) {
for (var colid in arrColid) {
var tmpColid = arrColid[colid];
if (!rows[row][tmpColid]['value']) {
rows[row][tmpColid]['value'] = 'Unknown'
rows[row][tmpColid]["left_click"] = {"ability": false};
}
}
}
}
}
break;
case "scatter_plot":
outjs["data"] = [];
var range_divider = parseFloat(injs["datasrc"]["range_divider"]);
var yaxis_range_divider = parseFloat(injs["datasrc"]["yaxis_range_divider"]);
var _last_hdr_idx = resp["header"].length, _tmp_hdr_vals = [];
var _num_cols = 2, _ui_props = [], ymax = 0;
var color_code = new Array();
var display_range = new Array();
for (ixh = 0; ixh < _last_hdr_idx; ixh++) {
var _ui_prop = this.getUiProperty(resp["header"][ixh],
injs["datasrc"]["device_type"]);
_tmp_hdr_vals.push(_ui_prop);
if( injs["datasrc"]["yaxis_color_filed"] && injs["datasrc"]["yaxis_color_filed"] == resp["header"][ixh]) {
if(_ui_prop["disp_prop"] && _ui_prop["disp_prop"]["histogram_details"] && _ui_prop["disp_prop"]["histogram_details"]["range_list"]) {
var rl = _ui_prop["disp_prop"]["histogram_details"]["range_list"];
var cc_i = 0;
for(key in rl) {
var k1 = (rl[key]['start_range'])/range_divider+"-"+(rl[key]['end_range'])/range_divider;
color_code[cc_i] = JSON.parse("{\""+k1+"\":\""+rl[key]["color_code"]+"\"}");
display_range[cc_i] = JSON.parse("{\""+k1+"\":\""+rl[key]["display_string"]+"\"}");
ymax = (rl[key]['end_range'])/range_divider;
cc_i++;
}
}
}
}
var _tmp_holder = [];
outjs["name"] = jsonResponse["qname"]
outjs["type"] = injs["type"];
outjs["result"] = jsonResponse["result"];
outjs["data_type"] = "";
outjs["chart_prop"] = "";
outjs["data"] = [];
if (is_pop_parent == false) {
outjs["chart_prop"] = this.getChartProperty(target, {
"xtitle": "Client Health (%)",
"ytitle": injs["datasrc"]["ytitle"],
"tooltip": true,
"ymax" : ymax,
"ymin":"0",
"legends": [
"Client Health",
_tmp_hdr_vals[1]["disp_prop"]["display_string"]
],
'yaxis' : {range_divider : yaxis_range_divider}
});
is_pop_parent = true;
}
if(color_code.length) {
outjs["chart_prop"]["yaxis"]["bg_colors_range"] = {};
outjs["chart_prop"]["yaxis"]["label_range"] = {};
for(var i=0; i<color_code.length; i++) {
for(key in color_code[i]) {
outjs["chart_prop"]["yaxis"]["bg_colors_range"][key] = color_code[i][key];
outjs["chart_prop"]["yaxis"]["label_range"][key] = display_range[i][key];
}
}
}
var dupe_val = {};
var len = resp["row"].length;
var series_data = new Array();
var pointsY = new Array();
for (ixr = 0; ixr < len; ixr++) {
xVal = parseInt(resp["row"][ixr][0]);
yVal = resp["row"][ixr][1];
if(xVal == "" || yVal == "" || isNaN(xVal) || isNaN(yVal))
continue;
if(dupe_val[xVal+","+yVal])
continue;
else
dupe_val[xVal+","+yVal] = 1;
yVal = parseInt(yVal)/range_divider;
_wobj = {};
_wobj["name"] = resp["row"][ixr][0];
_wobj[outjs["chart_prop"]["legends"][0]] = xVal;
_wobj[outjs["chart_prop"]["legends"][1]] =  yVal;
series_obj = [xVal, yVal];
_tmp_holder.push(_wobj);
series_data.push(series_obj);
pointsY.push(yVal);
}
delete dupe_val;
outjs["data"] = {"series":[{color:"rgb(0, 100, 255)", data: series_data}], "pointsY":pointsY, "dataset":_tmp_holder, "datasrc":clone(injs["datasrc"])};
break;
case "2d_pie":
case "tree_chart":
case "2d_pie_separated":
case "2d_pie_drilldown":
case "circle_chart":
case "pageTabs":
outjs["data"] = [];
var totalValue;
var ixr=0, ixh=0, cobj = {"maxnumpie":9};
var _name_fields = [], _name_column_id = [], _tmp_hdr_vals = [];
var _group_by_filters = {}, _out_id=-1;
outjs["name"]   = jsonResponse["qname"];
outjs["result"] = jsonResponse["result"];
outjs["type"]   = target;
outjs["data_type"] = "";
outjs["formatting"] = "";
if(outjs["data"]["dataset"] == null) {
outjs["data"] = {"dataset":[], "datasrc":clone(injs["datasrc"])};
}
outjs.component_title = injs["datasrc"]["disp_title_string"] ?  injs["datasrc"]["disp_title_string"] : outjs.component_title;
outjs["help_prop"] = this.ahs.getHelp(resp["header"][0], injs["datasrc"]["device_type"]);
if(resp["header"].length > 0) {
_ui_prop = this.getUiProperty(resp["header"][0],
injs["datasrc"]["device_type"]);
if(this.isGroupByQuery(injs) == true) {
var groupByDisplayField = this.getDisplayField(injs['datasrc']['group_by'], injs['datasrc']['device_type'], 'mapped');
if(groupByDisplayField != null)
_name_fields = groupByDisplayField;
else
_name_fields = injs["datasrc"]["group_by"];
} else {
_name_fields = _ui_prop["dev_list"]["name_fields"].join(",");
}
}
var fobj = {"filter":[]};
if(injs["filter"] && this.isGroupByQuery(injs) == true) {
if(outjs["filter"] == null) {
this.initFilterObject(outjs);
var _fup = [], dvctype = "", ifix = 0;
outjs["filter"]["filter_prop"]["operator"] = injs["filter"]["filter_prop"]["operator"];
for(ifix=0; ifix<injs["filter"]["filter_list"].length; ifix++) {
if(injs["filter"]["filter_list"][ifix]["device_type"] == null) {
dvctype = injs["datasrc"]["device_type"];
} else {
dvctype = injs["filter"]["filter_list"][ifix]["dtype"];
}
_fup = this.getUiProperty(injs["filter"]["filter_list"][ifix]["name"], dvctype);
if(this.isGroupByQuery(injs) == false) {
if(injs["filter"]["filter_list"][ifix]["value"] == null  ||
(_fup["data_type"] != null &&
((_fup["data_type"]["type"].match(/^unsigned_int_/)
|| _fup["data_type"]["type"].match(/^enum/)
|| _fup["data_type"]["type"].match(/^bitmask/))
&& injs["filter"]["filter_list"][ifix]["value"] < 0)) ||
(injs["filter"]["filter_list"][ifix]["value"] == "") &&
typeof injs["filter"]["filter_list"][ifix]["value"] != "number") {
continue;
}
}
outjs["filter"]["filter_list"].push(clone(injs["filter"]["filter_list"][ifix]));
}
ifix = "";
if((ifix = this.getSortFromFilter(injs)) != null) {
outjs["filter"]["filter_list"].push(ifix);
}
}
if(outjs["filter"] != null) {
fobj["filter"] = clone(outjs["filter"]);
}
}
var keyFieldIdx = -1;
var keyFieldUiProp = {};
if(injs["datasrc"]["remove_dataset_filter"]) {
var allowed_filter = injs["datasrc"]["allowed_filter"].split(",");
var breadcrumb_array = new Array();
for(var rf = 0; rf < fobj.filter.filter_list.length; rf++) {
if(fobj.filter.filter_list[rf]["sort_by"] || allowed_filter.indexOf(fobj.filter.filter_list[rf]["name"]) == -1 || typeof(fobj.filter.filter_list[rf]["breadcrumbs_pos"]) == "undefined" || breadcrumb_array.indexOf(fobj.filter.filter_list[rf]["breadcrumbs_pos"]) > -1 ) {
fobj.filter.filter_list.splice(rf--,1);
} else {
breadcrumb_array.push(fobj.filter.filter_list[rf]["breadcrumbs_pos"]);
}
}
outjs["filter"] = clone(fobj["filter"]);
}
var show_percent = injs['datasrc']['show_percent'];
for(ixh=0; ixh<resp["header"].length; ixh++) {
var uiProp = this.getUiProperty(resp['header'][ixh],injs['datasrc']['device_type']);
if(this.setUiProperty(uiProp,'formatting') == 'percent_bar_kmg')
totalValue = resp['filtered_rows_aggregate'][ixh];
if(resp['header'][ixh] == injs['datasrc']['group_by'])
keyFieldIdx = ixh;
}
if(keyFieldIdx != -1)
keyFieldUiProp = this.getUiProperty(resp['header'][keyFieldIdx],injs['datasrc']['device_type']);
var _enum_color = injs["datasrc"]["color_by_enum_field"] ? this.getUiProperty(injs["datasrc"]["color_by_enum_field"], injs["datasrc"]["device_type"]) : null;
var _enum_cf_ix = injs["datasrc"]["color_by_enum_field"] ? resp["header"].indexOf(injs["datasrc"]["color_by_enum_field"]) : -1;
var _enum_color_value = -1;
var arr_percent_value = [];
for(ixr=0; ixr<resp["row"].length; ixr++) {
var _color_str = "", _legend_str = "", _fname = "", _value = "";
for(ixh=0; ixh<resp["header"].length; ixh++) {
if(injs["datasrc"]["color_by_enum_field"] == resp["header"][ixh])
_enum_color_value = resp["row"][ixr][_enum_cf_ix];
if(WebUtil.in_array(resp["header"][ixh], _name_fields)) {
_ui_prop = this.getUiProperty(resp["header"][ixh],
injs["datasrc"]["device_type"]);
if(_legend_str.length > 0) {
_legend_str += ", ";
}
_legend_str += this.getDataValue(_ui_prop,
resp["row"][ixr][ixh]);
if(keyFieldIdx != -1)
keyFieldVal = this.getDataValue(keyFieldUiProp,resp['row'][ixr][keyFieldIdx]);
_group_by_filters = {
"name":resp["header"][ixh],
"operator":"equals",
"value":resp["row"][ixr][ixh]
};
} else if(resp['header'][ixh] == injs['datasrc']['group_by']) {
continue;
} else {
_ui_prop = this.getUiProperty(resp["header"][ixh],
injs["datasrc"]["device_type"]);
_fname = this.getUiDispString(_ui_prop["disp_prop"]);
_value = resp["row"][ixr][ixh] == "" ? 0 : resp["row"][ixr][ixh];
outjs["formatting"] = this.setUiProperty(_ui_prop, "formatting");
if(outjs["formatting"] == 'percent_bar_kmg')
outjs['formatting'] = 'kmg';
if(this.isPercentType(_ui_prop)) {
_tmp = {"formatting":"", "value":_value};
this.setUiPercentValues(_tmp, _ui_prop);
outjs["formatting"] = _tmp["formatting"];
var _upper = parseInt(_tmp["value"][0]);
var _lower = parseInt(_tmp["value"][2]);
if(_lower == 0) {
_value = 0;
} else {
_value = _upper;
}
}
}
if (resp['header'][ixh] == show_percent) {
_value = (resp["row"][ixr][ixh] * 100) / resp['filtered_rows_aggregate'][ixh];
arr_percent_value[ixr] = _value;
}
}
_color_str = _enum_cf_ix > -1 ? _enum_color.field_list.enum_details[_enum_color_value].color_code : _color_str;
if(this.isGroupByQuery(injs) == true) {
var filter_field = new Array();
if(injs["datasrc"]["custom_leftclick"] && injs["datasrc"]["custom_leftclick"]["sort_by"] ) {
filter_field.push({
"name":injs["datasrc"]["custom_leftclick"]["sort_by"],
"sort_by":injs["datasrc"]["custom_leftclick"]["order_by"]
});
if(injs["datasrc"]["custom_leftclick"]["filter"]) {
filter_field.push({
"name":injs["datasrc"]["custom_leftclick"]["filter"]["filter_by"],
"operator":injs["datasrc"]["custom_leftclick"]["filter"]["operator"],
"value":injs["datasrc"]["custom_leftclick"]["filter"]["value"],
});
}
}
outjs["data"]["dataset"].push({
"label": _legend_str,
"value":_value,
"color":_color_str,
"x":_legend_str,
"key_field_value":keyFieldVal
});
if(filter_field.length) {
outjs["data"]["dataset"][outjs["data"]["dataset"].length -1].filter_field = filter_field;
}
} else {
outjs["data"]["dataset"].push({
"label": _legend_str,
"value":_value,
"color":_color_str,
"x":_legend_str
});
}
}
if (show_percent!=null) {
arr_percent_value = fnGetPercentValues(arr_percent_value);
for(i=0;i<arr_percent_value.length;i++) {
outjs["data"]["dataset"][i].value = arr_percent_value[i];
}
}
if(injs["datasrc"]["maxnumpie"] != null) {
cobj["maxnumpie"] = parseInt(injs["datasrc"]["maxnumpie"]);
}
if(injs["datasrc"]["sortingSeries"] != null) {
cobj["sortingSeries"] = injs["datasrc"]["sortingSeries"];
}
if(injs['datasrc']['display_total'] != null)
cobj['display_total'] = eval(injs['datasrc']['display_total']);
if(injs['datasrc']['show_labels'] != null)
cobj['show_labels'] = eval(injs['datasrc']['show_labels']);
if(totalValue != null)
cobj['total_value'] = totalValue;
if(this.isGroupByQuery(injs) == true)
cobj['key_field_name'] = injs['datasrc']['group_by'];
if(injs['datasrc']['legend_lines_num'] != null)
cobj['legend_lines_num'] = injs['datasrc']['legend_lines_num']
var field_list = injs["datasrc"]["field_name"].split(" ");
_ui_prop = this.getUiProperty(field_list[0],injs["datasrc"]["device_type"]);
_fname = this.getUiDispString(_ui_prop["disp_prop"]);
if((_c_val = this.getChartProperty(target, cobj, _ui_prop)) != null) {
if(injs["cont_title_override"] != null) {
outjs["container_title"] = injs["datasrc"]["disp_title_string"] || _fname +" by "+
this.getDeviceTypeDisplayString(injs["datasrc"]["device_type"]);
}
outjs["chart_prop"] = clone(_c_val);
}
if(this.isGroupByQuery(injs) == true) {
var groupByDisplayField = this.getDisplayField(injs['datasrc']['group_by'],'fw_visibility_rec','mapped');
if(groupByDisplayField == null)
groupByDisplayField = injs['datasrc']['group_by']
_ui_prop = this.getUiProperty(groupByDisplayField,injs['datasrc']['device_type'],'mapped');
var sliceLeftClick=null,legendLeftClick=null;
if(injs['datasrc']['slice_clickable'] && eval(injs['datasrc']['slice_clickable']) == true) {
this.setLeftClickProperty(_ui_prop,injs,outjs,false,{type:'slice'});
sliceLeftClick = outjs['left_click'];
}
if(injs['datasrc']['legend_clickable'] && eval(injs['datasrc']['legend_clickable']) == true) {
this.setLeftClickProperty(_ui_prop,injs,outjs,false,{type:'legend'});
legendLeftClick = outjs['left_click'];
}
if(injs['datasrc']["left_click"]) {
sliceLeftClick.event_type = injs['datasrc']["left_click"]["event_type"];
sliceLeftClick.user_action = injs['datasrc']["left_click"]["user_action"];
if(legendLeftClick) {
legendLeftClick.event_type = injs['datasrc']["left_click"]["event_type"];
legendLeftClick.user_action = injs['datasrc']["left_click"]["user_action"];
}
}
if(sliceLeftClick != null && legendLeftClick != null)
outjs['left_click'] = [sliceLeftClick,legendLeftClick];
}
if(injs["datasrc"]["custom_drilldown"] && injs["datasrc"]["custom_drilldown"] != null) {
if(injs["datasrc"]["custom_drilldown"]["onClick_use_all_filter"] && injs["datasrc"]["custom_drilldown"]["onClick_use_all_filter"] == "true") {
outjs["onClick_use_all_filter"] = true;
}
sliceLeftClick = {
"ability": true,
"add_disp_string": true,
"drill_down_filter": true,
"event_id": injs["datasrc"]["custom_drilldown"]["target_id"],
"event_type": injs["datasrc"]["custom_drilldown"]["type"],
"group_by": "",
"page_level": true,
"target_id":  injs["datasrc"]["custom_drilldown"]["target_id"],
"type": "slice",
"use_key_row": true
};
legendLeftClick = clone(sliceLeftClick);
legendLeftClick.type = "legend";
for(var fl = 0; fl < outjs.filter.filter_list.length; fl++) {
if(outjs.filter.filter_list[fl].sort_by) {
outjs.filter.filter_list.splice(fl,1);
fl--;
}
}
if(sliceLeftClick != null && legendLeftClick != null)
outjs['left_click'] = [sliceLeftClick,legendLeftClick];
}
if (outjs.data && outjs.data.dataset) {
var rows = outjs.data.dataset,
row_count = outjs.data.dataset.length;
for (var row = 0; row < row_count; row++) {
if (!rows[row]["x"]) {
rows[row]["x"] = "Unknown";
}
}
}
break;
case "fixed_distribution":
outjs["data"] = [];
var ixr=0, ixh=0, cobj = null, _last_hdr_idx = resp["header"].length, _tmp_hdr_vals = [];
var _ui_prop = this.getUiProperty(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
var _tmp = {"data":{}}, cobj = {"legends":[]}, _legends = [], field = null, filter_str = "";
if(injs["datasrc"]['inserted_fields']["key"] != null) {
--_last_hdr_idx;
}
if(injs["datasrc"]['inserted_fields']["related_key"] != null) {
--_last_hdr_idx;
}
for(ixr in injs["datasrc"]["filters"]) {
field = null;
var filter_dtype = injs["datasrc"]["device_type"];
var filter_name = injs["datasrc"]["filters"][ixr]["name"];
var filter_ui_prop = this.getUiProperty(filter_name, filter_dtype);
if((field = this.getFieldNameProperty(filter_name)) != null) {
if(this.isHiddenFromUser(this.devList[filter_dtype], filter_name) == false) {
filter_str += " " + field["display_props"]["display_string"];
filter_str += " = " + this.getDataValue(filter_ui_prop,
injs["datasrc"]["filters"][ixr]["value"]);
}
}
}
outjs["name"]   = jsonResponse["qname"];
outjs["result"] = jsonResponse["result"];
outjs["type"]   = target;
outjs["data_type"] = "";
outjs["component_title"] = this.getUiDispString(_ui_prop["disp_prop"]);
if(filter_str != "" && filter_str.length > 0) {
outjs["component_title"] += " - " + filter_str;
}
outjs["help_prop"] = this.ahs.getHelp(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
for(ixr=0; ixr<resp["row"].length; ixr++) {
for(ixh=0; ixh<resp["header"].length; ixh++) {
_tmp = this.getFixedDistributionValue(_ui_prop,
(resp["row"] != null ? resp["row"][ixr][ixh] : null));
outjs["data"] = _tmp["data"];
}
}
var _array_details = _ui_prop["field_list"]["array_details"];
for(ixd in _array_details) {
_legends.push(_array_details[ixd]["display_string"]);
}
cobj["legends"] = _legends;
if((_c_val = this.getChartProperty(target, cobj)) != null) {
outjs["chart_prop"] = clone(_c_val);
}
break;
case "port_view":
var _ix, _upix = -1, ixr = 0, ixh = 0;
outjs["name"]            = jsonResponse["qname"]
outjs["type"]            = injs["type"];
outjs["state"]            = "Active";
outjs["result"]          = jsonResponse["result"];
outjs["component_title"] = "";
outjs['data'] = {};
outjs['data']['ports'] = [];
outjs['data']['uplink_ports'] = [];
var fieldName,fieldValue;
var slot = "";
var maxPorts = 0;
var portAdminStatus = [];
var portOperStatus = [];
var emptySlots = 0;
var singleSlot = false;
var cnt_slot = (resp["row"] && resp["row"].length) ? resp["row"].length : 0;
var objAllPorts = [];
for (var i=0; i<cnt_slot; i++) {
slot = resp["row"][i][0] ? parseInt(resp["row"][i][0]) : "";
maxPorts = resp["row"][i][1] ? parseInt(resp["row"][i][1]) : 0;
portAdminStatus = resp["row"][i][2] ? this.padZero(parseInt(resp["row"][i][2], 10).toString(2),maxPorts).split("").reverse():[];
portOperStatus = resp["row"][i][3] ? this.padZero(parseInt(resp["row"][i][3], 10).toString(2),maxPorts).split("").reverse() : [];
objAllPorts.push({"slot": slot, "maxPorts": maxPorts, "portAdminStatus": portAdminStatus, "portOperStatus": portOperStatus});
if (maxPorts === 0) emptySlots++;
}
singleSlot =  ((cnt_slot-emptySlots)===1)?true:false;
for(i=0; i<cnt_slot; i++) {
maxPorts = objAllPorts[i].maxPorts;
for(j=0; j<maxPorts; j++) {
value = "down";
if(objAllPorts[i].portOperStatus[j] && eval(objAllPorts[i].portOperStatus[j])) {
value = "up";
} else if(objAllPorts[i].portAdminStatus[j] && !eval(objAllPorts[i].portAdminStatus[j])) {
value = "admin disabled";
}
var _wobj = clone(data_struct);
_wobj["uplink"] = false;
_wobj["value"]  = value;
if (singleSlot===true) {
_wobj["display_string"] = j;
} else {
_wobj["display_string"] = objAllPorts[i].slot + "/" + j;
}
outjs["data"]['ports'].push(clone(_wobj));
}
}
var cobj = {
"legends":[],
"background":"/images/bg_controller.jpg"
};
cobj["legends"].push(
{
"value":"up",
"color":"dist_normal",
"img":""
},
{
"value":"down",
"color":"black",
"img":""
},
{
"value":"admin disabled",
"color":"admin_disabled",
"img":""
});
outjs["chart_prop"] = this.getChartProperty(target, cobj);
outjs["model"] = WebUtil.getSwitchModel().substr(5);
break;
default:
}
return outjs;
}
this.alterDistNameValuePair = function(target, obj, data_struct, xml, injs) {
var ixd=0, _tmp_data = [], _legends = [], resp=xml["distribution_response"];
var count=null, name=null, _ui_prop, _data_details=null, _c_val=null, cobj={"legends":[]};
var _ui_prop_org = this.getUiProperty(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
var _ui_prop = clone(_ui_prop_org);
var _data_details = clone(this.getDataDetails(_ui_prop, xml["type"], resp));
obj["chart_prop"] = {"legends":[], "type":"fixed_distribution"};
obj["data_type"] = "fixed_size_array";
obj["name"] = xml["qname"];
obj["result"] =  "success";
obj["type"] = "fixed_distribution";
var _tmp_data = new Array();
var i = 0;
for(key in _data_details) {
value = 0;
for(var j=0; j<resp.data.length; j++) {
if(_data_details[key] && resp.data[j]["value"] == _data_details[key]["value"]) {
value = resp.data[j]["count"];
}
}
i++;
_tmp_data.push(value);
}
for(_f = 0; _f < injs["filter"]["filter_list"].length; _f++) {
injs["filter"]["filter_list"][_f]['dtype'] = "radio";
}
_ui_prop["data_type"]["type"] = "field_array";
for(var i=0; i<_tmp_data.length; i++) {
var _wobj = clone(data_struct);
_wobj["category"] = "";
_wobj["color"] =  _ui_prop["field_list"]["enum_details"][i]["color_code"];
_wobj["filter"] = { "filter_list":[], "filter_prop" : {"operator":"and"}};
_wobj["formatting"] = "";
_wobj["help_prop"] = this.ahs.getHelp(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
_wobj["label"] = _data_details[i]["fd_display_string"] || _data_details[i]["display_string"];
_wobj["value"] = parseInt(_tmp_data[i]);
this.show_breakdown = injs.datasrc.show_breakdown;
_wobj["left_click"] = {"ability":true,
"event_type":"openBreakDownPopup",
"target_id":"comp_usage_breakdown",
"show_breakdown" : this.show_breakdown,
};
obj["data"].push(_wobj);
}
return obj;
}
this.alterDist = function(target, obj, data_struct, xml, injs) {
var ixd=0, _tmp_data = [], _legends = [], resp=xml["distribution_response"];
var count=null, name=null, _ui_prop, _data_details=null, _c_val=null, cobj={"legends":[]};
_ui_prop = this.getUiProperty(injs["datasrc"]["field_name"],
injs["datasrc"]["device_type"]);
_data_details = this.getDataDetails(_ui_prop, xml["type"], resp);
obj["name"]   = xml["qname"];
obj["result"] = xml["result"];
obj["type"]   = target;
obj["data_type"] = this.getUiDataType(_ui_prop["data_type"],
_ui_prop["field_list"]["field_name"]);
obj["help_prop"] = this.ahs.getHelp(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
if(_data_details.length == 0) {
ixd = 0;
switch(target) {
case "name_value_pair":
default:
obj["component_title"] = injs["datasrc"]["disp_title_string"] || this.getUiDispString(_ui_prop["disp_prop"]);
if(resp["data"].length == 0) {
_wobj = clone(data_struct);
_wobj["label"] = "";
_wobj["value"] = "No "+this.getDeviceTypeDisplayString(_ui_prop["dev_list"]["device_type"])+" found !";
_wobj["color"] = "default";
obj["data"].push(_wobj);
}
for(ixd=0; ixd<resp["data"].length; ixd++) {
_wobj = clone(data_struct);
_wobj["label"] = "label-"+ixd;
_wobj["value"] = resp["data"][ixd];
_wobj["color"] = "default";
if(this.isDefaultValue(_wobj["value"], _ui_prop) == false) {
this.setLeftClickProperty(_ui_prop, injs, _wobj, false);
this.setLeftClickAddedProperty(_ui_prop, _wobj);
}
obj["data"].push(_wobj);
}
break;
case "2d_pie":
case "tree_chart":
case "2d_pie_separated":
case "2d_pie_drilldown":
var tmp = this.getFixedDistributionValue(_ui_prop, null, true);
obj["data"] = {"dataset":tmp["data"], "datasrc":clone(injs["datasrc"])};
break;
}
} else {
if(target == "fixed_distribution") {
var _array_details = _ui_prop["field_list"]["array_details"];
for(ixd in _array_details) {
_tmp_data.push(_array_details[ixd]);
_legends.push(_array_details[ixd]["display_string"]);
}
}
for(ixd in _data_details) {
ixd = parseInt(ixd);
var _wobj = clone(data_struct);
var name = _data_details[ixd]["value"];
this.initFilterObject(_wobj);
switch(target) {
case "name_value_pair":
if(obj["data_type"] == "case_sensitive_string" ||
obj["data_type"] == "case_insensitive_string") {
_wobj["label"] = name;
_wobj["value"] = resp["data"][ixd]["count"];
} else {
_wobj["label"] = this.getUiDispString(_data_details[name]);
_wobj["value"] = this.getUiDataValue(resp["data"],
_data_details[ixd.toString()],
"distribution");
if((_wobj["color"] = _data_details[name]["color_code"]) == null) {
_wobj["color"] = "default";
}
}
_wobj["help_prop"] = clone(obj["help_prop"]);
_wobj.filter.filter_list.push({
"name":injs["datasrc"]["field_name"],
"operator":"equals",
"value":_data_details[ixd]["value"]
});
obj["component_title"] = injs["datasrc"]["disp_title_string"] || this.getUiDispString(_ui_prop["disp_prop"]);
break;
case "2d_pie":
case "tree_chart":
case "2d_pie_separated":
case "2d_pie_drilldown":
if(obj["data_type"] == "enum") {
name = _data_details[ixd]["display_string"];
_wobj["color"] =  _data_details[ixd]["color_code"];
_wobj["key_field_value"] = ixd;
}
_wobj["x"] = name;
_wobj["value"] = 0;
_wobj["enum"] = true;
for(var data_idx = 0; data_idx < resp["data"].length; data_idx++) {
if(resp["data"][data_idx]["value"] == ixd) {
if(resp["data"][data_idx] && resp["data"][data_idx]["count"])
_wobj["value"] = resp["data"][data_idx]["count"];
if(injs["datasrc"]["custom_leftclick"] && injs["datasrc"]["custom_leftclick"]["sort_by"] ) {
_wobj.filter_field = new Array();
_wobj.filter_field.push({
"name":injs["datasrc"]["custom_leftclick"]["sort_by"],
"sort_by":injs["datasrc"]["custom_leftclick"]["order_by"]
});
}
}
}
break;
case "link_table_fixed_distribution":
_wobj["value"] = resp["data"][ixd]["count"];
_wobj["color"] = "default";
break;
case "fixed_distribution":
_wobj["value"] = _data_details[ixd],
_wobj["color"] = _tmp_data[ixd]["color_code"]
break;
default:
}
if(this.isDefaultValue(_wobj["value"], _ui_prop) == false) {
this.setLeftClickProperty(_ui_prop, injs, _wobj, false);
this.setLeftClickAddedProperty(_ui_prop, _wobj);
}
if(target == "2d_pie" || target == "2d_pie_separated" || target == "tree_chart" || target == "2d_pie_drilldown") {
if(obj["data"]["dataset"] == null) {
obj["data"] = {"dataset":[], "datasrc":clone(injs["datasrc"])};
}
obj["data"]["dataset"].push(_wobj);
} else {
obj["data"].push(_wobj);
}
}
}
if (obj.data && obj.data.dataset) {
var rows = obj.data.dataset,
row_count = obj.data.dataset.length;
for (var row = 0; row < row_count; row++) {
if (!rows[row]["x"]) {
rows[row]["x"] = "Unknown";
}
}
}
if((target == "2d_pie" || target == "2d_pie_separated" || target == "tree_chart" || target == "2d_pie_drilldown") && !injs["datasrc"]["no_left_click"]) {
sliceLeftClick = {
"ability": true,
"add_disp_string": true,
"drill_down_filter": true,
"event_id": "ucc_details",
"event_type": "openPage",
"target_id": "ucc_details",
"type": "slice",
"use_key_row": true
};
legendLeftClick = clone(sliceLeftClick);
legendLeftClick.type = "legend";
if(sliceLeftClick != null && legendLeftClick != null)
obj['left_click'] = [sliceLeftClick,legendLeftClick];
}
var cobj = null;
if (target == "fixed_distribution") {
cobj = {
"legends":_legends
};
}
if(target == "2d_pie") {
cobj = {"maxnumpie":9};
if(injs["datasrc"]["maxnumpie"] != null) {
cobj["maxnumpie"] = parseInt(injs["datasrc"]["maxnumpie"]);
}
if(injs["datasrc"]["sortingSeries"] != null) {
cobj["sortingSeries"] = injs["datasrc"]["sortingSeries"];
}
if(injs['datasrc']['display_total'] != null)
cobj['display_total'] = eval(injs['datasrc']['display_total']);
if(injs['datasrc']['show_labels'] != null)
cobj['show_labels'] = eval(injs['datasrc']['show_labels']);
if(this.isGroupByQuery(injs) == true)
cobj['key_field_name'] = injs['datasrc']['group_by'];
if(obj["data_type"] == "enum")
cobj['key_field_name'] = injs['datasrc']["field_name"];
if(injs['datasrc']['legend_lines_num'] != null)
cobj['legend_lines_num'] = injs['datasrc']['legend_lines_num']
if(injs['datasrc']['tooltip_formatting'] != null)
obj['tooltip_formatting'] = injs['datasrc']['tooltip_formatting'];
}
if((_c_val = this.getChartProperty(target, cobj)) != null) {
var colGroup = this.getColumnGroup(injs['datasrc']['field_name'],injs['datasrc']['device_type']);
var componentTitle = injs["datasrc"]["disp_title_string"] || this.getUiDispString(_ui_prop["disp_prop"]);
if(injs['datasrc']['disp_title_string'] == null && target == 'fixed_distribution') {
var colGroup = this.getColumnGroup(injs['datasrc']['field_name'],injs['datasrc']['device_type']);
if(colGroup != null)
componentTitle += ' ' + colGroup;
}
var unit = this.getUiUnit(_ui_prop);
if(unit != null)
componentTitle += ' (' + unit + ')';
if(injs['datasrc']['disp_comp_title_string'] && injs['datasrc']['disp_comp_title_string'] == "false") {
componentTitle = "";
}
obj["component_title"] = componentTitle;
obj["chart_prop"] = clone(_c_val);
}
if(typeof(injs["datasrc"]["sortingSeries"]) != "undefined" && injs["datasrc"]["sortingSeries"] == "reverse") {
obj.data.dataset.reverse();
}
return obj;
}
this.alterHist = function(target, obj, data_struct, xml, injs) {
var ixy=0, resp=xml["histogram_response"], _c_val=null, _clr_val="";
var _data_details=null, _ui_prop=[], y_val=0, _bucket_type = "", _legends=[];
_ui_prop = this.getUiProperty(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
_data_details = this.getDataDetails(_ui_prop, xml["type"]);
_bucket_type  = _data_details["query_params"]["bucket_type"];
_data_details["below_range_bucket_present"] = resp["below_range_bucket_present"];
_data_details["above_range_bucket_present"] = resp["above_range_bucket_present"];
_data_details["invalid_value_bucket_present"] = resp["invalid_value_bucket_present"];
var extraBuckets = 0;
if(resp["above_range_bucket_present"]) extraBuckets++;
if(resp["invalid_value_bucket_present"]) extraBuckets++;
if(_bucket_type == "equal_width_buckets") {
for (var key in _data_details["range_list"]) {
if (_data_details["start_range_bucket"] == null
|| _data_details["start_range_bucket"] > _data_details["range_list"][key]["start_range"]) {
_data_details["start_range_bucket"] = _data_details["range_list"][key]["start_range"];
}
if (!_data_details["end_range_bucket"]
|| _data_details["end_range_bucket"] < _data_details["range_list"][key]["end_range"]) {
_data_details["end_range_bucket"] = _data_details["range_list"][key]["end_range"];
}
}
} else {
var _buckets = _data_details["query_params"][_bucket_type]["buckets"];
if(_buckets != null && _buckets.length > 0) {
_data_details["start_range_bucket"] = _buckets[0];
_data_details["end_range_bucket"]   = _buckets[(_buckets.length - 1)];
}
}
var dd_bucket_filters = [null, null];
if (injs["name"] === "comp_sqhist_dd_sqhist" && target === "squished_histogram") {
for (var i = 0; i < injs["filter"]["filter_list"].length; i++) {
if (injs["filter"]["filter_list"][i]["dtype"] === injs["datasrc"]["device_type"]
&& injs["filter"]["filter_list"][i]["name"] === injs["datasrc"]["field_name"]) {
if (injs["filter"]["filter_list"][i]["operator"] === "greater_than_or_equal") {
dd_bucket_filters[0] = parseFloat(injs["filter"]["filter_list"][i]["value"]);
} else if (injs["filter"]["filter_list"][i]["operator"] === "less_than") {
dd_bucket_filters[1] = parseFloat(injs["filter"]["filter_list"][i]["value"]);
}
}
}
}
_legends = this.getHistogramChartProperty(_data_details, null, "legends", null);
var _data_holder = [];
obj["name"]   = xml["qname"];
obj["result"] = xml["result"];
obj["type"]   = target;
obj["data"]   = [];
obj["data_type"] = this.getUiDataType(_ui_prop["data_type"], _ui_prop["field_list"]["field_name"]);
obj["help_prop"] = this.ahs.getHelp(injs["datasrc"]["field_name"], injs["datasrc"]["device_type"]);
for (ixy = 0; ixy < resp["values"].length; ixy++) {
var _ix = 0, _filter_loop = 2, _wobj = clone(data_struct);
y_val = parseInt(resp["values"][ixy]);
y_val = (y_val == null || isNaN(y_val) ? 0 : y_val);
_wobj["value"] = y_val;
_wobj["color"] = "default";
if ((_clr_val = this.getHistogramChartProperty(_data_details, ixy, "color", dd_bucket_filters))
!= "undefined")  {
_wobj["color"] = _clr_val;
}
if(resp["invalid_value_bucket_present"] === true && resp["values"].length-1 == ixy) {
_wobj["color"] = "gray";
}
if (y_val > 0) {
if (_wobj["filter"] == null) {
this.initFilterObject(_wobj);
}
if (!(ixy == 0 && _data_details["below_range_bucket_present"] == true)) {
_wobj["filter"]["filter_list"].push(_fobj = {
"dtype": injs["datasrc"]["device_type"],
"name": injs["datasrc"]["field_name"],
"operator": (ixy < resp["values"].length - extraBuckets ) ? "greater_than_or_equal" : "greater_than",
"value": parseInt(_legends[ixy].toString().match(/[\-0-9]+/))
});
}
if( ixy < resp["values"].length - extraBuckets) {
_wobj["filter"]["filter_list"].push(_fobj = {
"dtype": injs["datasrc"]["device_type"],
"name": injs["datasrc"]["field_name"],
"operator": (ixy == resp["values"].length - (extraBuckets + 1)) ? "less_than_or_equal" : "less_than",
"value": parseInt(_legends[ixy + 1].toString().match(/[\-0-9]+/))
});
}
}
if (y_val > 0) {
_wobj["left_click"]["ability"] = true;
if (obj["name"] === "comp_sqhist_dd_sqhist" && obj["type"] === "squished_histogram") {
_wobj["left_click"]["event_type"] = "updateComponent";
_wobj["left_click"]["target_id"] = "comp_squished_histogram_drilldown_popup";
_wobj["left_click"]["event_id"] = "comp_squished_histogram_drilldown_popup";
} else {
_wobj["left_click"]["event_type"] = "openPopup";
_wobj["left_click"]["target_id"] = "squished_histogram_drilldown_popup";
_wobj["left_click"]["event_id"] = "squished_histogram_drilldown_popup";
}
_wobj["left_click"]["use_key_row"] = false;
}
if (resp["invalid_value_bucket_present"] === true && resp["values"].length-1 == ixy) {
_wobj["left_click"]["ability"] = false;
}
_data_holder.push(_wobj);
}
if(target == "name_value_pair") {
obj["data"].push(
{
"label":this.getUiDispString(_ui_prop["disp_prop"], injs),
"color":"default",
"formatting":"",
"category":"",
"display":"squished_histogram",
"left_click":{
"ability":false,
"event_id":"",
"event_target":"",
"target_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
},
"value":{
"data":_data_holder
}
}
);
} else {
obj["data"] = _data_holder;
}
var cobj = {
"legends":_legends,
"formatting":this.setUiProperty(_ui_prop, "formatting"),
"increments":parseInt(resp["bucket_spec"]["increments"]),
"num_buckets":parseInt(resp["bucket_spec"]["num_buckets"]),
"start_range":parseInt(resp["bucket_spec"]["start_range"])
};
if((_c_val = this.getChartProperty(target, cobj)) != null) {
obj["component_title"] = this.getUiDispString(_ui_prop["disp_prop"], injs);
if(target == "name_value_pair") {
obj["data"]["chart_prop"] = _c_val;
} else {
obj["chart_prop"] = _c_val;
}
}
return obj;
}
this.alterTrend = function(target, obj, data_struct, xml, injs) {
var ixy=0, resp=xml["trend_response"], _c_val=null;
var _data_details=null, _ui_prop=[], y_val=0, _legends=[], _color_code = [];
var _ix=0, fields = [], is_pop_parent = false;
var remove_default_time = false;
if(typeof(injs["datasrc"]["remove_default_time"]) != "undefined" && injs["datasrc"]["remove_default_time"] == "true") {
remove_default_time = true;
}
switch(target) {
case "single_row_table":
case "single_row_table_pagination":
var ixr=0, _tmp_hdr_vals = [];
fields = resp["header"];
obj["data"]["columns"] = [];
obj["data"]["rows"] = [];
if(!remove_default_time) {
var _wobj = clone(data_struct);
_wobj["label"]      = "Time";
_wobj["colid"]      = 0;
_wobj["data_type"]  = "case_insensitive_string";
_wobj["min_width"]  = "6";
_wobj["max_width"]  = "6";
_wobj["sortable"]   = false;
_wobj["formatting"] = "";
_wobj["color"]      = "default";
_wobj["help_prop"] = this.ahs.getHelp("time", injs["datasrc"]["device_type"]);
_tmp_hdr_vals.push([]);
obj["data"]["columns"]["time"] = _wobj;
}
for(_ix=0; _ix<fields.length; _ix++) {
var _wobj = clone(data_struct);
var _ui_prop = this.getUiProperty(fields[_ix], injs["datasrc"]["device_type"]);
_tmp_hdr_vals.push(_ui_prop);
if (is_pop_parent == false) {
obj["name"] = xml["qname"];
obj["type"] = injs["type"];
obj["result"] = xml["result"];
is_pop_parent = true;
if(!obj["field_categories"]) {
obj["field_categories"] = [];
var field_categories = _ui_prop["dev_list"]["field_category_list"];
for (var fc in field_categories) {
if(field_categories[fc]["is_list_tab_fields"])
continue;
var fc_name = field_categories[fc]["name"];
var fc_entry = {};
fc_entry["field_list"] = field_categories[fc]["fields"].join(" ");
fc_entry["display_string"] = _ui_prop["cat_list"][fc_name]["display_name"];
obj["field_categories"][fc_name] = fc_entry;
}
}
}
_wobj["field_name"]  = fields[_ix];
_wobj["device_type"] = injs["datasrc"]["device_type"];
_wobj["label"]      = this.getUiDispString(_ui_prop["disp_prop"]);
var unit = this.getUiUnit(_ui_prop);
if(unit != null)
_wobj['label'] = _wobj['label'] + ' (' + unit + ')';
_wobj["colid"]      = (_ix+1);
if(remove_default_time) {
_wobj["colid"]      = (_ix);
}
_wobj["data_type"]  = this.getUiDataType(_ui_prop["data_type"], fields[_ix]);
_wobj["display"]    = (_wobj["data_type"].match("array") ? "fixed_distribution" : "default");
if(remove_default_time && _ix == 0) {
_wobj["min_width"]  = _wobj["max_width"] = "9";
} else {
_wobj["min_width"]  = _wobj["max_width"] = this.getUiStringLen(_ui_prop["disp_prop"]);
}
_wobj["sortable"]   = false;
_wobj["formatting"] = this.setUiProperty(_ui_prop, "formatting");
_wobj["color"]      = this.setUiProperty(_ui_prop, "color");
_wobj["member_of_group"] = this.getDeviceTypeGroupString(fields[_ix],
injs["datasrc"]["device_type"]);
_wobj["help_prop"] = this.ahs.getHelp(fields[_ix], injs["datasrc"]["device_type"]);
var colGroup = this.getColumnGroup(fields[_ix], injs["datasrc"]["device_type"]);
if(colGroup != null)
_wobj["member_of_group"] = colGroup;
if(_wobj["display"].match(/array/)) {
_wobj["display"] = "fixed_distribution";
}
if(_wobj["data_type"].match(/_array/)) {
this.setLeftClickProperty(_ui_prop, injs, _wobj, true);
}
obj["data"]["columns"][fields[_ix]] = _wobj;
}
var _finst = resp["first_inst"];
for(ixr = 0; ixr < resp["data"][_finst].length; ixr++) {
_wobj = [];
for(_ix in obj["data"]["columns"]) {
var colid = -1, val = "", color="";
if(remove_default_time) {
colid = 0;
}
if(_ix == "time") {
val = WmsHelper.fmtIntlTime(resp["timestamp"],
(this.time_t["offset_val"] + (-ixr * 60 * 1000)), true);
} else {
colid = obj["data"]["columns"][_ix]["colid"];
if(remove_default_time) {
val = this.getDataValue(_tmp_hdr_vals[colid], resp["data"][_finst][ixr][(colid)]);
if(colid == 0) {
val = val.substr(0,8);
}
} else {
val = this.getDataValue(_tmp_hdr_vals[colid], resp["data"][_finst][ixr][(colid-1)]);
}
color = this.setUiProperty(_tmp_hdr_vals[colid], "color", {"enable":true, "value":val});
}
var _row_obj = {
"value": val,
"color": (color=="")? "default" : color,
"data_type": obj["data"]["columns"][_ix]["data_type"],
"formatting": obj["data"]["columns"][_ix]["formatting"],
"key_field_value": ""
};
if(colid > -1) {
this.setUiPercentValues(_row_obj, _tmp_hdr_vals[colid]);
}
_wobj.push(_row_obj);
}
obj["data"]["rows"].push(_wobj);
}
if(injs["filter"]) {
if(obj["filter"] == null) {
this.initFilterObject(obj);
var _fup = [], dvctype = "", ifix = 0;
obj["filter"]["filter_prop"]["operator"] = injs["filter"]["filter_prop"]["operator"];
for(ifix=0; ifix<injs["filter"]["filter_list"].length; ifix++) {
if(injs["filter"]["filter_list"][ifix]["device_type"] == null) {
dvctype = injs["datasrc"]["device_type"];
} else {
dvctype = injs["filter"]["filter_list"][ifix]["dtype"];
}
_fup = this.getUiProperty(injs["filter"]["filter_list"][ifix]["name"], dvctype);
if(injs["filter"]["filter_list"][ifix]["value"] == null  ||
(_fup["data_type"] != null &&
((_fup["data_type"]["type"].match(/^unsigned_int_/)
|| _fup["data_type"]["type"].match(/^enum/)
|| _fup["data_type"]["type"].match(/^bitmask/))
&& injs["filter"]["filter_list"][ifix]["value"] < 0)) ||
(injs["filter"]["filter_list"][ifix]["value"] == "") &&
typeof injs["filter"]["filter_list"][ifix]["value"] != "number") {
continue;
}
obj["filter"]["filter_list"].push(clone(injs["filter"]["filter_list"][ifix]));
}
ifix = "";
if((ifix = this.getSortFromFilter(injs)) != null) {
obj["filter"]["filter_list"].push(ifix);
}
}
var fix = "", _f_ui_prop = null;
for(fix=0; fix<obj["filter"]["filter_list"].length; fix++) {
if(obj["filter"]["filter_list"][fix]["value"]) {
var _dev_type = (obj["filter"]["filter_list"][fix]["dtype"] ?
obj["filter"]["filter_list"][fix]["dtype"] :
injs["datasrc"]["device_type"]);
_f_ui_prop = this.getUiProperty(obj["filter"]["filter_list"][fix]["name"], _dev_type);
obj["filter"]["filter_list"][fix]["value"] =  obj["filter"]["filter_list"][fix]["value"];
}
if(obj["filter"]["filter_list"][fix]["sort_by"] == null ||
obj["filter"]["filter_list"][fix]["sort_by"].length == 0) continue;
if(obj["filter"]["filter_list"][fix]["sort_by"] == "default") {
var _f_ui_prop = this.getUiProperty(obj["filter"]["filter_list"][fix]["name"],
injs["datasrc"]["device_type"]);
obj["filter"]["filter_list"][fix]["sort_by"] = _f_ui_prop["data_type"]["default_sort_order"];
}
}
}
if(obj["table_prop"] == null) {
obj["table_prop"] = {
"pagination":{
"start_row_index":(injs["pagination"] ? injs["pagination"]["start_row_index"] : 0),
"num_rows":resp["data"][_finst].length
},
"total_rows":resp["total_row_count"] ? parseInt(resp["total_row_count"]) : resp["data"][_finst].length,
"filtered_rows":(resp["filtered_row_count"] ? parseInt(resp["filtered_row_count"]) : resp["data"][_finst].length),
"history_table":true
};
if(resp['total_row_count'] != null)
outjs['table_prop']['total_row_count_available'] = true;
if(resp["pagination"] != null) {
this.setPaginationProperty(resp["pagination"], obj);
}
}
break;
case "2d_line":
case "area_chart":
case "area_ns_chart":
default:
var _instance = "", _wptr, _tmp_result=[], _finst = resp["first_inst"];
var _network_device = resp["data"]["___network___"] != null ? true : false;
var _formatting = "", _is_title = injs["datasrc"]["comp_chart_title"] ? eval(injs["datasrc"]["comp_chart_title"]) : true;
var _mirror = eval(injs["datasrc"]["chart_mirror"]) || false;
_ix=0, fields = injs["datasrc"]["field_name"].split(" ");
for(_ix=0; _ix<fields.length; _ix++) {
_ui_prop = this.getUiProperty(fields[_ix], injs["datasrc"]["device_type"]);
obj["name"]   = xml["qname"];
obj["result"] = xml["result"];
obj["type"]   = target;
obj["data"]   = [];
obj["data_type"] = this.getUiDataType(_ui_prop["data_type"],
_ui_prop["field_list"]["field_name"]);
obj["help_prop"] = this.ahs.getHelp(fields[_ix], injs["datasrc"]["device_type"]);
if(_network_device == true) {
if(injs["datasrc"]["legend_disp_string"] != null) {
_legends = injs["datasrc"]["legend_disp_string"].split(",");
} else {
var colGroup = this.getColumnGroup(fields[_ix],injs['datasrc']['device_type']);
if((fields.length == 2) && (colGroup != null)) {
_legends.push(colGroup);
} else  if((fields.length == 1) && colGroup != null) {
_legends.push(this.getUiDispString(_ui_prop["disp_prop"]) + ' ' + colGroup);
} else {
_legends.push(this.getUiDispString(_ui_prop["disp_prop"]));
_color_code.push(this.getUiColorCode(_ui_prop["disp_prop"]));
}
}
}
_formatting = this.setUiProperty(_ui_prop, "formatting");
obj["formatting"] = _formatting;
}
if (injs["datasrc"]["custom_formatting"] && injs["datasrc"]["custom_formatting"]["formatting"]) {
obj["formatting"] = injs["datasrc"]["custom_formatting"]["formatting"];
}
if(_network_device == false) {
if(injs["datasrc"]["legend_disp_string"] != null) {
_legends = injs["datasrc"]["legend_disp_string"].split(",");
} else if(injs["datasrc"]["field_as_legend_disp_string"] != null) {
for(_ix=0; _ix<fields.length; _ix++) {
var colGroup = this.getColumnGroup(fields[_ix],injs['datasrc']['device_type']);
if((fields.length == 2) && (colGroup != null)) {
_legends.push(colGroup);
} else  if((fields.length == 1) && colGroup != null) {
_ui_prop = this.getUiProperty(fields[_ix],injs["datasrc"]["device_type"]);
_legends.push(this.getUiDispString(_ui_prop["disp_prop"]) + ' ' + colGroup);
} else {
_ui_prop = this.getUiProperty(fields[_ix],injs["datasrc"]["device_type"]);
_legends.push(this.getUiDispString(_ui_prop["disp_prop"]));
}
}
} else {
var _datasrc_ = injs["datasrc"];
var _name_field = this.getNameFields(_datasrc_["device_type"],
_datasrc_["field_name"].split(" ")[0]);
var resp_ix = [];
var _nix = 0, _rnix = 0, _legend_str = "";
for(_nix=0; _nix<resp["inst_fields"].length; _nix++) {
if(WebUtil.in_array(resp["inst_fields"][_nix], _name_field)) {
resp_ix.push(_nix);
}
}
for(_instance in resp["data"]) {
_legend_str = "";
for(_nix=0; _nix<resp_ix.length; _nix++) {
var _uix   = resp_ix[_nix];
var _l_ui_prop = this.getUiProperty(resp["inst_fields"][_uix],
_datasrc_["device_type"]);
var _label = this.getUiDispString(_l_ui_prop["disp_prop"]);
var _value = this.getDataValue(_l_ui_prop,
resp["inst_values"][_instance][_uix]);
if(_legend_str != "") {
_legend_str += " - ";
}
_legend_str += _value;
}
if (_datasrc_["legend_vlanid"] && eval(_datasrc_["legend_vlanid"])===true) {
_legend_str = _instance.split("-")[1];
}
_legends.push(_legend_str);
}
}
}
var _loop = 0;
if(resp["data"][_finst] != null) {
_loop = _finst.length > 0 ? resp["data"][_finst].length || 0 : 0;
}
var _pop_data_type = false, cnt = 0, cobj = {
"legends":clone(_legends),
"colors":clone(_color_code),
"title":"",
"xtitle":"Time",
"ytitle":""
};
if(injs["datasrc"]["ymax"] != null) {
cobj["ymax"] = injs["datasrc"]["ymax"];
} else if(this.isPercentType(_ui_prop)) {
cobj["ymax"] = 100;
}
if(this.isPercentType(_ui_prop) == true) {
obj["formatting"] = "prepercent";
}
if(obj["data_type"].match(/^signed_/) && injs["datasrc"]["field_name"] != "noise_floor") {
cobj["mode"] = "invert-y";
}
cobj["sortingSeries"] = true;
if(obj["data_type"].match(/_array/)) {
cobj["sortingSeries"] = false;
}
if(injs["datasrc"]["sortingSeries"]) {
cobj["sortingSeries"] = injs["datasrc"]["sortingSeries"] && injs["datasrc"]["sortingSeries"] == "false" ? false : true;
}
if(injs["datasrc"]["ytitle"]) {
cobj["ytitle"] = injs["datasrc"]["ytitle"] && injs["datasrc"]["ytitle"] != "" ? injs["datasrc"]["ytitle"] : "";
}
cobj["mirror"] = _mirror ? "mirror" : "";
cobj["showlegend"] = "true";
if(injs["datasrc"]["show_legend"] != null) {
cobj["showlegend"] = injs["datasrc"]["show_legend"];
} else if(injs["cont_title_override"] != null) {
cobj["showlegend"] = "false";
}
if (target == "2d_line" || target == "area_chart" || target == "area_ns_chart") {
var _reset_legends = true, _2d_obj = {
"dataset":[],
"datasrc":clone(injs["datasrc"])
};
_2d_obj["dataset"] = [];
var _arr_x_value = [],
_max_x_value = 0,
_new_x_value;
for(ixr=_loop-1; ixr>=0; ixr--, cnt++) {
var _wobj = {};
var time = WmsHelper.fmtIntlTime(resp["timestamp"],
(this.time_t["offset_val"] + (-ixr * 60 * 1000)), true);
_wobj["time"] = time;
if(_network_device == true) {
var _nkey = "___network___";
for (ixh = 0; ixh < _legends.length; ixh++) {
if(this.isFieldArrayType(_ui_prop) || this.isFixedSizeArrayType(_ui_prop)) {
var _fa_values = resp["data"][_nkey][ixr][ixh].split(",");
var _max_fa_value = eval(resp["data"][_nkey][ixr][ixh].replace(/\,/g, "+"));
var _array_details = _ui_prop["field_list"]["array_details"] || null;
var _idx = "", _cnt = 0, _fa_ui_prop = [], _fa_val = 0;
obj["type"] = "area_chart";
target = "area_chart";
if(_reset_legends == true) {
cobj["legends"] = [];
}
cobj["colors"] = [];
for(_idx in _array_details) {
_fa_ui_prop = this.getUiProperty(_array_details[_idx]["field_name"],
injs["datasrc"]["device_type"]);
_fa_val = ((this.isPercentType(_fa_ui_prop) == true) ?
(_fa_values[_cnt] / _max_fa_value * 100).toFixed(2) :
_fa_values[_cnt]);
_fa_val = isNaN(_fa_val) ? 0 : ((_fa_val.indexOf(".") < 0)? parseInt(_fa_val) : parseFloat(_fa_val));
_wobj[_array_details[_idx]["display_string"]] = _fa_val;
_wobj[_array_details[_idx]["display_string"]+"display"] = _fa_val;
if(_reset_legends == true) {
cobj["legends"].push(_array_details[_idx]["display_string"]);
if(this.isPercentType(_fa_ui_prop) == true) {
cobj["ymax"] = 100;
}
}
_cnt++;
cobj["colors"].push(_array_details[_idx]["color_code"]);
}
_reset_legends = false;
} else if(_legends.length == 1 && resp["data"][_nkey][ixr].length > 1) {
_wobj[_legends[ixh]] = (eval(resp["data"][_nkey][ixr][0])/eval(resp["data"][_nkey][ixr][1])*100).toFixed(2);
} else {
resp["data"][_nkey][ixr][ixh] = resp["data"][_nkey][ixr][ixh] == "" ? 0 : resp["data"][_nkey][ixr][ixh];
var _legend_str = _legends[ixh];
var _x_value = eval(resp["data"][_nkey][ixr][ixh]);
if(isNaN(_x_value)) {
_x_value = 0;
}
if(this.isPercentType(_ui_prop) == true) {
_wobj[_legend_str] = Math.round(_x_value*100);
_wobj[_legend_str+"display"] = Math.round(_x_value*100);
} else {
_wobj[_legend_str] = _x_value;
_wobj[_legend_str+"display"] = _x_value;
}
}
}
} else {
var _index = 0, ixh;
for(_instance in resp["data"]) {
_wptr = resp["data"][_instance];
if(fields.length == 1 && fields.length == _wptr[ixr].length && fields.length != _legends.length) {
for(_index=0; _index<_wptr[ixr].length; _index++) {
_wptr[ixr][_index] = _wptr[ixr][_index] == "" ? 0 : _wptr[ixr][_index];
var _x_value = this.evalValue(_wptr[ixr][_index]);
var val_instance = _instance;
if (_datasrc_["legend_vlanid"] && eval(_datasrc_["legend_vlanid"])===true) {
val_instance = _instance.split("-")[1];
}
if(this.isPercentType(_ui_prop) == true) {
_wobj[val_instance] = Math.round(_x_value*100);
_wobj[val_instance+"display"] = Math.round(_x_value*100);
} else {
_wobj[val_instance] = _x_value;
_wobj[val_instance+"display"] = _x_value;
}
}
} else {
for (ixh = 0; ixh < _legends.length; ixh++) {
_legend_str = _legends[ixh];
if(this.isFieldArrayType(_ui_prop) || this.isFixedSizeArrayType(_ui_prop)) {
var _fa_values = _wptr[ixr][ixh].split(",");
var _max_fa_value = eval(_wptr[ixr][ixh].replace(/\,/g, "+"));
var _array_details = _ui_prop["field_list"]["array_details"] || null;
var _idx = "", _cnt = 0, _fa_ui_prop = [], _fa_val = 0;
obj["type"] = "area_chart";
target = "area_chart";
if(_reset_legends == true) {
cobj["legends"] = [];
}
cobj["colors"] = [];
for(_idx in _array_details) {
_fa_ui_prop = this.getUiProperty(_array_details[_idx]["field_name"],
injs["datasrc"]["device_type"]);
_fa_val = ((this.isPercentType(_fa_ui_prop) == true) ?
(_fa_values[_cnt] / _max_fa_value * 100).toFixed(2) :
_fa_values[_cnt]);
_fa_val = isNaN(_fa_val) ? 0 : ((_fa_val.indexOf(".") < 0)? parseInt(_fa_val) : parseFloat(_fa_val));
_wobj[_array_details[_idx]["display_string"]] = _fa_val;
_wobj[_array_details[_idx]["display_string"]+"display"] = _fa_val;
if(_reset_legends == true) {
cobj["legends"].push(_array_details[_idx]["display_string"]);
if(this.isPercentType(_fa_ui_prop) == true) {
cobj["ymax"] = 100;
}
}
_cnt++;
cobj["colors"].push(_array_details[_idx]["color_code"]);
}
_reset_legends = false;
} else if(_wptr[ixr].length > 1 && _legends.length == 1) {
_wptr[ixr][0] = _wptr[ixr][0] == "" ? 0 : _wptr[ixr][0];
_wptr[ixr][1] = _wptr[ixr][1] == "" ? 0 : _wptr[ixr][1];
_wobj[_legend_str] = (eval(_wptr[ixr][0])/eval(_wptr[ixr][1])*100).toFixed(2);
} else {
var _x_value = 0;
if(_wptr[ixr].length == _legends.length) {
_x_value = _wptr[ixr][ixh] == "" ? 0 : this.evalValue(_wptr[ixr][ixh]);
} else {
_x_value = _wptr[ixr][0] == "" ? 0 : this.evalValue(_wptr[ixr][0]);
}
if(isNaN(_x_value)) {
_x_value = 0;
}
if (injs["datasrc"]["custom_formatting"] && injs["datasrc"]["custom_formatting"]["field_name"]) {
if (resp.header[ixh]===injs["datasrc"]["custom_formatting"]["field_name"]) {
_x_value  *= 100;
}
}
if(this.isPercentType(_ui_prop) == true) {
_wobj[_legend_str] = Math.round(_x_value*100);
_wobj[_legend_str+"display"] = Math.round(_x_value*100);
} else if (injs["datasrc"]["convert_bits"] && injs["datasrc"]["convert_bits"]!="") {
_wobj[_legend_str] = _x_value * parseInt(injs["datasrc"]["convert_bits"]);
_wobj[_legend_str+"display"] = _x_value * parseInt(injs["datasrc"]["convert_bits"]);
} else {
_wobj[_legend_str] = _x_value;
_wobj[_legend_str+"display"] = _x_value;
}
if (injs["datasrc"]["convert_bits"] && injs["datasrc"]["convert_bits"]!="") {
_new_x_value = _x_value * parseInt(injs["datasrc"]["convert_bits"]);
} else {
_new_x_value = _x_value;
}
_arr_x_value[ixr] = (_arr_x_value[ixr]) ? Math.max(_arr_x_value[ixr], _new_x_value) : _new_x_value;
}
}
}
}
}
_2d_obj["dataset"].push(_wobj);
}
obj["data"] = _2d_obj;
if(cobj.colors && cobj.colors.length == 0) {
delete cobj.colors;
}
if ((_c_val = this.getChartProperty(target, cobj, _ui_prop)) != null) {
this.setLeftClickProperty(_ui_prop,injs,_c_val);
if(_c_val['left_click'] != null)
_c_val['left_click']['type'] = 'legend_link';
if(resp['inst_fields'])
_c_val['key_field_name'] = resp['inst_fields'][0];
var titleString = this.getUiDispString(_ui_prop["disp_prop"]);
if(fields.length == 1) {
var colGroup = this.getColumnGroup(fields[0],injs['datasrc']['device_type']);
if(colGroup != null)
titleString += ' ' + colGroup;
_ui_prop = this.getUiProperty(fields[0],injs["datasrc"]["device_type"]);
var unit = this.getUiUnit(_ui_prop);
if(unit == null && this.isPercentType(_ui_prop))
unit = '%';
if(unit != null)
titleString += ' (' + unit + ')';
}
if(injs["cont_title_override"] != null) {
obj["container_title"] = injs["datasrc"]["disp_title_string"] || titleString;
} else if(_is_title == true) {
obj["component_title"] = injs["datasrc"]["disp_title_string"] || titleString;
}
_max_x_value = Math.max.apply(null, _arr_x_value);
if (!_c_val["ymax"] && isFinite(_max_x_value) && _max_x_value!==0) {
_c_val["ymax"] = _max_x_value;
}
obj["chart_prop"] = _c_val;
obj['left_click'] = obj['chart_prop']['left_click'];
}
}
break;
}
return obj;
}
this.mapOutput = function(injs, jsonResponse) {
var ix=0, query_name="", mapfrom="", out=[], mapto="", outlen=0, datajs=[], outjs=[];
for(ix=0; ix<injs.length; ix++) {
query_name = injs[ix]["name"];
mapto = injs[ix]["type"];
mapfrom = jsonResponse[query_name]["type"].toLowerCase();
outjs[outlen++] = {
"name":"",
"result":"",
"type":"",
"data_type":"",
"component_title":"",
"data":[]
};
datajs = {
"label":"",
"value":"",
"formatting":"",
"color":"",
"category":"",
"help_prop":{
"title":"",
"content":""
},
"left_click":{
"ability":false,
"event_type":"",
"event_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
}
var _result = [];
switch(mapfrom) {
case "LIST":
case "list":
_result = this.alterList(mapto, outjs[(outlen-1)],
datajs, jsonResponse[query_name], injs[ix]);
break;
case "DISTRIBUTION":
case "distribution":
if(injs[ix]["datasrc"]["field_name"].match(/client_phy_type/i) && injs[ix] && injs[ix]["type"] == "fixed_distribution") {
_result = this.alterDistNameValuePair(mapto, outjs[(outlen-1)],
datajs, jsonResponse[query_name], injs[ix]);
} else {
_result = this.alterDist(mapto, outjs[(outlen-1)],
datajs, jsonResponse[query_name], injs[ix]);
}
break;
case "TREND":
case "trend":
_result = this.alterTrend(mapto, outjs[(outlen-1)],
datajs, jsonResponse[query_name], injs[ix]);
break;
case "HISTOGRAM":
case "histogram":
_result = this.alterHist(mapto, outjs[(outlen-1)],
datajs, jsonResponse[query_name], injs[ix]);
break;
case "AQSFunc":
case "aqsfunc":
_result = this.alterFuncPtr(injs[ix], outjs[(outlen-1)]);
break;
default:
break;
}
if(AQS.aqq.setZeroValue[query_name]) {
_result["data"][0]["value"] = "N/A";
_result["data"][0]["left_click"] = {"ability":"false"};
delete AQS.aqq.setZeroValue[query_name];
}
if(AQS.aqq.setZeroValueDist[query_name]) {
for(var _ii = 0; _ii < _result["data"].length; _ii++) {
_result["data"][_ii]["value"] = "0";
}
delete AQS.aqq.setZeroValueDist[query_name];
}
out.push(_result);
}
purge(_result, injs);
return out;
}
this.mapCliOutput = function(injs, xml, index) {
var ix=0, field_name="", mapfrom="", out=[], mapto="", outlen=0, datajs=[], outjs=[];
for(ix=0; ix<injs.length; ix++) {
field_name = injs[ix]["name"];
mapto = injs[ix]["type"];
outjs[outlen++] = {
"name":"",
"result":"",
"type":"",
"data_type":"",
"component_title":"",
"data":[]
};
datajs = {
"label":"",
"value":"",
"formatting":"",
"color":"",
"category":"",
"left_click":{
"ability":false,
"event_type":"",
"event_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
}
var _result = [];
_result = this.alterCliList(mapto, outjs[(outlen-1)],
datajs, xml, injs[ix],index);
out.push(_result);
}
purge(_result, injs);
return out;
}
this.isFieldArrayType = function(obj) {
var flag = false;
if(obj == null || obj["field_list"] == null) {
return flag;
}
if(obj["field_list"]["data_type"] == "field_array") {
flag = true;
}
return flag;
}
this.isFixedSizeArrayType = function(obj) {
var flag = false;
if(obj == null || obj["field_list"] == null) {
return flag;
}
if(obj["field_list"]["data_type"] == "fixed_size_array") {
flag = true;
}
return flag;
}
this.isPercentType = function(obj) {
var flag = false;
if(obj == null || obj["field_list"] == null) {
return flag;
}
if(obj["field_list"]["percent_of"] != null) {
flag = true;
}
return flag;
}
this.getUiDataType = function(data_type, fname, obj, field_agg) {
switch(data_type["type"]) {
case "unsigned_int_8":
case "unsigned_int_16":
case "unsigned_int_32":
case "unsigned_int_64":
if(this.isPercentType(obj) == true) {
return "percent";
} else {
return data_type["type"];
}
case "signed_int_8":
case "signed_int_16":
case "signed_int_32":
case "signed_int_64":
return data_type["type"];
default:
if(field_agg != null) {
switch(field_agg) {
case "none":
case "mapped":
return data_type["type"].toLowerCase();
default:
return "signed_number";
}
}
return data_type["type"].toLowerCase();
}
return "Unknown";
}
this.setLeftClickAddedProperty = function(data_prop, _dptr, target,_obj) {
var _data_cap = data_prop["data_type"], _dev_list = data_prop["dev_list"];
var _fname = data_prop["field_list"], _hashValue = AQS.getHashValue();var aggValue = null;
if(_hashValue != null && (_hashValue == "" || _hashValue.match(/mwips/i))) {
return;
}
if(_dptr["value"] == this.getDefaultUiValueFormat(data_prop)) {
return;
}
if (_obj != undefined &&
(data_prop["field_list"]["count_of_device"] &&
(_obj['datasrc']['list_tab'] ||
_obj['name'].match(/popup/) ||
(_obj['datasrc']['popup_win'])))) {
_dptr["left_click"]["ability"] = false;
return;
} else if(_fname["is_a_statistic"] == true) {
_dptr["left_click"]["ability"] = true;
_dptr["left_click"]["trendable"] =
_data_cap["is_a_stat_trendable"];
if(_obj && _obj.datasrc.not_trendable && _obj.datasrc.not_trendable == "true") {
_dptr["left_click"]["trendable"] = false;
}
if(_dev_list["device_fields"][_fname["field_name"]]) {
if(_dev_list["device_fields"][_fname["field_name"]]["drilldown_dist_by_device_list"]) {
var distByDeviceList =
_dev_list["device_fields"][_fname["field_name"]]["drilldown_dist_by_device_list"];
var distByList = [];
for (var i = 0; i < distByDeviceList.length; i++) {
var distBy = {};
distBy["device_type"] = distByDeviceList[i];
distBy["display_name"] = this.getDeviceTypeDisplayString(distByDeviceList[i]);
distByList.push(distBy);
}
if(target != null && target.match(/single_row_table/)) {
_dptr["left_click"]["use_key_row"] = true;
}
_dptr["left_click"]["distributable"] = {
"ability": true,
"dist_by": distByList,
"is_table": (this.isFieldArrayType(data_prop) || this.isFixedSizeArrayType(data_prop))
}
}
}
}
}
this.filterDrillDownFields = function(groupByFields,obj,device_type) {
if((obj['filter'] == null) || (obj['filter']['filter_list'] == null))
return groupByFields;
for(var i=0;i<obj['filter']['filter_list'].length;i++) {
if((obj['filter']['filter_list'][i]['isDrillDown'] == null) || (obj['filter']['filter_list'][i]['isDrillDown'] != true))
continue;
var matchIdx=-1;
var currDisplayField = this.getDisplayField(obj['filter']['filter_list'][i]['name'],device_type,'mapped');
if((matchIdx = $.inArray(obj['filter']['filter_list'][i]['name'],groupByFields)) > -1 ||
(matchIdx = $.inArray(currDisplayField,groupByFields)) > -1) {
groupByFields.splice(matchIdx,1);
}
}
return groupByFields;
}
this.getNextGroupBy = function(groupBy,deviceType,injs) {
var group_by_data = this.getGroupByDataByField(groupBy,deviceType);
var groupByHash = {},shownFields=[];
if(group_by_data == null)
return "";
for(var i=0;i<group_by_data['fields'].length;i++) {
groupByHash[group_by_data['fields'][i]] = group_by_data['group_by_aggregates'][i];
}
if(injs != null) {
if (injs['datasrc']['filter_group_by'])
injs["filter"]["filter_list"][0]['name'] = injs["datasrc"]['filter_group_by'];
shownFields = this.getDrillDownList(deviceType,injs['filter']['filter_list'],groupBy);
} else
shownFields = group_by_data['fields'];
for(var i=0;i< shownFields.length;i++) {
if(groupByHash[shownFields[i]] == 'count_distinct')
return shownFields[i];
}
return "";
}
this.setFilterForNamedField = function(obj,field_name){
if(obj["ex_key_row_filter"] == undefined)
return null;
var cols = obj["ex_key_row_filter"]['column'];
for (var i=0; i < cols.length ; i++){
if (cols[i].name == field_name)
return {"use_key_row":false,"dtype":cols[i].dtype};
}
return null;
}
this.setCustomDrillDown = function(hashValue, obj, _dptr,injs) {
var comp_name = "";
if(obj == null) {
return comp_name;
}
var table_mode = obj["table_mode"];
var field_name = obj["field_name"], device_type = obj["device_type"];
switch(hashValue) {
case "mwips":
case "":
if(field_name == "mon_bssid" || field_name == "mon_radio_band") {
if(device_type == "mon_bssid") {
table_mode = true;
comp_name = "comp_mwips_aps_info";
} else if(device_type == "mon_sta") {
if(field_name == "mon_bssid") {
table_mode = false;
comp_name = "cont_mwips_aps_info";
} else {
comp_name = "comp_mwips_clients_info";
}
}
} else if(field_name == "wms_event_target") {
table_mode = false;
comp_name = "cont_mwips_aps_info";
} else if(field_name == "mon_sta_count") {
table_mode = false;
comp_name = "cont_mwips_clients_info";
} else if(field_name == "wms_event_count") {
comp_name = "cont_mwips_events_info";
if(device_type == "mon_sta") {
table_mode = false;
}
} else if(field_name == "mon_ap_count") {
comp_name = (table_mode == true ? "comp_mwips_aps_info" : "cont_mwips_aps_info");
} else if(field_name == "probe_count") {
_dptr["left_click"]["ability"]    = false;
_dptr["left_click"]["event_type"] = "";
_dptr["left_click"]["target_id"]  = "";
_dptr["left_click"]["source_id"]  = "";
return;
}
_dptr["column_name"] = field_name;
_dptr["left_click"]["event_type"] = (table_mode == true) ? "updateComponent" : "replaceContainer";
_dptr["left_click"]["target_id"] = (table_mode == true) ? "_this": "1";
_dptr["left_click"]["source_id"] = comp_name;
if(_dptr["left_click"]["use_datasrc"] == null) {
_dptr["left_click"]["use_datasrc"] = true;
}
break;
case "nwpotis":
if(device_type == "network") {
if(field_name == "radio_count_potential_issues" ||
field_name == "sta_count_potential_issues") {
comp_name = (field_name == "radio_count_potential_issues" ? "cont_access_points_radios_potential_issues" : "cont_clients_potential_issues");
_dptr["left_click"] = {
"ability":true,
"event_type":"replaceContainer",
"target_id":"1",
"source_id":comp_name,
"use_datasrc":true
}
}
}
break;
default:
break;
}
return;
}
this.isCustomProcessing = function(ui_prop) {
var formatting = ui_prop != null ? ui_prop["field_list"]["display_props"]["formatting"] : null;
var _flag = false;
if(formatting == null) {
return {"flag":_flag, "ix":-1, "rheader":""};
}
var returned_header = "";
switch(formatting) {
case "custom_processing":
_flag = true;
switch(ui_prop["field_list"]["field_name"]) {
case "wms_event_target":
default:
returned_header = "wms_event_target_type";
break;
}
break;
default:
;
}
return {"flag":_flag, "ix":-1, "rheader":returned_header};
}
this.setCustomProcessing = function(ui_prop, _dptr, row, header, obj) {
var _dprop = ui_prop["field_list"]["display_props"];
var rel_header = obj["rheader"];
if(ui_prop == null || _dprop["formatting"] == null) {
return;
}
var value = "", ix = obj["ix"];
if(ix < 0) {
while(ix < header.length && header[ix] != rel_header) {
ix++;
}
obj["ix"] = ix;
}
if(ix >= header.length) {
return;
}
switch(rel_header) {
case "wms_event_target_type":
default:
if((value = row[ix]) == null) {
return;
}
value = parseInt(value);
switch(value) {
case 0:
case 1:
_dptr["column_name"] = (value == 0) ? "mon_bssid" : "mon_sta_mac_address";
_dptr["left_click"]["ability"]     = true;
_dptr["left_click"]["event_type"]  = "replaceContainer";
_dptr["left_click"]["target_id"]   = "1";
_dptr["left_click"]["source_id"]   = (value == 0) ? "cont_mwips_aps_info" : "cont_mwips_clients_info";
break;
default:
_dptr["left_click"] = {
"ability":false,
"event_type":"",
"event_id":"",
"target_id":"",
"source_id":""
}
break;
}
break;
}
}
this.setLeftClickProperty = function(data_prop, injs, _dptr, table_mode, obj) {
var ix=0, dev_list = data_prop["dev_list"], field_name = data_prop["field_list"]["field_name"];
var wdev_list = dev_list["device_fields"][field_name], basename = "", related_device_type = "";
var datasrc = injs['datasrc'], disp_field = null, hdr_obj = ((obj && obj['hdr_obj']) ? obj["hdr_obj"] : null);
var group_by = ((obj && obj['hdr_obj']) ? obj["group_agg"] : null), dvctype_property = "", group_prop = null;
var nameFields = [], next_group_by = "";
if(this.isGroupByQuery(injs)) {
var groupByDisplayField = "";
groupByDisplayField = this.getDisplayField(datasrc['group_by'],datasrc['device_type'],'mapped');
if(groupByDisplayField == null)
groupByDisplayField = injs['datasrc']['group_by'];
nameFields = [groupByDisplayField];
} else {
nameFields = dev_list['name_fields'];
}
if(typeof(datasrc["no_left_click"]) != "undefined") {
if(typeof(datasrc["no_left_click"]["column"]) == "string") {
if(field_name == datasrc["no_left_click"]["column"]){
return false;
}
} else {
if (datasrc["no_left_click"]["column"].indexOf(field_name) > -1) {
return false;
}
}
}
if(((nameFields instanceof Array) == true) &&
AQS.getHashValue().match(/mwips/i) == null && AQS.getHashValue() != "") {
for(ix=0; ix<nameFields.length; ix++) {
if((nameFields[ix] == data_prop["field_list"]["field_name"]) ||
((hdr_obj != null) && (hdr_obj["relationship"][field_name] != null) &&
(hdr_obj["key_fields"][0] == hdr_obj["relationship"][field_name]["key_field"]))) {
dvctype_property = dev_list["device_type"]+"_property";
basename = this.getBasenameByDeviceType(dvctype_property, injs['name']);
if(basename == "") return;
if(this.isGroupByQuery(injs) && !(injs["datasrc"]["left_click"] && injs["datasrc"]["left_click"]["event_type"])) {
if((next_group_by =
this.getNextGroupBy(injs['datasrc']['group_by'], injs['datasrc']['device_type'], injs)) == "") {
return;
}
}
_dptr["left_click"] = {
"ability"                 : true
, "event_type"            : "openPage"
, "event_id"              : basename
, "target_id"             : basename
, "use_key_row"           : true
, "page_level"            : true
, "not_use_parent_filter" : true
};
if((obj !=null) && (obj['type'] != null))
_dptr['left_click']['type'] = obj['type'];
if(this.isGroupByQuery(injs) && !(injs["datasrc"]["custom_leftclick"] && !injs["datasrc"]["custom_leftclick"]['setGroupBy'])) {
_dptr['left_click']['drill_down_filter'] = true;
_dptr['left_click']['add_disp_string'] = true;
_dptr['left_click']['group_by'] = this.getNextGroupBy(datasrc['group_by'],datasrc['device_type'],injs);
}
return;
}
}
}
if (data_prop["field_list"]["data_type"].match(/_array/) != null) {
_dptr["left_click"] = {
"ability": true,
"event_type": "openBreakDownPopup",
"target_id": "comp_usage_breakdown"
};
}
var aggValue = this.getFieldGroupAggValue(injs,group_by, field_name);
if(data_prop["field_list"]["count_of_device"] || (aggValue == "count_distinct")) {
if (datasrc['no_count_links'] && datasrc['no_count_links'] == 'true')
return;
basename = this.getBasenameByDeviceType(data_prop["field_list"]["count_of_device"]);
if(AQS.getHashValue() != null && (AQS.getHashValue().match(/mwips/i)) || AQS.getHashValue() == "") {
_dptr["left_click"] = {
"ability":true,
"event_type":"replaceContainer",
"target_id":"_this",
"source_id":"cont_mwips_clients_info",
"not_use_parent_filter":true,
"use_key_row":true
};
this.setCustomDrillDown(AQS.getHashValue(), {
"field_name": field_name,
"device_type":dev_list["device_type"],
"table_mode":table_mode
}, _dptr);
if(_dptr["left_click"]["use_key_row"] == true) {
_dptr["column_name"] = dev_list["key_field"];
}
} else {
_dptr["left_click"] = {
"ability"                 : true
, "event_type"            : "openPage"
, "event_id"              : basename
, "target_id"             : basename
, "use_key_row"           : true
, "page_level"            : true
, "not_use_parent_filter" : true
};
if(this.isGroupByQuery(injs)) {
_dptr['left_click']['drill_down_filter'] = true;
_dptr['left_click']['add_disp_string']   = true;
_dptr['left_click']['group_by']          = _dptr['field_name'];
}
this.setCustomDrillDown(AQS.getHashValue(), {
"field_name": field_name,
"device_type":dev_list["device_type"],
"table_mode":table_mode
}, _dptr);
}
return;
}
if((this.isGroupByQuery(injs) == false) && wdev_list && wdev_list["value_derivation"] &&
wdev_list["value_derivation"]["simple_value_derived_from_related_device"]) {
related_device_type = wdev_list["value_derivation"]["simple_value_derived_from_related_device"]["related_device"];
var related_dev_list = this.devList[related_device_type];
var name_fields_fl = false; var mod_named_field_filter = [];var use_key_row = true;
if(related_dev_list["name_fields"]) {
for(ix=0; ix<related_dev_list["name_fields"].length; ix++) {
if(related_dev_list["name_fields"][ix] == field_name) {
name_fields_fl = true;
basename = this.getBasenameByDeviceType(related_device_type+"_property",injs['name']);
if(basename == "") return;
mod_named_field_filter = this.setFilterForNamedField(injs["datasrc"],field_name);
if (mod_named_field_filter)
_dptr["left_click"]["dtype"] = mod_named_field_filter['dtype'];
_dptr["left_click"]["ability"] = true;
_dptr["left_click"]["event_type"] = "openPage";
_dptr["left_click"]["event_id"] = basename;
_dptr["left_click"]["target_id"] = basename;
_dptr["left_click"]["use_key_row"] = (mod_named_field_filter)?mod_named_field_filter["use_key_row"]:use_key_row;
_dptr["left_click"]["not_use_parent_filter"] = true;
this.setCustomDrillDown(AQS.getHashValue(), {
"field_name": field_name,
"device_type": dev_list["device_type"],
"table_mode": table_mode
}, _dptr);
}
}
}
}
if (datasrc["query_type"] == "distribution"
&& data_prop["field_list"]["data_type"].match(/_array/) == null) {
basename = this.getBasenameByDeviceType(datasrc["device_type"]);
_dptr["left_click"]["ability"] = true;
_dptr["left_click"]["event_type"] = "openPage";
_dptr["left_click"]["event_id"] = basename;
_dptr["left_click"]["target_id"] = basename;
_dptr["left_click"]["use_key_row"] = false;
}
if(datasrc["custom_drilldown"] != null && eval(datasrc["custom_drilldown"]["link"]) == true) {
if(datasrc["custom_drilldown"]["field"] && !datasrc["custom_drilldown"]["field"].length) {
datasrc["custom_drilldown"]["field"] = [datasrc["custom_drilldown"]["field"]];
}
if (datasrc["custom_drilldown"]["field"]) {
var dd_length = datasrc["custom_drilldown"]["field"].length;
var dd_obj = {};
for(var dd_ix = 0; dd_ix < dd_length; dd_ix++) {
if( datasrc["custom_drilldown"]["field"][dd_ix]["name"] != field_name)
continue;
dd_obj =  datasrc["custom_drilldown"]["field"][dd_ix];
_dptr["left_click"] = {
"ability":true,
"event_type"    : dd_obj["type"],
"event_id"      : dd_obj["target_id"],
"target_id"     : dd_obj["target_id"],
"use_key_row": false
};
if(dd_obj["highlighting_color"] && dd_obj["highlighting_color"] !="") {
_dptr.highlighting = true;
_dptr.highlight_color = dd_obj["highlighting_color"];
}
if(dd_obj["centerScreen"] && dd_obj["centerScreen"] == "true") {
_dptr["left_click"]["centerScreen"] = true;
}
break;
}
} else {
_dptr["left_click"] = {
"ability":true,
"event_type":datasrc["custom_drilldown"]["type"],
"event_id":datasrc["custom_drilldown"]["target_id"],
"target_id":datasrc["custom_drilldown"]["target_id"],
"use_key_row": false
};
}
}
return;
}
this.setPaginationProperty = function(pagination_info, _dptr) {
if(pagination_info != null) {
if(_dptr["pagination"] == null) {
_dptr["pagination"] = [];
}
_dptr["pagination"] = clone(pagination_info);
}
}
this.getUiDataValue = function(data, details, type) {
if(type == null || type != "distribution" || data == null || data.length == 0) {
return 0;
} else {
var ix = "";
for(ix in data) {
if(data[ix]["value"] == details["value"]) {
return data[ix]["count"];
}
}
}
return 0;
}
}
ArubaUIService.prototype.getChartYmin = function(disp_prop){
var ymin = 0;
if(disp_prop["histogram_details"] && disp_prop["histogram_details"]["query_params"]) {
if(disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]] && disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]]["start_range"]) {
ymin = disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]]["start_range"];
}
}
return ymin;
}
ArubaUIService.prototype.getChartYmax = function(disp_prop){
var ymax = null;
if(disp_prop["histogram_details"] && disp_prop["histogram_details"]["query_params"]) {
if(disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]] && disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]]["start_range"]) {
var qp = disp_prop["histogram_details"]["query_params"][disp_prop["histogram_details"]["query_params"]["bucket_type"]];
ymax = qp["start_range"] + (qp["num_buckets"] * qp["increments"]);
}
}
return ymax;
}
var ArubaUI = new ArubaUIService(ArubaDataModel);
function arubaQuery(arubaDataModel, arubaUI) {
this._ID        = "arubaQuery";
this.data_model = arubaDataModel;
this.ui_svc     = arubaUI;
this.comp_name_field_added = {};
this.parseListResponse = function(nd) {
try {
var _i=0, _tmp=nd.firstChild, _rslt={"header":[], "row":[],"total_rows_aggregate":[],"filtered_rows_aggregate":[]}, _tmpc=null, _re=[];
var _hdr_val="";
while(_tmp) {
_hdr_val="";
if(_tmp.nodeType == 1) {
if(_tmp.tagName == "header") {
_i=0;
_tmpc = _tmp.firstChild;
while(_tmpc) {
if(_tmpc.nodeType == 1) {
_rslt["header"].push(WebUtil.decodeUiValue(this.getNodeValue(_tmpc)));
}
_tmpc = _tmpc.nextSibling;
}
} else if(_tmp.tagName == "pagination") {
_i = 0, _tmpc = _tmp.firstChild;
if(_rslt["pagination"] == null) {
_rslt["pagination"] = [];
}
while(_tmpc) {
if(_tmpc.nodeType == 1) {
if(_rslt["pagination"][_tmpc.tagName] == null) {
_rslt["pagination"][_tmpc.tagName] = WebUtil.decodeUiValue(this.getNodeValue(_tmpc));
}
}
}
} else if(_tmp.tagName == "rows") {
_i=0; _tmpc = _tmp.firstChild;
var _tmpre=null;
while(_tmpc) {
if(_tmpc.nodeType == 1) {
_re = new Array();
_tmpre = _tmpc.firstChild;
while(_tmpre) {
if(_tmpre.nodeType == 1) {
_re.push(WebUtil.decodeUiValue(this.getNodeValue(_tmpre)));
}
_tmpre = _tmpre.nextSibling;
}
_rslt["row"].push(_re);
}
_tmpc = _tmpc.nextSibling;
}
} else if(_tmp.tagName == "total_rows_aggregate_row") {
_tmpre = _tmp.firstChild;
_re = [];
while(_tmpre) {
if(_tmpre.nodeType == 1) {
_re.push(WebUtil.decodeUiValue(this.getNodeValue(_tmpre)));
}
_tmpre = _tmpre.nextSibling;
}
_rslt["total_rows_aggregate"] = _re;
} else if(_tmp.tagName == "filtered_rows_aggregate_row") {
_tmpre = _tmp.firstChild;
_re = [];
while(_tmpre) {
if(_tmpre.nodeType == 1) {
_re.push(WebUtil.decodeUiValue(this.getNodeValue(_tmpre)));
}
_tmpre = _tmpre.nextSibling;
}
_rslt["filtered_rows_aggregate"] = _re;
} else if(_tmp.tagName == "total_row_count") {
_rslt["total_row_count"] = WebUtil.decodeUiValue(this.getNodeValue(_tmp));
} else if(_tmp.tagName == "filtered_row_count") {
_rslt["filtered_row_count"] = WebUtil.decodeUiValue(this.getNodeValue(_tmp));
}
}
_tmp = _tmp.nextSibling;
}
return _rslt;
} catch(e) {
alert("parseListResponse() :: "+e);
}
}
this.parseDistResponse = function(nd, tags) {
try {
var _i=0, _data=[], _vm=null;
for(_i=0; _i<tags.length; _i++) {
_vm = nd.getElementsByTagName(tags[_i])[0];
switch(tags[_i]) {
case "column_name":
case "dist_by_field":
_data[tags[_i]] = _vm.firstChild.nodeValue;
break;
case "rows":
case "entries":
var _ix=0, _wnd=null, _points=[], point=WebUtil.getChildNodes(_vm);
for(_ix=0; _ix<point.length; _ix++) {
_wnd = point[_ix].firstChild;
var _point = [];
while(_wnd) {
if(_wnd.nodeType == 1) {
_point[_wnd.tagName] = WebUtil.decodeUiValue(this.getNodeValue(_wnd));
}
_wnd = _wnd.nextSibling;
}
_points.push(_point);
}
break;
default:
}
}
} catch(e) {
alert("parseResponse() :: "+e);
}
return {"data":_points};
}
this.parseTrendResponse = function(nd, tags) {
try {
var _i=0, _snapshot=0, _inst="___network___", _vm=null;
var _pcol = [], _iix=0, _first_instance = "___network___", _points=[], _pinst=[];
var _cnd = nd.firstChild;
while(_cnd) {
if(_cnd.nodeType == 1) {
switch(_cnd.nodeName) {
case "instance_fields":
var _ix=0, _wnd=null, _inst_fields=[], header=WebUtil.getChildNodes(_cnd);
for(_ix=0; _ix<header.length; _ix++) {
_inst_fields[_inst_fields.length] = WebUtil.decodeUiValue(this.getNodeValue(header[_ix]));
}
break;
case "trend_fields":
var _ix=0, _wnd=null, _headers=[], header=WebUtil.getChildNodes(_cnd);
for(_ix=0; _ix<header.length; _ix++) {
_headers[_headers.length] = WebUtil.decodeUiValue(this.getNodeValue(header[_ix]));
}
break;
case "latest_snapshot_time":
_snapshot = WebUtil.decodeUiValue(this.getNodeValue(_cnd));
break;
case "instance_values":
var _ix = 0, _value = _cnd.getElementsByTagName("value");
var _inst_values = [];
for(; _ix<_value.length; _ix++) {
_inst = WebUtil.decodeUiValue(this.getNodeValue(_value[_ix]));
_inst_values[_inst_values.length] = _inst;
}
_inst = _inst_values.join(" ");
_pinst[_inst] = _inst_values;
if(_first_instance == "___network___") {
_first_instance = _inst;
}
break;
case "trend_values":
var point=WebUtil.getChildNodes(_cnd);
_points = [];
for(_ix=0; _ix<point.length; _ix++) {
_wnd = point[_ix].firstChild;
var _point = [];
while(_wnd) {
if(_wnd.nodeType == 1) {
_point[_point.length] = WebUtil.decodeUiValue(this.getNodeValue(_wnd));
}
_wnd = _wnd.nextSibling;
}
_points.push(_point);
}
_pcol[_inst] = _points;
break;
}
}
_cnd = _cnd.nextSibling;
}
} catch(e) {
alert("parseTrendResponse() :: "+e);
}
return {"header":_headers, "inst_fields":_inst_fields,
"inst_values":_pinst, "timestamp":_snapshot, "data":_pcol,
"first_inst":_first_instance};
}
this.parseHistogramResponse = function(nd) {
if(nd == null) {
return {"data":{}};
}
var _rslt = {
"field":"",
"bucket_spec":([]),
"below_range_bucket_present":false,
"above_range_bucket_present":false,
"invalid_value_bucket_present":false,
"values":[]
};
var _tmpc=null, _tmp = nd.firstChild;
while(_tmp) {
if(_tmp.nodeType == 1) {
if(_tmp.tagName == "field") {
_rslt[_tmp.tagName] = WebUtil.decodeUiValue(this.getNodeValue(_tmp));
} else if(_tmp.tagName == "bucket_spec") {
_tmpc = _tmp.firstChild;
while(_tmpc) {
if(_tmpc.nodeType == 1) {
_rslt[_tmp.tagName][_tmpc.tagName] = WebUtil.decodeUiValue(this.getNodeValue(_tmpc));
}
_tmpc = _tmpc.nextSibling;
}
} else if(_tmp.tagName == "below_range_bucket_present") {
_rslt[_tmp.tagName] = this.getNodeValue(_tmp).toLowerCase() === 'true' ? true : false;
} else if(_tmp.tagName == "above_range_bucket_present") {
_rslt[_tmp.tagName] = this.getNodeValue(_tmp).toLowerCase() === 'true' ? true : false;
} else if(_tmp.tagName == "invalid_value_bucket_present") {
_rslt[_tmp.tagName] = this.getNodeValue(_tmp).toLowerCase() === 'true' ? true : false;
} else if(_tmp.tagName == "values") {
_tmpc = _tmp.firstChild;
while(_tmpc) {
if(_tmpc.nodeType == 1) {
_rslt[_tmp.tagName].push(WebUtil.decodeUiValue(this.getNodeValue(_tmpc)));
}
_tmpc = _tmpc.nextSibling;
}
}
}
_tmp = _tmp.nextSibling;
}
return _rslt;
}
this.parseXmlQueryOutput = function(xmlnd, is_func_ptr) {
var _root_node=null, _res_nodes=null, _resp_nodes=null, _working_node=null;
var _i=0, _res={}, _tmp=[], _itags=[], _func_ptr = is_func_ptr || false;
var dmNodes = {
"qname":true,
"type":true,
"result":true,
"status_msg":true
};
if(_func_ptr == true) {
var _qname = xmlnd['name'], _qtype = xmlnd['datasrc']['query_type'];
_res = [];
_res[_qname] = {"type":_qtype};
return {"flag":true, "data":_res};
} else if(xmlnd == null) {
return {"flag":false, "reason":"input XML node is NULL"};
} else if(WebUtil.isError(xmlnd) == "not logged on") {
alert("Session is invalid");
window.location.reload(true);
} else if((_root_node = xmlnd.getElementsByTagName("aruba_query_response")[0]) == null) {
return {"flag":false, "reason":"Invalid XML data"};
} else if((_res_nodes = _root_node.getElementsByTagName("response")).length == 0) {
return {"flag":false, "reason":"Invalid XML response"};
} else if(_res_nodes.length > 0) {
var _tmpfl = true;
for(_i=0; _i<_res_nodes.length; _i++) {
var __tmp_result = _res_nodes[_i].getElementsByTagName("result")[0];
var __res_node_value = __tmp_result ? this.getNodeValue(__tmp_result) : false;
_tmpfl = _tmpfl && (__res_node_value.toLowerCase() == "success");
}
if(_tmpfl == false) {
return {"flag":false, "reason":"Query returns failure"};
}
}
_resp_nodes = _root_node.firstChild;
while(_resp_nodes) {
if(_resp_nodes.nodeType == 1) {
_working_node = _resp_nodes.firstChild;
_tmp = {};
while(_working_node) {
if(_working_node.nodeType == 1) {
if(dmNodes[_working_node.tagName]) {
_tmp[_working_node.tagName] = this.getNodeValue(_working_node);
} else {
switch(_tmp["type"]) {
case "LIST":
case "list":
_tmp[_working_node.tagName] =
this.parseListResponse(_working_node);
break;
case "TREND":
case "trend":
var itags=["instance_fields", "trend_fields",
"latest_snapshot_time", "instance_values", "trend_values"];
_tmp[_working_node.tagName] =
this.parseTrendResponse(_working_node, itags);
break;
case "DISTRIBUTION":
case "distribution":
var itags=["dist_by_field", "entries"];
_tmp[_working_node.tagName] =
this.parseDistResponse(_working_node, itags);
break;
case "HISTOGRAM":
case "histogram":
_tmp[_working_node.tagName] =
this.parseHistogramResponse(_working_node);
break;
default:
}
}
}
_working_node = _working_node.nextSibling;
}
_res[_tmp["qname"]] = _tmp;
}
_resp_nodes = _resp_nodes.nextSibling;
}
return {"flag":true, "data":_res};
}
this.getValueFromRowKey = function(data, idx) {
if(data == null || !(data instanceof Array) || idx == null || idx < 0) {
return "error.value.1";
}
var rslt = [], ridx = 0;
for(ridx=0; ridx < data.length; ridx++) {
var tmp = data[ridx].split(" ");
rslt[ridx] = (tmp[idx] ? tmp[idx] : "error.value."+ridx);
}
return rslt;
}
this.buildActionCommand = function(obj, cfg_enum) {
var _ix = 0, _pcmd = "", _cmd = "", _ecmd = "", cmd = [];
switch(cfg_enum) {
case 1:
_pcmd = ["wms ap <row_id> mode <mode>"];
if(eval(obj["clear"])) {
_pcmd = ["wms ap <row_id>"];
} else if(obj["classification"] != -1 || obj["classification"] != "undefined") {
_pcmd = ["wms ap <row_id> mode <mode> <classification>"];
}
obj["row_id"] = this.getValueFromRowKey(obj["row_id"], 0);
break;
case 2:
_pcmd = ["wms client <row_id> mode <mode>"];
if(eval(obj["clear"])) {
_pcmd = ["wms client <row_id>"];
}
obj["row_id"] = this.getValueFromRowKey(obj["row_id"], 0);
break;
case 3:
_pcmd = ["wms event database-id <row_id>"];
break;
default:
;
}
for(_ix=0; _ix<obj["row_id"].length; _ix++) {
var nobj = [], _key = "";
for(_key in obj) {
if(_key != "row_id") {
nobj[_key] = obj[_key];
} else {
nobj["row_id"] = obj[_key][_ix];
}
}
if((_cmd  = WebUtil.generateCmd(_pcmd, nobj)) != "") {
_ecmd += "exit $ ";
_ecmd += (eval(obj["clear"]) ? "clear " : "");
_ecmd += _cmd;
}
if(_ecmd.length > 0) {
cmd.push(_ecmd);
_ecmd = "";
}
}
return cmd;
}
this.doQuery = function(data) {
var _ix=0, rslt=[], _temp=null, _ui_prop=null, _query=null;
var _tagAttr = {
"xmlns:xsi":"http://www.w3.org/2001/XMLSchema-instance",
"xsi:noNamespaceSchemaLocation":"/screens/monxml/monitoring_schema.xsd"
};
this.query = this.getTagStr("aruba_queries", null, _tagAttr);
for(_ix=0; _ix<data.length; _ix++) {
if(typeof(data[_ix]) == "string")
continue;
if (AQS.isAQSFuncPointer(data[_ix])){
AQS.AQSfuncQuery[data[_ix]['name']]=data[_ix];
continue;
}
_query   = this.constructQuery(data[_ix]);
this.query += this.getTagStr("query");
this.query += _query;
this.query += this.getTagStr("query", true);
rslt.push({"tpl":_temp, "prop":_ui_prop, "query":_query});
}
this.query += this.getTagStr("aruba_queries", true);
return this.query;
}
this.applyCliParamsFromFilter = function(data) {
var _param = "", _ix = 0, _cli = data["datasrc"]["cli"], _filter = data["filter"];
for(_ix=0; _ix<_filter["filter_list"].length; _ix++) {
switch(_cli) {
case "show alarms":
if(_filter["filter_list"][_ix]["name"] == "slot_number") {
_param += (_param.length > 0 ? " " : "");
_param += "member \""+_filter["filter_list"][_ix]["value"]+"\"";
}
break;
default:
break;
}
}
return _param;
}
this.doCli = function(obj, odata) {
var _ix = 0, _clis = [], _f;
for(_ix=0; _ix<obj.length; _ix++) {
if((typeof(obj[_ix]) == "string") || (obj[_ix]["datasrc"]["cli"] == null) ) continue;
var _exec_cli = obj[_ix]["datasrc"]["cli"];
var _param = this.applyCliParamsFromFilter(obj[_ix]);
if(_param.length > 0) {
_exec_cli += " " + _param;
}
_clis.push({"qname":obj[_ix]["qname"], "cli":_exec_cli,
"filter":(odata != null ? odata[_ix]["filter"] : []),
"pagination":(obj[_ix]['pagination'])?obj[_ix]['pagination']:[]
});
}
return _clis;
}
this.insertQualitativeFields = function(total_cols, injs) {
var _idx=0, _q_cols = [], dev_type = injs["datasrc"]["device_type"], _q_col = "";
for(_idx=0; _idx<total_cols.length; _idx++) {
if((_q_col = this.ui_svc.getFieldQualitativeFields(dev_type, total_cols[_idx])) == null) {
continue;
}
_q_cols.push(_q_col);
}
if(_q_cols.length > 0) {
total_cols = total_cols.concat(_q_cols);
}
return total_cols;
}
this.setListQueryColumnFilters = function(_q, obj) {
var _col_filter_tpl = {
"column_name":"",
"filter":[]
}
if(obj["datasrc"]["column_filter"] == null) {
return;
}
_q["list_query"]["column_filters"] = {"column_filter_entry":null};
var _col_filter = obj["datasrc"]["column_filter"];
var _tmp_cfilter = {
"column_name":_col_filter["column_name"]
}
if((_col_filter["filter"] instanceof Array) == false) {
var _tmp_filters = [];
_tmp_filters.push(_col_filter["filter"]);
this.ui_svc.initFilterObject(_col_filter);
_col_filter["filter"]["filter_list"] = clone(_tmp_filters);
}
_q["list_query"]["column_filters"]["column_filter_entry"] = _tmp_cfilter;
this.setFilterQuery("column_filter_entry", _q, _col_filter, true);
return;
}
this.setTrendingFieldsQuery = function(_q, obj) {
if(_q == null || obj == null) {
return;
}
var _key = "trend_query";
_q[_key] = {
"device_type":obj["datasrc"]["device_type"]
}
if(obj["datasrc"]["device_type"] != "network" && obj["datasrc"]["device_type"] != "system" && obj["datasrc"]["device_type"] != "hwmon_sys_info" && obj["datasrc"]["device_type"] != "controller_ip" && obj["datasrc"]["device_type"] != "licensing_info" && obj["datasrc"]["device_type"] != "hwmon_sensor_stats" && obj["datasrc"]["device_type"] != "hwmon_sensor_descs" && obj["datasrc"]["device_type"] != "controller_info") {
for(var _i in obj["filter"]["filter_list"]) {
if(obj["filter"]["filter_list"][_i]["name"] == null) continue;
var filter = obj["filter"]["filter_list"][_i];
var key_field = this.ui_svc.getKeyFields(filter["name"], obj['datasrc']["device_type"]);
if(obj["type"] == "2d_line" || obj["type"] == "area_chart" || obj["type"] == "area_ns_chart") {
if(filter["sort_by"] == null) {
_q[_key]["instance"] = "<![CDATA["+filter["value"]+"]]>";
if(filter["name"] == key_field) {
break;
}
}
} else {
if(filter["dtype"] == obj["datasrc"]["device_type"] && filter["name"] == key_field
&& filter["operator"].toLowerCase() == "equals") {
_q[_key]["instance"] = "<![CDATA["+filter["value"]+"]]>";
}
}
}
}
if(obj["datasrc"]["instance"] != null) {
_q[_key]["instance"] = "<![CDATA["+obj["datasrc"]["instance"]+"]]>";
}
switch(obj["type"]) {
case "single_row_table":
case "single_row_table_pagination":
if(obj["datasrc"]["columns"]["column"]) {
for(var _it=0; _it<obj["datasrc"]["columns"]["column"].length; _it++) {
if(obj["datasrc"]["columns"]["column"][_it] == "time") {
break;
}
}
if(_it < obj["datasrc"]["columns"]["column"].length) {
obj["datasrc"]["columns"]["column"].splice(_it, 1);
}
}
_q[_key]["trending_fields"] = obj["datasrc"]["columns"]["column"].join(" ");
break;
case "2d_line":
case "area_chart":
case "area_ns_chart":
_q[_key]["trending_fields"] = obj["datasrc"]["field_name"];
break;
}
}
this.setListQueryColumns = function(_q, obj, is_rdev) {
var deviceType = obj["datasrc"]["device_type"], _req_cols = [];
var _excl_list = obj["datasrc"]["excluded_columns"] ? obj["datasrc"]["excluded_columns"]["field"].split(" ") : [];
var _name_fields = this.ui_svc.getNameFields(deviceType, null, true, _excl_list);
var nameFields = deviceType != "network" && deviceType != "system" &&  deviceType != "hwmon_sys_info" && deviceType != "controller_ip" && deviceType != "licensing_info" && deviceType != "hwmon_sensor_stats" && deviceType != "hwmon_sensor_descs" && deviceType != "controller_info"? _name_fields.join(",") : "";
var _total_cols = [], group_by_data = null, _assoc_filter = this.ui_svc.makeDrillDownHashTable(obj);
if(this.ui_svc.isGroupByQuery(obj) == true) {
group_by_data = this.ui_svc.getGroupByDataByField(obj["datasrc"]["group_by"],
deviceType, (obj["filter"]["filter_list"] || null),obj);
}
if(obj["datasrc"]["columns"] == null || obj["datasrc"]["columns"]["column"].length == 0) {
var _total_cols = [];
if(this.ui_svc.isGroupByQuery(obj) == true) {
var idx = 0, group_by_field = "", disp_group_by_field = "";
for(idx=0; idx<group_by_data["fields"].length; idx++) {
group_by_field = group_by_data["fields"][idx];
if(_assoc_filter[group_by_field] != null) {
if((disp_group_by_field = this.ui_svc.getDisplayField(group_by_field,
deviceType, 'mapped')) != null) {
_assoc_filter[disp_group_by_field] = true;
}
continue;
}
_total_cols.push(group_by_field);
if((disp_group_by_field = this.ui_svc.getDisplayField(group_by_field,
deviceType, group_by_data["group_by_aggregates"][idx])) != null) {
_total_cols.push(disp_group_by_field);
}
}
} else {
var _dev_list_obj = this.ui_svc.devList[obj["datasrc"]["device_type"]];
var _view_name = null;
if(obj["datasrc"]["list_tab"] && obj["datasrc"]["list_tab"] == true) {
_view_name = "list_tab_cols";
} else {
_view_name = obj["datasrc"]["view"] || null;
}
var _category = this.ui_svc.getFieldnameByView(deviceType, _view_name);
if((_view_name == null || _view_name == "list_tab_cols") && nameFields.length > 0) {
_total_cols = _name_fields;
}
_total_cols = _total_cols.concat(_category["fields"]);
}
} else {
for(_i in obj["datasrc"]["columns"]) {
if(this.ui_svc.isGroupByQuery(obj) == true) {
_total_cols = _total_cols.concat(obj["datasrc"]["columns"][_i]);
_q["list_query"]["requested_columns"] = _total_cols.join(" ");
break;
}
if(obj["datasrc"]["columns"][_i].length > 0) {
_req_cols = obj["datasrc"]["columns"][_i];
if(nameFields.length > 0 && !obj["datasrc"]["excluded_name_field"]) {
var _ni=0, _ri=0, reqColsList = _req_cols.join(",");
for(_ni=0; _ni<_name_fields.length; _ni++) {
if(WebUtil.in_array(_name_fields[_ni], reqColsList) ) {
for(_ri=0; _ri<_req_cols.length; _ri++) {
if(_req_cols[_ri] == _name_fields[_ni]) {
_req_cols.splice(_ri, 1);
reqColsList = _req_cols.join(",");
break;
}
}
}
}
_total_cols = _name_fields;
}
_total_cols = _total_cols.concat(obj["datasrc"]["columns"][_i]);
}
}
}
_total_cols = this.insertQualitativeFields(_total_cols, obj);
if (obj.datasrc && obj.datasrc.custom_leftclick) {
var field = [];
if (obj.datasrc.custom_leftclick.field) {
field = obj.datasrc.custom_leftclick.field;
} else {
field.push ( obj.datasrc.custom_leftclick );
}
for (var i=0; i<field.length; i++) {
var filter_by_field = field[i].filter_by_field;
if (filter_by_field!=null && $.inArray( filter_by_field, _total_cols ) == -1) {
_total_cols.push( filter_by_field );
if (!this.comp_name_field_added[obj.name]) {
this.comp_name_field_added[obj.name] = [];
}
if ( this.comp_name_field_added[obj.name] && $.inArray( filter_by_field, this.comp_name_field_added[obj.name] ) == -1 ) {
this.comp_name_field_added[obj.name].push( filter_by_field );
}
}
}
}
_q["list_query"]["requested_columns"] = _total_cols.join(" ");
if (deviceType == "network" || deviceType == "system" ||  deviceType == "hwmon_sys_info" ||  deviceType == "controller_ip" || deviceType == "licensing_info" || deviceType == "hwmon_sensor_stats" || deviceType == "hwmon_sensor_descs" || deviceType == "controller_info") {
return;
} else if(this.ui_svc.isGroupByQuery(obj) == true) {
var key_group_by_field = obj['datasrc']['group_by'];
if(key_group_by_field == "custom") {
key_group_by_field = group_by_data["group_by_field"];
}
var disp_key_group_by_field = this.ui_svc.getDisplayField(key_group_by_field,
deviceType, "none");
if(WebUtil.in_array(key_group_by_field, _q["list_query"]["requested_columns"], " ") == false) {
_q["list_query"]["requested_columns"] += " " + key_group_by_field;
if(disp_key_group_by_field != null) {
_q["list_query"]["requested_columns"] += " " + disp_key_group_by_field;
}
obj["datasrc"]["inserted_fields"]["group_by"] = true;
}
return;
}
var key_field = this.ui_svc.getObjectPropertySheetFilter(obj["datasrc"]["device_type"]);
if(WebUtil.in_array(key_field["key_field"], _q["list_query"]["requested_columns"], " ") == false && !obj["datasrc"]["excluded_key_field"]) {
_q["list_query"]["requested_columns"] += " " + key_field["key_field"];
obj["datasrc"]['inserted_fields']["key"] = key_field['key_field'];
}
if(is_rdev) {
key_field = this.ui_svc.getObjectPropertySheetFilter(obj["datasrc"]["related_to_device_type"]);
if(WebUtil.in_array(key_field["key_field"], _q["list_query"]["requested_columns"], " ") == false) {
_q["list_query"]["requested_columns"] += " " + key_field["key_field"];
obj["datasrc"]['inserted_fields']["related_key"] = key_field['key_field'];
}
}
return;
}
this.setSortQuery = function(id, _q, obj) {
if(obj["datasrc"]["device_type"] == "network" || obj["datasrc"]["device_type"] == "system" || obj["datasrc"]["device_type"] == "hwmon_sys_info" ||  obj["datasrc"]["device_type"] == "controller_ip" || obj["datasrc"]["device_type"] == "licensing_info" || obj["datasrc"]["device_type"] == "hwmon_sensor_stats" || obj["datasrc"]["device_type"] == "hwmon_sensor_descs" || obj["datasrc"]["device_type"] == "controller_info") {
return;
} else if(this.ui_svc.isGroupByQuery(obj) == true) {
}
var _tmp_sort_by = {"name":"", "sort_by":"default"}, _ui_prop = [];
if((_tmp_sort_by = this.ui_svc.getSortFromFilter(obj)) != null) {
obj["datasrc"]["sort_col_by"] = _tmp_sort_by["name"];
obj['datasrc']['sort_col_order'] = _tmp_sort_by['sort_by'];
} else if(obj["datasrc"]["sort_col_by"] != null) {
} else {
if(this.ui_svc.isGroupByQuery(obj) == true) {
obj['datasrc']['sort_col_by'] = obj['datasrc']['group_by'].split(" ")[0];
obj['datasrc']['sort_col_order'] = "default";
} else {
_ui_prop = this.ui_svc.getObjectPropertySheetFilter(obj["datasrc"]["device_type"]);
obj["datasrc"]["sort_col_by"] = _ui_prop["key_field"];
obj["datasrc"]["sort_col_order"] = 'default';
}
}
if(_q[id]["sort_by_field"] == null || _q[id]["sort_order"] == null) {
_q[id]["sort_by_field"] = ""
_q[id]["sort_order"] = ""
}
_q[id]["sort_by_field"] = obj["datasrc"]["sort_col_by"];
if((obj['datasrc']['sort_col_order'] == null) || (obj['datasrc']['sort_col_order'] == "default")) {
_ui_prop = this.ui_svc.getUiProperty(obj["datasrc"]["sort_col_by"], obj["datasrc"]["device_type"]);
try {
_q[id]["sort_order"] = _ui_prop["data_type"]["default_sort_order"];
} catch(e) {
_q[id]["sort_order"] = "asc";
}
} else {
_q[id]["sort_order"] = obj['datasrc']['sort_col_order'];
}
return;
}
this.isValidFilterObj = function(filter) {
if(filter == null) {
return false;
} else if(filter["value"] == null || filter["value"] == -1 ||
filter["value"].toString().length == 0) {
return false;
} else if(filter["name"] == null || filter["name"] == "") {
return false;
}
return true;
}
this.buildFilterQueryObj = function(id, obj, data) {
var ix = 0, _ui_prop = [], filter_entry = {
"filter_item_entry":{
"field_name":"",
"comp_operator":"",
"value":""
}
};
var _is_filter_by_key = data["_is_filter_by_key"];
var filter_rdev_entry = {
"filter_item_entry":{
"related_device":"",
"field_name":"",
"comp_operator":"",
"value":""
}
};
var _q = data["_q"];
var _flist = obj["filter"]["filter_list"], _fprop = obj["filter"]["filter_prop"];
var _cw_ptr = (data["is_cf"]) ? _q["list_query"]["column_filters"][id] : _q;
for(ix=0; ix<_flist.length; ix++) {
if(data.datasrc && data.datasrc.no_parent_filter &&  eval(data.datasrc.no_parent_filter) && _flist[ix]["apply_filter_to_containers"]) {
continue;
}
if( data.datasrc && data["datasrc"]["accept_filters"] && data["datasrc"]["accept_filters"].indexOf(_flist[ix]["name"]) == -1 ) {
continue;
}
if(this.isValidFilterObj(_flist[ix]) == false) {
continue;
}
if(data.datasrc && data["datasrc"]["remove_filter"]) {
var remove_filter_array = data["datasrc"]["remove_filter"].split(" ");
var rf_found = false;
for(rf_i = 0; rf_i < remove_filter_array.length; rf_i++) {
if(remove_filter_array[rf_i] == _flist[ix]["name"])
rf_found = true;
}
if(rf_found) continue;
}
if(_is_filter_by_key == true &&
!this.ui_svc.isKeyFilter(_flist[ix]["dtype"], _flist[ix]["name"])) {
continue;
}
if(_cw_ptr["filter"] == null) {
_cw_ptr["filter"] = {
"global_operator":"and",
"filter_list":[]
};
}
if(obj["datasrc"] && obj["datasrc"]["filters"] != null &&
obj["datasrc"]["filters"]["global_operator"]) {
_cw_ptr["filter"]["global_operator"] = obj["datasrc"]["filters"]["global_operator"];
} else if(obj["filter"] != null && obj["filter"]["filter_prop"] != null) {
_cw_ptr["filter"]["global_operator"] = obj["filter"]["filter_prop"]["operator"];
}
var _dev_type = data["datasrc"], xx = 0, _set_dev_type = null;
var _filter_dev_type = this.ui_svc.getDeviceTypeByFieldName(_flist[ix]["name"]);
_set_dev_type = ((id == "column_filter_entry")
|| (_flist[ix]["dtype"] != null &&
_flist[ix]["dtype"] != _q[id]["device_type"])
|| (_flist[ix]["dtype"] == null &&
_dev_type["device_type"] != _filter_dev_type)
? true : false);
if(obj["datasrc"] && obj["datasrc"]["remove_related_device_in_filter"] && obj["datasrc"]["remove_related_device_in_filter"] == "true" )
_set_dev_type = false;
if(_set_dev_type == true && data["is_cf"] == false && _flist[ix]["dtype"] == null) {
_set_dev_type = !this.ui_svc.isFieldNameInDevType(_flist[ix]["name"],
_dev_type["device_type"]);
}
if(_set_dev_type == true) {
xx = _cw_ptr["filter"]["filter_list"].push(clone(filter_rdev_entry));
} else {
xx = _cw_ptr["filter"]["filter_list"].push(clone(filter_entry));
}
var _wptr = _cw_ptr["filter"]["filter_list"][(xx-1)]["filter_item_entry"];
if(_set_dev_type == true) {
_wptr["related_device"] = _flist[ix]["dtype"] ? _flist[ix]["dtype"] : _filter_dev_type;
}
_wptr["field_name"] = _flist[ix]["name"];
if(_dev_type == null) {
_dev_type = {
"device_type":this.ui_svc.getDeviceTypeByFieldName(_flist[ix]["name"])
};
}
_ui_prop = this.ui_svc.getUiProperty(_flist[ix]["name"],
_dev_type["device_type"]);
switch(_ui_prop["field_list"]["data_type"]) {
case "bitmask":
if(_flist[ix]["operator"]) {
if(!WebUtil.in_array(_flist[ix]["operator"],
_ui_prop["data_type"]["permitted_operators"].join(","))) {
_wptr["comp_operator"] = _ui_prop["data_type"]["permitted_operators"][1];
} else {
_wptr["comp_operator"] = _flist[ix]["operator"];
}
}
break;
case "timestamp":
if(_flist[ix]["operator"] == "greater_than")
_flist[ix]["operator"] = "less_than";
else if(_flist[ix]["operator"] == "less_than")
_flist[ix]["operator"] = "greater_than";
_wptr["comp_operator"] = _flist[ix]["operator"] ? _flist[ix]["operator"] : "equals";
break;
default:
case "enum":
_wptr["comp_operator"] = _flist[ix]["operator"] ? _flist[ix]["operator"] : "equals";
break;
}
switch(_ui_prop["field_list"]["data_type"]) {
case "timestamp":
if(_flist[ix]["operator"] != "last_x_secs") {
_wptr["value"] = this.ui_svc.currentUnixTime - this.ui_svc.mapValToIntValue(_flist[ix]["value"], _wptr["field_name"]);
} else {
_wptr["value"] = this.ui_svc.mapValToIntValue(_flist[ix]["value"], _wptr["field_name"]);
}
break;
default:
_wptr["value"] = this.ui_svc.mapValToIntValue(_flist[ix]["value"], _wptr["field_name"]);
break;
}
_wptr["value"] = "<![CDATA["+WebUtil.decodeUiValue(_wptr["value"])+"]]>";
if(_wptr["comp_operator"] == "range") {
if(_flist[ix]["value2"] != null) {
_wptr["value2"] = _flist[ix]["value2"];
} else {
_wptr["value2"] = "";
}
} else if(_wptr["comp_operator"] == "matches" && _flist[ix]["value2"] != null) {
_wptr["value2"] = _flist[ix]["value2"];
}
_cw_ptr["filter"]["filter_list"][(xx-1)]["filter_item_entry"] = _wptr;
}
return _cw_ptr;
}
this.setFilterQuery = function(id, _q, obj, is_column_filter) {
if(obj["filter"] == null || obj["filter"].length == 0) {
return;
}
var is_cf = false;
if(is_column_filter != null) {
is_cf = is_column_filter;
}
var ix = 0, _ui_prop = [], filter_entry = {
"filter_item_entry":{
"field_name":"",
"comp_operator":"",
"value":""
}
};
var filter_rdev_entry = {
"filter_item_entry":{
"related_device":"",
"field_name":"",
"comp_operator":"",
"value":""
}
};
var _is_filter_by_key = false;
if(obj["datasrc"]) {
_is_filter_by_key = eval(obj["datasrc"]["filter_only_by_key"]) || false;
}
this.buildFilterQueryObj(id, obj, {
"_is_filter_by_key":_is_filter_by_key,
"is_cf":is_cf,
"_q":_q,
"datasrc":obj["datasrc"]
});
return;
for(ix=0; ix<obj["filter"].length; ix++) {
if(obj["filter"][ix]["value"] == null || obj["filter"][ix]["value"] == -1 ||
obj["filter"][ix]["value"].toString().length == 0) {
continue;
} else if(obj["filter"][ix]["name"] == null || obj["filter"][ix]["name"] == "") {
continue;
}
var _cw_ptr = (is_cf) ? _q["list_query"]["column_filters"][id] : _q;
if(_cw_ptr["filter"] == null) {
_cw_ptr["filter"] = {
"global_operator":"and",
"filter_list":[]
};
}
if(obj["datasrc"] && obj["datasrc"]["filters"] != null &&
obj["datasrc"]["filters"]["global_operator"] != null) {
_cw_ptr["filter"]["global_operator"] = obj["datasrc"]["filters"]["global_operator"];
} else if(obj["filter"][ix]["global_operator"] != null) {
_cw_ptr["filter"]["global_operator"] = obj["filter"][ix]["global_operator"];
}
var _dev_type = obj["datasrc"], xx = 0, _set_dev_type = null;
var _filter_dev_type = this.ui_svc.getDeviceTypeByFieldName(obj["filter"][ix]["name"]);
_set_dev_type = ((id == "column_filter_entry")
|| (obj["filter"][ix]["dtype"] != null &&
obj["filter"][ix]["dtype"] != _q[id]["device_type"])
|| (obj["filter"][ix]["dtype"] == null &&
_dev_type["device_type"] != _filter_dev_type)
? true : false);
if(obj["datasrc"]["remove_related_device_in_filter"] && obj["datasrc"]["remove_related_device_in_filter"] == "true" )
_set_dev_type = false;
if(_set_dev_type == true && is_cf == false && obj["filter"][ix]["dtype"] == null) {
_set_dev_type = !this.ui_svc.isFieldNameInDevType(obj["filter"][ix]["name"],
_dev_type["device_type"]);
}
if(_is_filter_by_key == true &&
!this.ui_svc.isKeyFilter(obj["filter"][ix]["dtype"], obj["filter"][ix]["name"])) {
continue;
}
if(_set_dev_type == true) {
xx = _cw_ptr["filter"]["filter_list"].push(clone(filter_rdev_entry));
} else {
xx = _cw_ptr["filter"]["filter_list"].push(clone(filter_entry));
}
var _wptr = _cw_ptr["filter"]["filter_list"][(xx-1)]["filter_item_entry"];
if(_set_dev_type == true) {
_wptr["related_device"] = obj["filter"][ix]["dtype"] ? obj["filter"][ix]["dtype"] : _filter_dev_type;
}
_wptr["field_name"] = obj["filter"][ix]["name"];
if(_dev_type == null) {
_dev_type = this.ui_svc.getDeviceTypeByFieldName(obj["filter"][ix]["name"]);
}
_ui_prop = this.ui_svc.getUiProperty(obj["filter"][ix]["name"],
_dev_type);
switch(_ui_prop["field_list"]["data_type"]) {
case "bitmask":
if(obj["filter"][ix]["operator"]) {
if(!WebUtil.in_array(obj["filter"][ix]["operator"],
_ui_prop["data_type"]["permitted_operators"].join(","))) {
_wptr["comp_operator"] = _ui_prop["data_type"]["permitted_operators"][1];
} else {
_wptr["comp_operator"] = obj["filter"][ix]["operator"];
}
}
break;
default:
case "enum":
_wptr["comp_operator"] = obj["filter"][ix]["operator"] ? obj["filter"][ix]["operator"] : "equals";
break;
}
_wptr["value"] = this.ui_svc.mapValToIntValue(obj["filter"][ix]["value"],
_wptr["field_name"]);
_wptr["value"] = WebUtil.decodeUiValue(_wptr["value"]);
if(_wptr["comp_operator"] == "range") {
if(obj["filter"][ix]["value2"] != null) {
_wptr["value2"] = obj["filter"][ix]["value2"];
} else {
_wptr["value2"] = "";
}
} else if(_wptr["comp_operator"] == "matches" && obj["filter"][ix]["value2"] != null) {
_wptr["value2"] = obj["filter"][ix]["value2"];
}
}
}
this.setPaginationQuery = function(_q, obj) {
if(obj["pagination"] != null) {
_q["list_query"]["pagination"] = {
"key_value":(obj["pagination"]["key_value"] ? obj["pagination"]["key_value"] : ""),
"start_row":obj["pagination"]["start_row_index"],
"num_rows":obj["pagination"]["num_rows"]
}
}
return;
}
this.setTotalRowsAggregates = function(queryType, _q, obj) {
if(this.ui_svc.isGroupByQuery(obj) == false)
return;
var requestedCols = _q['list_query']['requested_columns'].split(' ');
var totalRowsAggregates = [];
var datasrcTotalRowsAggMap = {};
if(obj['datasrc']['total_row_agg'] != null) {
if(obj['datasrc']['total_row_agg'] instanceof Array) {
for(var i=0;i<obj['datasrc']['total_row_agg']['fields'].length;i++) {
var currFieldAgg = obj['datasrc']['total_row_agg']['fields'][i];
datasrcTotalRowsAggMap[currFieldAgg['field_name']] = currFieldAgg['agg_val'];
}
} else {
var currTotalRowAgg = obj['datasrc']['total_row_agg']['fields'];
datasrcTotalRowsAggMap[currTotalRowAgg['field_name']] = currTotalRowAgg['agg_val'];
}
}
for(var i=0;i<requestedCols.length;i++) {
if(datasrcTotalRowsAggMap[requestedCols[i]] != null)
totalRowsAggregates.push(datasrcTotalRowsAggMap[requestedCols[i]]);
else
totalRowsAggregates.push('none');
}
_q['list_query']['total_rows_aggregates'] = totalRowsAggregates.join(' ');
}
this.setFilteredRowsAggregates = function(queryType,_q,obj) {
if(this.ui_svc.isGroupByQuery(obj) == false)
return;
var requestedCols = _q['list_query']['requested_columns'].split(' ');
var filteredRowsAggregates = [];
var datasrcFilteredRowsAggMap = {};
if(obj['datasrc']['filtered_row_agg'] != null) {
if(obj['datasrc']['filtered_row_agg'] instanceof Array) {
for(var i=0;i<obj['datasrc']['filtered_row_agg']['fields'].length;i++) {
var currFieldAgg = obj['datasrc']['filtered_row_agg']['fields'][i];
datasrcFilteredRowsAggMap[currFieldAgg['field_name']] = currFieldAgg['agg_val'];
}
} else {
var currFilteredRowAgg = obj['datasrc']['filtered_row_agg']['fields'];
datasrcFilteredRowsAggMap[currFilteredRowAgg['field_name']] = currFilteredRowAgg['agg_val'];
}
}
for(var i=0;i<requestedCols.length;i++) {
if(datasrcFilteredRowsAggMap[requestedCols[i]] != null)
filteredRowsAggregates.push('sum');
else
filteredRowsAggregates.push('none');
}
_q['list_query']['filtered_rows_aggregates'] = filteredRowsAggregates.join(' ');
}
this.setGroupByAggregateQuery = function(id, _q, obj) {
if(this.ui_svc.isGroupByQuery(obj) == false) {
return;
}
var group_by_field = obj["datasrc"]["group_by"];
var dev_type       = obj["datasrc"]["device_type"];
var custom_group_by = obj["datasrc"]["custom_group_by"] ? true : false;
var group_by_data = this.ui_svc.getGroupByDataByField(group_by_field,
dev_type, (obj["filter"]["filter_list"] || null),obj) ||
obj["datasrc"]["group_by_agg"];
var group_by_disp_field = this.ui_svc.getDisplayField(group_by_field,dev_type,'mapped');
if(group_by_data == null && group_by_data["group_by_aggregates"] == null) {
return;
}
var _req_fields = [], _tag_id = "group_by_aggregate";
if(id.match(/list_query/)) {
_tag_id += "s";
_req_fields = _q[id]["requested_columns"].split(" ");
} else if(id.match(/trend_query/)) {
_req_fields = _q[id]["trending_fields"].split(" ");
} else if(id.match(/histogram_query/)) {
_req_fields = _q[id]["field"].split(" ");
}
if(_q[id][_tag_id] == null) {
_q[id][_tag_id] = [];
}
var _idx = 0, _wptr = group_by_data, cnt = 0;
if(_wptr["fields"] != null) {
var _ix = -1, _agg_fields = [], _hash_tbl = {};
var _agg_by = [];
if(custom_group_by != true) {
if(_wptr["fields"] instanceof Array) {
for(_idx=0; _idx<_wptr["fields"].length; _idx++) {
var _field  = _wptr["fields"][_idx];
var _faggs  = _wptr["group_by_aggregates"][_idx];
var _dfield = this.ui_svc.getDisplayField(_field, dev_type);
_hash_tbl[_field] = {"agg_val":_faggs};
if(_dfield != null) {
_hash_tbl[_dfield] = {"agg_val":"mapped"};
}
}
} else {
_ix = _agg_fields.push(_wptr["fields"]);
_hash_tbl[_agg_fields[_ix-1]["field_name"]] = _agg_fields[_ix-1];
}
}else {
for(_idx=0; _idx<_wptr["fields"].length; _idx++) {
var _field_name  = _wptr["fields"][_idx]["field_name"];
var _agg_val  = _wptr["fields"][_idx]["agg_val"];
_hash_tbl[_field_name] = {"agg_val":_agg_val};
}
}
if(obj['type'] != '2d_pie_drilldown') {
var insertedGroupByField = obj['datasrc']['inserted_fields']['group_by'];
var insertedGroupByDisplayField = obj['datasrc']['inserted_fields']['disp_group_by'];
if(insertedGroupByField != null) {
_hash_tbl[insertedGroupByField] = {'agg_val' : 'none'};
}
if(insertedGroupByDisplayField != null) {
_hash_tbl[insertedGroupByDisplayField] = {"agg_val":"mapped"};
}
}
if((group_by_disp_field != null) && (_hash_tbl[group_by_disp_field] == null))
_hash_tbl[group_by_disp_field] = {'agg_val':'mapped'};
var datasrcAggMap = {};
if(obj['datasrc']['group_by_agg'] != null) {
for(var i=0;i<obj['datasrc']['group_by_agg']['fields'].length;i++) {
var currFieldAgg = obj['datasrc']['group_by_agg']['fields'][i];
datasrcAggMap[currFieldAgg['field_name']] = currFieldAgg['agg_val'];
}
}
for(_idx=0; _idx<_req_fields.length; _idx++) {
var _field = _req_fields[_idx]
if(_hash_tbl[_field] != null) {
_agg_by.push(_hash_tbl[_field]["agg_val"]);
} else if(datasrcAggMap[_field] != null) {
_agg_by.push(datasrcAggMap[_field]);
} else {
_agg_by.push("none");
}
}
obj['datasrc']['group_by_agg'] = {};
obj['datasrc']['group_by_agg']['fields'] = [];
for(var i=0;i<_req_fields.length;i++) {
obj['datasrc']['group_by_agg']['fields'].push({'agg_val' : _agg_by[i],'field_name':_req_fields[i]});
}
}
_q[id][_tag_id] = _agg_by.join(" ");
if(obj["group_by"] == "custom" || obj["datasrc"]["group_by"] == "custom") {
obj["datasrc"]["group_by"] = group_by_data["group_by_field"];
}
this.setGroupByQuery(_q, obj);
return;
}
this.setGroupByQuery = function(_q, obj) {
if(obj["datasrc"]["group_by"] == null) {
return;
}
_q["group_by"] = (obj["group_by"] != null ? obj["group_by"] : obj["datasrc"]["group_by"]);
return;
}
this.constructQuery = function(obj) {
if(obj == null) {
return "";
}
var _qparams = null, _q = {
"qname":obj["name"]
};
obj['datasrc']['inserted_fields'] = {};
var presentationType = (obj["datasrc"] && obj["datasrc"]["requestType"] && obj["datasrc"]["requestType"] != "") ? obj["datasrc"]["requestType"] : obj["type"];
switch(presentationType) {
case 'stack_view_list' :
if(obj['datasrc']['query_type'] == 'list') {
_q['type'] = 'list';
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":obj['datasrc']['field_name']
}
}
break;
case "gauge":
case "name_value_pair":
case "usage_breakdown":
case "tab_count":
if(obj["datasrc"]["query_type"] == "list") {
_q["type"] = "list";
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":obj["datasrc"]["field_name"] || null
}
if(_q["list_query"]["requested_columns"] == null) {
this.setListQueryColumns(_q, obj);
}
this.setListQueryColumnFilters(_q, obj);
this.setGroupByAggregateQuery("list_query", _q, obj);
this.setSortQuery("list_query", _q, obj);
this.setFilterQuery("list_query", _q, obj);
this.setPaginationQuery(_q, obj);
} else if(obj["datasrc"]["query_type"] == "distribution") {
_q["type"] = "distribution";
_q["distribution_query"] = {
"device_type":obj["datasrc"]["device_type"],
"dist_by_field":obj["datasrc"]["field_name"]
}
this.setFilterQuery("distribution_query", _q, obj);
} else if(obj["datasrc"]["query_type"] == "histogram") {
_qparams = this.ui_svc.fieldList[obj["datasrc"]["field_name"]]["display_props"]["histogram_details"]["query_params"];
var _bucket_type = _qparams["bucket_type"];
_q["type"] = "histogram";
_q["histogram_query"] = {
"device_type":obj["datasrc"]["device_type"],
"field":obj["datasrc"]["field_name"],
"bucket_spec":{
"bucket_type":_qparams["bucket_type"]
}
}
_q["histogram_query"]["bucket_spec"][_bucket_type] = {};
if(_bucket_type == "equal_width_buckets") {
_q["histogram_query"]["bucket_spec"][_bucket_type] = {
"start_range":_qparams[_bucket_type]["start_range"],
"increments":_qparams[_bucket_type]["increments"],
"num_buckets":_qparams[_bucket_type]["num_buckets"]
}
} else if(_bucket_type == "variable_width_buckets") {
_q["histogram_query"]["bucket_spec"][_bucket_type] = {
"buckets":_qparams[_bucket_type]["buckets"].join(" ")
}
}
var obj_mod = clone(obj);
if (obj["name"] === "comp_sqhist_dd_sqhist" && obj["type"] === "squished_histogram") {
obj_mod["filter"] = [];
for (var i = 0; i < obj["filter"].length; i++) {
if (obj["filter"][i]["dtype"] !== obj["datasrc"]["device_type"]
|| obj["filter"][i]["name"] !== obj["datasrc"]["field_name"]) {
obj_mod["filter"].push(obj["filter"][i]);
}
}
}
this.setFilterQuery("histogram_query", _q, obj_mod);
}
break;
case "dynamic_filter":
_q["type"] = "list";
_q["list_query"] = {
"device_type":'stack_node',
"requested_columns":'stack_node_role stack_node_slot_num'
}
break;
case "port_view":
if(obj["datasrc"]["query_type"] == "list") {
_q["type"] = "list";
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":""
};
if(obj["datasrc"]["field_name"]) {
_q["list_query"]["requested_columns"] += obj["datasrc"]["field_name"];
}
}
break;
case "fixed_distribution":
if(obj["datasrc"]["query_type"] == "list") {
_q["type"] = "list";
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":obj["datasrc"]["field_name"]
}
this.setFilterQuery("list_query", _q, obj);
} else {
_q["type"] = "distribution";
_q["distribution_query"] = {
"device_type":obj["datasrc"]["device_type"],
"dist_by_field":obj["datasrc"]["field_name"]
}
this.setFilterQuery("distribution_query", _q, obj);
}
break;
case "detailed_property_sheet":
case "bucketed_summary":
_q["type"] = "list";
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":[]
}
if(obj['datasrc']['instance']) {
_q['list_query']['instance'] = "<![CDATA["+obj['datasrc']['instance']+"]]>";
}
this.setListQueryColumns(_q, obj);
this.setSortQuery("list_query", _q, obj);
this.setFilterQuery("list_query", _q, obj);
break;
case "headless_table":
case "single_row_table":
case "single_row_table_pagination":
case "dual_complex_row_table":
case "table_value_pair":
case "table":
if(obj["datasrc"]["query_type"] != null) {
_q["type"] = obj["datasrc"]["query_type"];
} else {
_q["type"] = "list";
}
if(_q["type"] == "list") {
var _is_related_device = (obj["datasrc"]["related_to_device_type"] != null ? true : false);
var _rel_dev = null;
if(_is_related_device) {
if((_rel_dev = this.ui_svc.getDevRelationshipType(obj["datasrc"]["device_type"],
obj["datasrc"]["related_to_device_type"])) == null) {
return "";
}
_q["list_query"] = {
"device_type":_rel_dev["name"],
"requested_columns":[]
}
} else {
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":[]
}
}
var _i=0, _ui_prop = this.ui_svc.getUiProperty(obj["datasrc"]["sort_col_by"],
obj["datasrc"]["device_type"]);
this.setListQueryColumns(_q, obj, _is_related_device);
this.setGroupByAggregateQuery("list_query", _q, obj);
this.setTotalRowsAggregates("list_query",_q, obj);
this.setListQueryColumnFilters(_q, obj);
this.setSortQuery("list_query", _q, obj);
if(obj["datasrc"]["override_sort_col_order"]) {
_q.list_query.sort_order = org_obj.datasrc.sort_col_order;
}
this.setPaginationQuery(_q, obj);
if(obj['datasrc']['pagination_count'] != null) {
var paginationCount = obj['datasrc']['pagination_count'];
var startRowIndex = _q["list_query"]["pagination"] && _q["list_query"]["pagination"]["start_row"] ? _q["list_query"]["pagination"]["start_row"] : 0;
var myobj = {
"pagination":{
"start_row_index": startRowIndex,
"num_rows":paginationCount
}
};
this.setPaginationQuery(_q, myobj);
}
this.setFilterQuery("list_query", _q, obj);
} else if(_q["type"] == "trend") {
this.setTrendingFieldsQuery(_q, obj);
this.setGroupByAggregateQuery("trend_query", _q, obj);
}
break;
case "2d_pie":
case "tree_chart":
case "2d_pie_separated":
case "2d_pie_drilldown":
case "single_row_link_table_pagination":
case "link_table":
case "circle_chart":
case "pageTabs":
var org_obj = clone(obj);
var _ui_prop = null, _total_fields = [];
if (obj["type"] == "2d_pie" || obj["type"] == "2d_pie_separated" ||
obj["type"] == "2d_pie_drilldown" || obj["type"] == "tree_chart") {
fileds_list = obj["datasrc"]["field_name"].split(" ");
_ui_prop = this.ui_svc.getUiProperty(fileds_list[0], obj["datasrc"]["device_type"]);
}
if (obj["datasrc"]["query_type"] == "list" || obj["qtype"] == "list") {
if (obj["type"] == "2d_pie" || obj["type"] == "2d_pie_separated" || obj["type"] == "2d_pie_drilldown" || obj["type"] == "tree_chart" || obj["type"] == "circle_chart" || obj["type"] == "pageTabs") {
if(this.ui_svc.isGroupByQuery(obj) == true) {
if(obj["group_by"] != null) {
obj["datasrc"]["group_by"] = obj["group_by"];
}
_total_fields = _total_fields.concat(obj["datasrc"]["group_by"]);
var groupByNameField = this.ui_svc.getDisplayField(obj['datasrc']['group_by'],obj['datasrc']['device_type'],'mapped');
if((groupByNameField != null) && (groupByNameField != obj['datasrc']['group_by']))
_total_fields = _total_fields.concat(groupByNameField);
} else {
_total_fields = clone(_ui_prop["dev_list"]["name_fields"]);
}
}
_total_fields = _total_fields.concat(obj["datasrc"]["field_name"]);
_q["type"] = "list";
_q["list_query"] = {
"device_type":obj["datasrc"]["device_type"],
"requested_columns":_total_fields.join(" ")
}
this.setSortQuery("list_query", _q, obj);
this.setFilterQuery("list_query", _q, obj);
this.setGroupByAggregateQuery("list_query", _q, obj);
if(obj["datasrc"]["override_sort_col_order"]) {
_q.list_query.sort_order = org_obj.datasrc.sort_col_order;
}
if(obj['datasrc']['pagination_count'] != null) {
var paginationCount = obj['datasrc']['pagination_count'];
var startRowIndex = _q["list_query"]["pagination"] && _q["list_query"]["pagination"]["start_row"] ? _q["list_query"]["pagination"]["start_row"] : 0;
var myobj = {
"pagination":{
"start_row_index": startRowIndex,
"num_rows":paginationCount
}
};
this.setPaginationQuery(_q, myobj);
}
if(this.ui_svc.isGroupByQuery(obj) == true)
this.setFilteredRowsAggregates("list_query",_q,obj);
} else {
_q["type"] = "distribution";
_q["distribution_query"] = {
"device_type":obj["datasrc"]["device_type"],
"dist_by_field":obj["datasrc"]["field_name"]
}
this.setFilterQuery("distribution_query", _q, obj);
}
if( obj["datasrc"]["donot_apply_filter"] && obj["datasrc"]["donot_apply_filter"] == "true") {
if(_q['trend_query'] && typeof(_q['trend_query']['instance']) != null ) {
delete _q['trend_query']['instance'];
}
if(_q["filter"] && _q["filter"]["filter_list"]) {
_q["filter"]["filter_list"] = new Array();
}
}
break;
case "bar_chart":
case "squished_histogram":
case "link_table_fixed_distribution":
_qparams = this.ui_svc.fieldList[obj["datasrc"]["field_name"]]["display_props"]["histogram_details"]["query_params"];
var _bucket_type = _qparams["bucket_type"];
_q["type"] = "histogram";
_q["histogram_query"] = {
"device_type":obj["datasrc"]["device_type"],
"field":obj["datasrc"]["field_name"],
"bucket_spec":{
"bucket_type":_qparams["bucket_type"]
}
}
_q["histogram_query"]["bucket_spec"][_bucket_type] = {};
if(_bucket_type == "equal_width_buckets") {
_q["histogram_query"]["bucket_spec"][_bucket_type] = {
"start_range":_qparams[_bucket_type]["start_range"],
"increments":_qparams[_bucket_type]["increments"],
"num_buckets":_qparams[_bucket_type]["num_buckets"]
}
} else if(_bucket_type == "variable_width_buckets") {
_q["histogram_query"]["bucket_spec"][_bucket_type] = {
"buckets":_qparams[_bucket_type]["buckets"].join(" ")
}
}
var obj_mod = clone(obj);
if (obj["name"] === "comp_sqhist_dd_sqhist" && obj["type"] === "squished_histogram") {
obj_mod["filter"] = [];
for (var i = 0; i < obj["filter"].length; i++) {
if (obj["filter"][i]["dtype"] !== obj["datasrc"]["device_type"]
|| obj["filter"][i]["name"] !== obj["datasrc"]["field_name"]) {
obj_mod["filter"].push(obj["filter"][i]);
}
}
}
this.setFilterQuery("histogram_query", _q, obj_mod);
this.setGroupByAggregateQuery("histogram_query", _q, obj);
break;
case "2d_line":
case "area_chart":
case "area_ns_chart":
_q["type"] = "trend";
this.setTrendingFieldsQuery(_q, obj);
if(obj['name'].match(/^comp_ap_summary/) || (obj['datasrc']['no_instance'] && (obj['datasrc']['no_instance'] == 'true' || obj['datasrc']['no_instance'] == true))) {
_q['filter'] = {
'global_operator' : 'and',
'filter_list':[]
};
for(var i=0;i<obj['filter']['filter_list'].length;i++) {
var currFilter = obj['filter']['filter_list'][i];
var currDeviceType = obj['datasrc']['device_type'];
if (currFilter['dtype'] == 'network')
continue;
if(currFilter['dtype'] != null) {
currDeviceType = currFilter['dtype'];
}
if((currFilter['dtype'] != null) && (currFilter['dtype'] != obj['datasrc']['device_type'])) {
_q['filter']['filter_list'].push({'filter_item_entry':{
'related_device':currDeviceType,
'field_name':currFilter['name'],
'comp_operator': currFilter['operator'],
'value': "<![CDATA["+currFilter['value']+"]]>"
}});
} else {
_q['filter']['filter_list'].push({'filter_item_entry': {
'field_name':currFilter['name'],
'comp_operator': currFilter['operator'],
'value':"<![CDATA["+currFilter['value']+"]]>"
}});
}
}
if(obj['filter']['filter_list'].length > 0) {
delete _q['trend_query']['instance'];
}
}
if( obj["datasrc"]["donot_apply_filter"] && obj["datasrc"]["donot_apply_filter"] == "true" && _q['trend_query'] && typeof(_q['trend_query']['instance']) != null ) {
delete _q['trend_query']['instance'];
}
break;
case "scatter_plot":
_q["type"] = "list";
_q["list_query"] = {
"device_type": obj["datasrc"]["device_type"],
"requested_columns": []
}
this.setListQueryColumns(_q, obj);
this.setFilterQuery("list_query", _q, obj);
this.setPaginationQuery(_q, obj);
break;
default:
}
return this.serializeQuery(_q);
}
this.getNodeValue = function(nd) {
if(nd == null) {
return "";
} else if(nd) {
return (nd.hasChildNodes() ? nd.firstChild.nodeValue : "");
}
}
this.getTagStr = function(tagname, isClose, tagObj) {
if(!isNaN(tagname)) {
return "";
}
var _key="", _str = "<";
_str += (isClose) ? "/" : "";
_str += tagname;
if(tagObj) {
for(_key in tagObj) {
_str += " "+_key+'="';
_str += tagObj[_key]+'"';
}
}
_str += ">";
return _str;
}
this.serializeQuery = function(obj) {
var ix=0, _key="", _query="";
if(obj == null) {
return _query;
}
for(_key in obj) {
_query += this.getTagStr(_key);
if(obj[_key] instanceof Array) {
for(ix=0; ix<obj[_key].length; ix++) {
_query += this.serializeQuery(obj[_key][ix]);
}
} else if(obj[_key] instanceof Object) {
_query += this.serializeQuery(obj[_key]);
} else {
_query += obj[_key];
}
_query += this.getTagStr(_key, true);
}
return _query;
}
}
var ArubaQuery = new arubaQuery(ArubaDataModel, ArubaUI);
function ArubaQueryQueue() {
this._ID        = "ArubaQueryQueue";
this._MAX_QUEUE = 25;
this.q_count = 0;
this.queue   = {};
this.runningQueue = {};
this.sendRequestLookup = new Array();
this.setZeroValue = {} ;
this.setZeroValueDist = {} ;
this.insert = function(key,object) {
var flag = false;
if(!this.isQueueFull()) {
if(this.queue[key] || this.runningQueue[key]) {
this.queue[key + '|'] = object;
} else {
this.queue[key] = object;
}
this.q_count++;
flag = true;
}
return flag;
}
this.remove = function(key,accessOnly) {
var obj = null;
if(!this.isQueueEmpty()) {
if(accessOnly) {
for(var i in this.queue) {
obj = clone(this.queue[i]);
this.runningQueue[i] = this.queue[i];
delete this.queue[i];
break;
}
} else {
this.q_count--;
if(this.runningQueue[key])  {
obj = clone(this.runningQueue[key]);
delete this.runningQueue[key];
} else {
obj = clone(this.runningQueue[key + '|']);
delete this.runningQueue[key];
}
}
}
return obj;
}
this.isQueueFull = function() {
if(this.q_count >= this._MAX_QUEUE) {
return true;
}
return false;
}
this.isQueueEmpty = function() {
if(this.q_count <= 0) {
return true;
}
return false;
}
this.flush = function() {
this.q_count = 0;
this.queue   = [];
return this.isQueueEmpty();
}
}
function ArubaDashboardPreference() {
this._ID    = "ArubaDashboardPreference";
this.set = function(struct, callback) {
var _rslt = this.exec("set", function(result) {
var _rslt = result;
if(result["status"] == "success") {
_rslt = result["data"] != null ? result["data"] : null;
}
if(callback != null) {
callback(_rslt);
return ;
}
return _rslt;
}, $.json.serialize(struct)
);
return (_rslt.responseText != null ? eval("("+_rslt.responseText+")")["status"] : null);
}
this.get = function(callback) {
var _rslt = this.exec("get", function(result) {
var _rslt = result;
if(result["status"] == "success") {
_rslt = (result["data"] != null ? result["data"] : null);
}
if(callback != null) {
callback(_rslt);
return ;
}
return unescape(_rslt);
}
);
var prefData = eval("("+_rslt.responseText+")")["data"];
var modifiedPref = false;
for(var index =0; index < prefData.length; index++) {
if(prefData[index].columns && prefData[index].columns.length) {
var pref_device_type = prefData[index].device_type;
var pref_category = prefData[index].fieldCategory;
if(pref_category == 'default_cols') {
prefData[index].columns = [];
} else {
for(var cols = 0; cols < prefData[index].columns.length; cols++) {
var inIndex = pref_device_type ? AQS.ai.devList[pref_device_type]["device_fields"][prefData[index].columns[cols]] != null : false;
if(!inIndex && pref_device_type ) {
modifiedPref = true;
prefData[index].columns.splice(cols,1);
cols--;
} else {
if(!inIndex) {
inIndex = AQS.ai.fieldList[prefData[index].columns[cols]];
}
if (!inIndex) {
modifiedPref = true;
prefData[index].columns.splice(cols,1);
cols--;
}
}
}
}
}
}
if(modifiedPref) {
delete(this.exec("set",null,JSON.stringify(prefData)));
}
return (_rslt.responseText != null ? prefData : null);
}
this.exec = function(method, callback, data) {
if(method == null) {
return false;
}
var _data = "opcode=amon-pref&method="+method;
_data += (method == "set") ? "&args="+data : "";
return $.ajax({
type: 'POST'
, url: '/screens/wms/wms.cgi'
, data: _data
, async: false
, dataType: 'json'
, timeout: 15000
});
}
}
var ADP = new ArubaDashboardPreference();
function ArubaQueryService(mode, ArubaDataModel, ArubaUI, ArubaQuery) {
this._ID         = "ArubaQueryService";
this.execUiQuery = "/screens/cmnutil/execUiQuery.xml";
this.execCli     = "/screens/cmnutil/execCommandsReturnResult.xml";
this._PROTOTYPE  = 0;
this.rootTag     = "aruba_queries";
this.dm          = ArubaDataModel;
this.aq          = ArubaQuery;
this.ai          = ArubaUI;
this.aie         = null;
this.aqq         = new ArubaQueryQueue();
this.exportUtil  = new exportUtility();
this.aSync       = false;
this.aqsXmlRpc   = null;
this.aqsTimer    = null;
this.useAsync    = true;
this.timeoutVal  = 10 * 1000;
this.aqslog      = new aqsOoo(true);
this.ai.setTimezoneOffset();
this.basenameMapping = [];
this.cstm = {"data":null, "node":null};
this.AQSfuncQuery = [];
this.cfgEnum = {
"mwips_aps":1,
"mwips_stas":2,
"mwips_events":3
};
this._hashValue = "";
this.webcnt_default_categories = [];
this.webcnt_pagination = [];
switch(mode) {
case "prototype": this._PROTOTYPE = 1; break;
case "emulator": this._PROTOTYPE = 2; this.aie = ArubaUIEmulator; break;
case "srvEmulator": this._PROTOTYPE = 3; break;
case "corvinaEmulator": this._PROTOTYPE = 4; this.aie = ArubaUIEmulator; break;
default: this._PROTOTYPE = 0; break;
}
this.getHashValue = function() {
return window.location.hash.substring(1).split('/')[0];
}
this.setPrototype = function(aqse) {
var hashValue = this.getHashValue();
switch(hashValue) {
case "cv_summary":
case "cv_ports":
break;
case "cv_stack":
this._PROTOTYPE = 4;
break;
default:
this._PROTOTYPE = 0;
break;
}
this._PROTOTYPE = 0;
return;
}
this.setGlobalNav = function() {
var _hval = this.getHashValue();
if(this._hashValue == _hval) {
return;
}
this._hashValue = _hval;
switch(this._hashValue) {
case "mwips":
case "":
ArciHelper.setGlobalNavListII("Monitoring");
break;
default:
ArciHelper.setGlobalNavListII("Dashboard");
break;
}
}
this.setAsync = function(enable) {
if(enable != null && enable == true) {
this.useAsync = true;
} else {
this.useAsync = false;
}
return;
}
this.isAQSFuncPointer = function(datasrc) {
if(datasrc && datasrc["datasrc"] && datasrc["datasrc"]["query_type"] &&
datasrc["datasrc"]["query_type"] == "AQSFunc") {
return true;
}
return false;
}
this.isCustomSource = function(datasrc) {
if(datasrc && datasrc["datasrc"] && datasrc["datasrc"]["query_type"] &&
datasrc["datasrc"]["query_type"] == "custom") {
return true;
}
return false;
}
this.customSourceHandler = function(query_name, action, data, node) {
switch(action) {
case "get":
return ACS.getCustomSource(query_name, data);
case "map":
this.cstm["data"] = data;
this.cstm["node"] = node;
var tmp = ACS.mapCustomSource(query_name, data, node);
tmp["name"] = query_name;
return [tmp];
default:
return [];
}
};
this.getQueryTimeout = function (queries) {
var timeout = 15000;
if (queries) {
for (var i = 0; i < queries.length; i++) {
var query = queries[i];
if (query.timeout) {
timeout = Math.max(timeout, query.timeout);
}
}
}
return timeout;
};
this.fireAsyncExecutions = function() {
var object = null;
var cliKeys = null; var temp_cli_qname = [];
var pattern = ""; var filter_name = "";var cliqname = "";
var self = this;
if(this.aqq.isQueueEmpty() == false) {
this.aSync = true;
object = this.aqq.remove(null,true);
var isCLI = object["cli"] != null && object["cli"].length > 0 ? true : false;
var qstring = ""; var cmd=[];
if (isCLI === false){
qstring = "query="+ object["query"];
} else {
for (var count = 0 ; count < object['data'].length ; count++){
if(object['data'][count] && object['data'][count]['name'])
temp_cli_qname.push(object['data'][count]['name']);
}
temp_cli_qname.sort();
cliKeys = temp_cli_qname.join('|');
qstring = object['cli'];
}
var sendRequestLookupClone = clone(this.sendRequestLookup);
if(typeof(object['data'][0]) == "string") {
this.processResponse(object['data'][0]);
} else {
$.ajax({
type: 'POST'
, url: (isCLI == false ? this.execUiQuery : this.execCli)
, data: qstring
, dataType: 'xml'
, contentType: 'text/plain'
, timeout: this.getQueryTimeout(object.data)
, success: function(jQuerySuccessData) {
self.processResponse(jQuerySuccessData,isCLI, sendRequestLookupClone,cliKeys);
}
});
}
}
}
this.processResponse = function(jQuerySuccessData, isCLI, sendRequestLookupClone,cliKeys) {
var out_obj = {"flag":false, "data":[]};
if(typeof(jQuerySuccessData) == "string") {
out_obj = {"flag":true,"data":[]};
} else if(isCLI == true) {
out_obj = {"flag":true, "data":$.xml2json(jQuerySuccessData)};
} else {
out_obj = AQS.aq.parseXmlQueryOutput(jQuerySuccessData);
}
if (out_obj['data'] && (out_obj['data']['comp_wlan_pef_table'] || out_obj['data']['comp_client_pef_table'])){
for (key in this.AQSfuncQuery){
out_obj['data'][key] = AQS.aq.parseXmlQueryOutput(this.AQSfuncQuery[key],true)['data'][key];
}
}
if(typeof(jQuerySuccessData) == "string") {
keyStr = jQuerySuccessData;
} else if(out_obj['flag']) {
var keyStr,keys=[];
if( isCLI == true){
keys.push(cliKeys);
} else {
for(var currQuery in out_obj['data']) {
keys.push(currQuery);
}
}
keys.sort();
keyStr = keys.join('|');
} else {
keyStr = out_obj['qname'];
}
if(!out_obj.flag) {
var keyStr,keys=[];
for(var key in AQS.aqq.runningQueue) { keys.push(key)}
keyStr = keys.join("|")
}
var object = AQS.aqq.remove(keyStr,false);
if(!out_obj.flag && out_obj.reason == "Invalid XML data") {
var errorResp = {"status":"error", "remove_last_filter":true};
object["callback"](true, errorResp);
alert("Error: Request contains invalid filter");
return;
}
var stat = 0, rslt = [], data = object["data"], tmpdata = object["tmpdata"];
var orig_data = object["orig_data"], _is_custom_source = object["cstm"];
if(out_obj["flag"]) {
if(isCLI == true) {
var _iy = 0, rslt_grp = [], grp_src = [], grouping = [];
for(_iy=0; _iy<orig_data.length; _iy++) {
if(orig_data[_iy]["datasrc"]["query_type"] == "custom") {
grouping = {}, grp_src = [];
for(_ix=0; _ix<data.length; _ix++) {
if(data[_ix] == "") {
grp_src.push(orig_data[_ix]);
continue;
}
if(data[_ix]["qname"] == orig_data[_iy]["name"]) {
grouping[data[_ix]["name"]] =
clone(out_obj["data"][data[_ix]["name"]]);
grp_src.push(data[_ix]);
}
}
if(grp_src.length == 0) {
grp_src.push(orig_data[0]);
if($.isEmptyObject(grouping)) {
for($key in out_obj['data']) {
grouping[out_obj['data'][$key]["qname"]] = clone(out_obj["data"][$key]);
}
}
}
rslt_grp = rslt_grp.concat(AQS.customSourceHandler(
orig_data[_iy]["name"], "map", grp_src, grouping));
rslt = rslt.concat(rslt_grp);
purge(grouping, grp_src, rslt_grp);
} else {
rslt = rslt.concat(AQS.ai.mapCliOutput([orig_data[_iy]], out_obj["data"],_iy));
}
}
} else {
var _iy = 0, rslt_grp = [], grp_src = [], grouping = [];
for(_iy=0; _iy<orig_data.length; _iy++) {
if(orig_data[_iy]["datasrc"]["query_type"] == "custom") {
grouping = {}, grp_src = [];
for(_ix=0; _ix<data.length; _ix++) {
if(data[_ix] == "") {
grp_src.push(orig_data[_ix]);
continue;
}
if(data[_ix]["qname"] == orig_data[_iy]["name"]) {
grouping[data[_ix]["name"]] =
clone(out_obj["data"][data[_ix]["name"]]);
grp_src.push(data[_ix]);
}
}
if(grp_src.length == 0) {
if(orig_data[_iy]['datasrc']['device_type'] == "ucc") {
grp_src.push(orig_data[_iy]);
} else if(orig_data[_iy]['datasrc']['grp_src'] && orig_data[_iy]['datasrc']['grp_src'] == "all" ) {
grp_src.push(orig_data[_iy]);
} else {
grp_src.push(orig_data[0]);
}
if($.isEmptyObject(grouping)) {
for($key in out_obj['data']) {
grouping[out_obj['data'][$key]["qname"]] = clone(out_obj["data"][$key]);
}
}
}
rslt_grp = AQS.customSourceHandler(orig_data[_iy]["name"], "map", grp_src, grouping);
rslt = rslt.concat(rslt_grp);
purge(grouping, grp_src, rslt_grp);
} else {
var data_ptr = orig_data[_iy];
if(sendRequestLookupClone[data_ptr.name] == true) {
if(out_obj["data"][data_ptr.name]["distribution_response"]) {
if(out_obj["data"][data_ptr.name]["distribution_response"].data.length) {
out_obj["data"][data_ptr.name]["distribution_response"].data = new Array();
out_obj["data"][data_ptr.name]["distribution_response"].data[0] = new Array();
out_obj["data"][data_ptr.name]["distribution_response"].data[0]["count"] = "";
out_obj["data"][data_ptr.name]["distribution_response"].data[0]["value"] = "";
}
} else if(out_obj["data"][data_ptr.name]["list_response"]) {
if(out_obj["data"][data_ptr.name]["list_response"].row.length) {
out_obj["data"][data_ptr.name]["list_response"].row = [["",""]];
}
}
}
for(var i=0;i<data.length;i++) {
if(orig_data[_iy]['name'] == data[i]['name'])
data_ptr = data[i];
}
rslt = rslt.concat(AQS.ai.mapOutput([data_ptr], out_obj["data"]));
}
}
}
var res_status = true;
if(rslt[0] && rslt[0]["result"].toUpperCase() != "SUCCESS") {
res_status = false;
}
} else {
var oidx = 0, res_status = false;
for(oidx=0; oidx<orig_data.length; oidx++) {
rslt.push({
"name":orig_data[oidx]["name"],
"result":"failure",
"type":orig_data[oidx]["type"],
data:[]
});
}
}
for(var m=0;m<data.length;m++){
if(data[m]['datasrc'] && data[m]['datasrc']["remove_link_for_fields"] && rslt && rslt[m]["data"]["columns"] && rslt[m]["data"]["rows"].length) {
var remove_link_for_fieldsArr = [] , colid = [];
remove_link_for_fieldsArr = data[m]['datasrc']["remove_link_for_fields"].split(",");
for(var j=0; j<remove_link_for_fieldsArr.length; j++) {
if(rslt[m]["data"]["columns"][remove_link_for_fieldsArr[j]]) {
colid.push(rslt[m]["data"]["columns"][remove_link_for_fieldsArr[j]]["colid"]);
}
}
var ap_status_colid = "";
if(rslt[m]["data"]["columns"] && rslt[m]["data"]["columns"]["ap_status"]) {
ap_status_colid = rslt[m]["data"]["columns"]["ap_status"]["colid"];
for(var j=0; j<colid.length; j++) {
for(var i=0; i< rslt[m]["data"]["rows"].length; i++) {
if((rslt[m]["data"]["rows"][i][ap_status_colid] && rslt[m]["data"]["rows"][i][ap_status_colid]["value"] == "down")) {
rslt[m]["data"]["rows"][i][colid[j]]["left_click"] = {"ability": false};
}
}
}
} else {
for(var j=0; j<colid.length; j++) {
for(var i=0; i< rslt[m]["data"]["rows"].length; i++) {
rslt[m]["data"]["rows"][i][colid[j]]["left_click"] = {"ability": false};
}
}
}
}else if(data[m]['datasrc'] && data[m]['datasrc']["remove_link_for_fields"] && rslt && rslt[m]["data"].length) {
var remove_link_for_fieldsArr = [];
remove_link_for_fieldsArr = data[m]['datasrc']["remove_link_for_fields"].split(",");
for(var j=0; j<remove_link_for_fieldsArr.length; j++) {
for(var i=0; i< rslt[m]["data"].length; i++) {
if(rslt[m]["data"][i]["field_name"] == remove_link_for_fieldsArr[j]) {
rslt[m]["data"][i]["left_click"] = {"ability": false};
break;
}
}
}
}
}
if(data[0]["name"] == "comp_usage_top_aps") {
for(key in rslt[0]["data"]["columns"]) {
rslt[0]["data"]["columns"][key]["left_click"]["add_disp_string"] = true;
}
}
if(data[0]["name"] == "comp_ucc_call_quality_aps" || data[0]["name"] == "comp_ucc_call_quality_aps_all") {
rslt[0].data.columns.total_bad_calls.label = "Calls with Poor Quality";
delete rslt[0].data.columns["total_calls"];
rslt[0].data.columns.total_bad_calls.colid = 1;
rslt[0].data.columns.total_bad_calls.max_width = rslt[0].data.columns.total_bad_calls.min_width = 17;
var totalBadCalls = "",totalCalls = "",percent="",displaySting="";
for(var i = 0;i<rslt[0].data.rows.length;i++) {
rslt[0].data.rows[i][1].data_type = "case_insensitive_string";
totalCalls                        = rslt[0].data.rows[i][1].value;
totalBadCalls                     = rslt[0].data.rows[i][2].value;
percent                           = (totalBadCalls*100)/totalCalls;
percent                           = isNaN(percent) ? 0 : percent;
percent                           = percent.toString().indexOf(".")  > -1 ? percent.toFixed(2):percent;
displaySting                      = percent +"%"+ " ("+totalBadCalls+"/"+totalCalls+")";
rslt[0].data.rows[i][1].value     = displaySting;
if(data[0]["name"] == "comp_ucc_call_quality_aps_all") {
rslt[0].data.rows[i][1]["data_type"] = "signed_number";
}
rslt[0].data.rows[i].splice(2,1);
}
}
if(data[0]["name"] == "comp_ucc_call_volume_aps" || data[0]["name"] == "comp_ucc_call_volume_aps_all") {
var colid = rslt[0].data.columns.is_ch_util_threshold_reached.colid;
delete  rslt[0].data.columns.is_ch_util_threshold_reached;
for(var i = 0;i<rslt[0].data.rows.length;i++) {
rslt[0].data.rows[i].splice(colid,1);
}
}
for (var comp_name in ArubaQuery.comp_name_field_added) {
var field_added,
colid;
for (var m = 0; m < rslt.length; m++) {
if (comp_name == rslt[m]["name"]) {
for (var k=0; k<ArubaQuery.comp_name_field_added[comp_name].length; k++) {
field_added = ArubaQuery.comp_name_field_added[comp_name][k];
colid = rslt[m].data.columns[field_added]['colid'];
delete rslt[m].data.columns[field_added];
for (var i = 0; i < rslt[m].data.rows.length; i++) {
rslt[m].data.rows[i].splice(colid, 1);
}
}
delete ArubaQuery.comp_name_field_added[comp_name];
}
}
}
purge(out_obj, object, data, tmpdata, orig_data);
if(object["callback"] != null) {
if(object["aqse"] != null && object["aqse"]["ability"] == true) {
object["callback"](res_status, rslt, object["aqse"]);
} else {
object["callback"](res_status, rslt);
}
}
purge(rslt);
}
this.setResult = function() {
this.aSync = false;
clearTimeout(AQS.aqsTimer);
if(this.aqq.isQueueEmpty() == false) {
this.fireAsyncExecutions();
}
return;
}
this.getSyncResultSet = function(data, row) {
this.setAsync(false);
var rslt = this.getResultSet(data, null, row, null);
this.setAsync(true);
return rslt;
}
this.getTotalBytesQuery = function() {
var data = {};
data['datasrc'] = {};
data['datasrc']['columns'] = {};
data['datasrc']['columns']['column'] = ['fw_total_bytes'];
data['datasrc']['inserted_fields'] = {};
data['datasrc']['device_type'] = 'network';
data['datasrc']['query_type'] = 'list';
data['name'] = 'aqs_fw_total_bytes';
data['type'] = 'name_value_pair';
data['filter'] = {};
data['filter']['filter_list'] = [];
return data;
}
this.setWebCatGlobalVars = function(categories, comp_count) {
if (categories!=null && categories.web_category!=null) {
this.webcnt_default_categories = categories.web_category;
}
this.webcnt_pagination = comp_count;
}
this.getResultSet = function(data, callback, row, aqse) {
if (data[0].type == "pageTabs") {
if (data[0].itemsData) {
data[0].datasrc = data[0].itemsData[1].datasrc;
data[0].name = data[0].itemsData[1].name;
delete data[0].itemsData;
delete data[0].group_by;
delete data[0].shown_cont_or_comp;
}
}
if(data.length > 1) {
var qtype_custom = false;
var qtype_noncustom = false;
var qtype_linktext = -1;
for(var i=0; i<data.length; i++) {
if(data[i].datasrc.link_text) {
qtype_linktext = i;
} else if(data[i].datasrc.query_type && data[i].datasrc.query_type == "custom") {
qtype_custom = true;
} else  {
qtype_noncustom = true;
}
}
if(qtype_custom && qtype_noncustom || qtype_linktext == 0) {
for(var i=0; i<data.length; i++) {
if(data[i].datasrc.query_type && data[i].datasrc.query_type == "custom") {
var splice = data.splice(i,1);
data.push(splice[0]);
i--;
if( qtype_linktext == 0 && data.length == 2)
break;
} else {
break;
}
}
}
}
if(aqse && data[0].export_all == true && !this.exportUtil.requestData)
{
data[0].pagination.num_rows = 100;
if(!this.exportUtil.requestData) {
this.exportUtil.StartingRecord = 0;
}
this.exportUtil.csv_str = "";
this.exportUtil.requestData = data;
this.exportUtil.callback = callback;
this.exportUtil.row = row;
this.exportUtil.aqse = aqse;
}
this.sendRequestLookup = new Array();
this.AQSfuncQuery = [];
for(i=0; i< data.length;i++) {
if(data[i].datasrc.send_request == "false") {
this.sendRequestLookup[data[i].name] = true;
}
if(data[i].datasrc.set_zero_value == "true") {
this.aqq.setZeroValue[data[i].name] = true;
}
if(data[i].datasrc.set_zero_value_dist == "true") {
this.aqq.setZeroValueDist[data[i].name] = true;
}
if(data[i].name == "comp_generic_distribution_table_popup" &&  data[i].datasrc.view && data[i].datasrc.view == "list_tab_cols") {
data[i].datasrc.sort_col_by = "tx_bytes_transmitted";
data[i].datasrc.sort_col_order ="desc";
}
if(data[i].name == "comp_ucc_call_quality_aps_all") {
data[i].datasrc.columns.column = ["ap_name", "total_calls", "total_bad_calls"];
}
if(data[i].datasrc && data[i].datasrc.chainFilter && data[i].datasrc.chainFilter == "true") {
var tempFilter = clone(data[i].filter);
data[i].filter.filter_list = new Array();
for(var fl=0; fl < tempFilter.filter_list.length; fl ++) {
if(tempFilter.filter_list[fl] && !tempFilter.filter_list[fl].filter_list) {
data[i].filter.filter_list.push(tempFilter.filter_list[fl]);
} else {
for(var cfl=0; cfl < tempFilter.filter_list[fl].filter_list.length; cfl++) {
if(tempFilter.filter_list[fl].filter_list[cfl] && tempFilter.filter_list[fl].filter_list[cfl].name != "") {
data[i].filter.filter_list.push(tempFilter.filter_list[fl].filter_list[cfl]);
}
}
}
}
}
if (data[i].datasrc && data[i].datasrc.query_timeout) {
data[i].timeout = data[i].datasrc.query_timeout;
}
}
var stat = 0, node = null, out_obj = null, query = null, out_obj = [], rslt = [];
var _cstm_name = "", _is_custom_source = this.isCustomSource(data[0]);
var tmpdata = [], _ix = 0, out_group = [];
for(_ix=0; _ix<data.length; _ix++) {
if (data[_ix].type == "headless_table") {
data[_ix].filter = {"filter_list":[], "filter_prop":{"operator":"and"}};
}
};
var orig_data = clone(data);
for(_ix=0; _ix<data.length; _ix++) {
_is_custom_source = this.isCustomSource(data[_ix]);
if(this._PROTOTYPE != 4 && (_is_custom_source == true)) {
_cstm_name = data[_ix]["name"];
tmpdata = tmpdata.concat(this.customSourceHandler(_cstm_name, "get", data[_ix]));
} else {
this.setDataSrcFilters(data[_ix], data[_ix]);
tmpdata = tmpdata.concat(data[_ix]);
}
}
data = clone(tmpdata);
query = this.aq.doQuery(data);
cli   = this.aq.doCli(data, orig_data);
if(this._PROTOTYPE == 1) {
node = WebUtil.execXml("/screens/monxml/events_50000.xml");
} else if((this.useAsync != false) && (this._PROTOTYPE == 4)) {
var _NO_OF_PORT = 24, _TOPO_ID = 0, ix = 0, rslt = [], filter = {
"name":"status",
"operator":"equals",
"value":"speed"
}
cli = tmpdata;
var emulateAsSingleQueryPages = ['cv_summary_info','comp_corvina_health_power'];
if($.inArray(cli[0]['name'], emulateAsSingleQueryPages) > -1) {
rslt = this.aie.getCorvinaOutput(cli[ix], filter, _NO_OF_PORT, _TOPO_ID);
} else {
for(ix=0; ix<cli.length; ix++) {
if(cli[ix]["filter"][0] != null) {
filter["value"] = cli[ix]["filter"][0]["value"];
}
var tmp_rslt = this.aie.getCorvinaOutput(cli[ix], filter, _NO_OF_PORT, _TOPO_ID);
rslt.push(tmp_rslt);
}
}
var res_status = true;
if(rslt[0] && rslt[0]["result"].toUpperCase() != "SUCCESS") {
res_status = false;
}
callback(res_status, rslt);
} else if(this._PROTOTYPE != 2) {
if(this._PROTOTYPE == 3) {
this.execUiQuery = "/screens/cmnutil/execUiQueryEmulator.xml";
}
if (!jQuery.isEmptyObject(this.AQSfuncQuery) && data.length == 1){
for (key in this.AQSfuncQuery){
out_obj = this.aq.parseXmlQueryOutput(this.AQSfuncQuery[key],true);
}
}else {
if(this.useAsync == true) {
if(aqse != null && aqse["ability"] == true) {
callback = AQS.doExport;
}
if(callback == null || callback.length == 0) {
alert("[getResultSet] invalid callback value...");
return [];
} else if(this.aqq.isQueueFull() == true) {
alert("[Aruba Query Queue] is full...");
return [];
}
var keyStr,keys=[];
for(var i=0;i<data.length;i++) {
if(data[i]['name'] != null)
keys.push(data[i]['name']);
else if((i==0) && (typeof(data[i]) == "string"))
keys.push(data[i]);
}
keys.sort();
keyStr = keys.join('|');
var cmds = [];
for (var count = 0; count < cli.length; count++){
var page = 1;var pageStartIndex = 0; var num_rows = 50;
if (cli[count]['filter']['filter_list'][0]){
filter_info = cli[count]['filter']['filter_list'][0];
pattern = "<"+filter_info['name']+">";
cli[count]["cli"] = cli[count]["cli"].replace(new RegExp(pattern, "g"),filter_info['value']);
}
if (cli[count]["pagination"]){
pageStartIndex = cli[count]["pagination"]["start_row_index"];
num_rows = cli[count]["pagination"]["num_rows"];
if (pageStartIndex > 0)
page = (pageStartIndex/num_rows) + 1;
pattern = "<page>";
cli[count]["cli"] = cli[count]["cli"].replace(new RegExp(pattern, "g"),page);
}
cmds.push( cli[count]["cli"]);
}
this.aqq.insert(keyStr,
{
"query":clone(query),
"cli":(cli[0] ? cmds.join(',') : ""),
"orig_data":clone(orig_data),
"data":clone(data),
"cstm":_is_custom_source,
"aqse":aqse,
"callback":callback
}
);
purge(data, query, tmpdata);
}
if(this._PROTOTYPE == 0 && this.useAsync == true) {
this.fireAsyncExecutions();
return [];
} else if(this._PROTOTYPE == 4) {
var data = [['2','Secondary'],['1','Primary'],['0','Member'],['3','Member']];
var membersData = [];
for(var i=0;i<data.length;i++) {
membersData.push({
'member_id':data[i][0],
'member_role':data[i][1]
});
}
return [{
'name' : 'member_port_filter',
'result' : 'success',
'type': 'dynamic_filter',
'data_type' :'',
'component_title' : '',
'data' : membersData
}]
} else {
stat = WmsHelper.httpRequestII(this.execUiQuery, ("query="+query), true);
if(parseInt(stat.status) != 200 ||
stat.text.length == 0 ||
stat.text.match(/invalid query/i)) {
if(stat.status == 500) {
;
} else {
alert("Status: "+stat.status+
"\n[AQS.getResultSet]: Invalid query...\nQuery:\n"+query);
}
return [];
}
node = stat.dom;
}
if(this._PROTOTYPE == 2) {
var ctxt = {
"mode":this._PROTOTYPE,
"query":query,
"data":data,
"row":row,
"table_prop":{
"max_rows":10
}
};
this.aie.setParentContext(ctxt);
node = this.aie.emulateXmlOutput();
}
out_obj = this.aq.parseXmlQueryOutput(node);
if(data[0].no_component) {
return out_obj;
}
}
}
if(out_obj["flag"]) {
var _iy = 0, rslt_grp = [], grp_src = [], grouping = [];
for(_iy=0; _iy<orig_data.length; _iy++) {
if(orig_data[_iy]["datasrc"]["query_type"] == "custom") {
grouping = {}, grp_src = [];
for(_ix=0; _ix<data.length; _ix++) {
if(data[_ix]["qname"] == orig_data[_iy]["name"]) {
grouping[data[_ix]["name"]] =
clone(out_obj["data"][data[_ix]["name"]]);
grp_src.push(data[_ix]);
}
}
rslt_grp = rslt_grp.concat(this.customSourceHandler(
orig_data[_iy]["name"], "map", grp_src, grouping));
rslt = rslt.concat(rslt_grp);
} else {
rslt = rslt.concat(this.ai.mapOutput([data[_iy]], out_obj["data"]));
}
}
}
purge(out_obj, data, tmpdata, orig_data);
if(aqse != null) {
var status = rslt[0]["result"].toUpperCase() == "SUCCESS" ? true : false;
var csv_str = this.exportUtil.convertToCsv(status, rslt, aqse);
this.exportUtil.submit(csv_str, aqse);
}
if(callback) {
callback(true, rslt);
purge(rslt);
return [];
}
return rslt;
}
this.doExport = function(status, data, aqse) {
var setTitle = true;
if(AQS.exportUtil.requestData && AQS.exportUtil.requestData[0] ) {
if(AQS.exportUtil.StartingRecord > 1) {
setTitle = false;
}
AQS.exportUtil.csv_str += AQS.exportUtil.convertToCsv(status, data, setTitle);
if(AQS.exportUtil.requestData &&data[0].data.rows.length == AQS.exportUtil.requestData[0].pagination.num_rows) {
AQS.exportUtil.StartingRecord = AQS.exportUtil.StartingRecord + 100;
AQS.exportUtil.requestData[0].pagination.start_row_index = AQS.exportUtil.requestData[0].pagination.start_row_index + 100;
AQS.getResultSet(AQS.exportUtil.requestData, AQS.exportUtil.callback, AQS.exportUtil.row, AQS.exportUtil.aqse);
} else {
delete(AQS.exportUtil.requestData);
delete(AQS.exportUtil.row);
delete(AQS.exportUtil.aqse);
AQS.exportUtil.submit(AQS.exportUtil.csv_str, aqse);
AQS.exportUtil.callback();
delete(AQS.exportUtil.callback);
}
} else {
var csv_str = AQS.exportUtil.convertToCsv(status, data,setTitle);
AQS.exportUtil.submit(csv_str, aqse);
}
return;
}
this.isDependencyOk = function(d) {
if(d == null)
return true;
var crole=false, lfeature=false, murole=false, model=false, negateModelCheck=false;platform=true, lems=true;
crole    = this.ai.validateContent(d["controller_role"], "controller_role");
lfeature = this.ai.validateContent(d["license_feature"], "license_feature");
if(lfeature) {
lEnablefeature = this.ai.validateContent(d["enable_feature"], "enable_feature");
}
murole   = this.ai.validateContent(d["mgmt_user_role"], "mgmt_user_role");
lems     = this.ai.validateContent(d["ems_enabled"], "ems_enabled");
if((d['model'] != null) && (d["model"].length > 0) && (d["model"].charAt(0) == '!')) {
negateModelCheck = true;
d["model"] = d["model"].substr(1);
}
model    = this.ai.validateContent(d["model"],"model");
if(negateModelCheck == true) {
model = !model;
d["model"] = "!"+d["model"];
}
return ((crole && lfeature && lEnablefeature && murole && model && platform && lems) == true);
}
this.controllerOEMLabel = function() {
return WebUtil.switchKeyword;
}
this.controllerOEMLabel_LicensePopup = function() {
return this.controllerOEMLabel()+"-Based Licenses";
}
this.getColumnHeaders = function(dev_type, datasrc,currStateInfo) {
this.setPrototype();
if(this._PROTOTYPE == 4) {
var headers = [
{
"keys":"cv_name",
"values":"Name",
"mandatory":true
}
];
} else {
var headers = this.ai.getColumnHeaders(dev_type, datasrc,currStateInfo);
var flag = (headers.length > 0) ? true : false;
if(dev_type == "mon_bssid" && flag == true) {
var ix=0;
for(ix=0; ix<headers.length; ix++) {
if(headers[ix]["keys"] == "wms_event_count") {
break;
}
}
headers.splice(ix, 1);
}
}
return headers;
}
this.getOperatorLists = function() {
return this.ai.opList;
}
this.getFilterProperty = function(d, dev_type,datasrc) {
this.setPrototype();
if(this._PROTOTYPE == 4) {
return [];
} else {
return this.ai.getFilterProperty(d, dev_type,datasrc);
}
}
this.getEnumValue = function(method) {
if(method && method.length > 0) {
return this.cfgEnum[method];
}
return -1;
}
this.execMethod = function(obj_filter, method) {
var obj_filter = obj_filter;
var obj = clone(obj_filter)
var ix = 0, err = "", cfg_enum = this.getEnumValue(obj["method"]);
if(obj["filter"]) {
var fName = "";
if(obj["filter"]["filter_list"]) {
var rep = this.ai.getUiProperty("fw_web_cc_rep","fw_visiblity_rec")["field_list"]["enum_details"];
var repObj = {};
for(var k in rep ){
repObj[rep[k]["display_string"]] = rep[k]["identifier"].replace("_" , "-");
}
for(var i = 0;i<obj["filter"]["filter_list"].length;i++){
var fObj = obj["filter"]["filter_list"][i];
fName = fObj["name"];
if(fName == "fw_web_cc_rep" && fObj["disp_string"] && repObj[fObj["disp_string"]]) {
fObj["disp_string"] = repObj[fObj["disp_string"]];
fObj["value"] = fObj["disp_string"];
obj["filter"]["filter_list"][i] = fObj;
break;
}
}
}
eval("AQS."+obj["method"]+"("+JSON.stringify(obj["filter"])+")");
return {"flag":true};
}
var cmd = this.aq.buildActionCommand(obj["src"], cfg_enum);
for(ix=0; ix<cmd.length; ix++) {
if(cmd[ix] == "?") {
alert("Cannot execute empty command!!");
return null;
}
var xDoc = WebUtil.execXml(WebUtil.execCommandsContextXml+"?"+cmd[ix]);
if(xDoc) {
err  = WebUtil.anyError(WebUtil.getResult(xDoc));
if(err && err.length > 0) {
return {"flag":false, "error":err};
}
}
}
return {"flag":true};
}
this.getTimestamp = function() {
return this.ai.getTimestamp();
}
this.getObjectPropertyData = function(datasrc, row, callback) {
var ix=0, ncols = [], all_columns = this.ai.getColumnHeaders(datasrc["device_type"]);
var data = {"datasrc":datasrc, "filter":{"filter_prop":{"operator":"and"}, "filter_list":[]},
"name":"", "type":"detailed_property_sheet"};
var filterProperty = this.ai.getObjectPropertySheetFilter(datasrc["device_type"]);
var _cstmProcessingColumn = "";
for(ix=0; ix<all_columns.length; ix++) {
if((datasrc["device_type"] == "mon_bssid") &&
(all_columns[ix]["keys"] == "mon_sta_count")) {
continue;
}
var _ui_prop = this.ai.getUiProperty(all_columns[ix]["keys"], datasrc["device_type"]);
var _cstm_processing = this.ai.isCustomProcessing(_ui_prop);
if(_cstm_processing["flag"] == true) {
if(_cstmProcessingColumn.length == 0) {
_cstmProcessingColumn = _cstm_processing["rheader"];
} else {
_cstmProcessingColumn += " " + _cstm_processing["rheader"];
}
}
ncols.push(all_columns[ix]["keys"]);
}
if(_cstmProcessingColumn.length > 0) {
ncols = ncols.concat(_cstmProcessingColumn.split(" "));
}
data["filter"]["filter_list"].push(
{
"name":row["field_name"],
"sort_by":"",
"operator":filterProperty["operator"],
"value":row["value"]
}
);
var rslt = null, _ui_prop = this.ai.getUiProperty(filterProperty["key_field"],
datasrc["device_type"]);
data["datasrc"]["columns"] = {"column":(clone(ncols))};
data["datasrc"]["sort_by_field"] = filterProperty["key_field"];
data["datasrc"]["sort_order"]    = _ui_prop["data_type"]["default_sort_order"];
data["name"] = "mwips_sta";
rslt = this.getSyncResultSet([data], row);
purge(data, filterProperty, _cstmProcessingColumn, all_columns);
return rslt;
}
this.registerBasenameMapping = function(obj) {
this.basenameMapping = clone(obj["map"]);
var flag = this.basenameMapping.length == obj["map"].length;
return {"flag":flag};
}
this.setDataSrcSortBy = function(src, dest) {
if(src["datasrc"]["sort_col_by"] != null) {
var _f_ui_prop = this.ai.getUiProperty(src["datasrc"]["sort_col_by"], src["datasrc"]["device_type"]);
var sort_order = _f_ui_prop["data_type"]["default_sort_order"];
if (src.type=="headless_table") {
sort_order = src.datasrc.sort_col_order;
}
dest["filter"]["filter_list"].push({
"name":src["datasrc"]["sort_col_by"],
"sort_by":sort_order
});
}
return;
}
this.setDataSrcFilters = function(src, dest) {
if(((src["filter"]["filter_list"].length > 0) && !(src['name'].match(/^comp_ap_summary/))) ||
src["datasrc"]["filters"] == null || src["datasrc"]["filters"]["filter"] == null) {
this.setDataSrcSortBy(src, dest);
return ;
}
this.setDataSrcSortBy(src, dest);
var ix = 0, _global_op = "and", _ptr = src["datasrc"]["filters"]["filter"];
if(src["datasrc"]["filters"]["global_operator"] != null) {
_global_op = src["datasrc"]["filters"]["global_operator"];
}
if(_ptr instanceof Array) {
for(ix=0; ix<_ptr.length; ix++) {
var _to_cp_filter = clone(_ptr[ix]);
dest["filter"]["filter_prop"]["operator"] = _global_op;
dest["filter"]["filter_list"].push(_to_cp_filter);
}
} else if(_ptr instanceof Object) {
var _to_cp_filter = clone(_ptr);
dest["filter"]["filter_prop"]["operator"] = _global_op;
dest["filter"]["filter_list"].push(_to_cp_filter);
}
}
this.getFilterLabel = function(field_name) {
var rslt = "", field = null;
if((field = this.ai.getFieldNameProperty(field_name)) != null) {
var dvctype = this.ai.getDeviceTypeByFieldName(field_name);
if(dvctype != null) {
rslt = field["display_props"]["display_string"];
}
}
return rslt;
}
this.getFilterValue = function(field_name, value, device_type) {
if(field_name == null || field_name == "") {
return (value ? value : "");
}
var dtype = "";
if(device_type == null || device_type == "") {
dtype = this.ai.getDeviceTypeByFieldName(field_name);
}
var _ui_prop = this.ai.getUiProperty(field_name, dtype);
if(this.ai.isPercentType(_ui_prop)) {
var _tmp = {"formatting":"", "value":value+"/100"};
this.ai.setUiPercentValues(_tmp, _ui_prop, true);
return _tmp["value"];
}
return this.ai.getDataValue(_ui_prop, value, true);
}
this.getFilterFormatting = function(field_name, device_type) {
if(field_name == null || field_name == "") {
return "";
}
if(device_type == null || device_type == "") {
device_type = this.ai.getDeviceTypeByFieldName(field_name);
}
var _ui_prop = this.ai.getUiProperty(field_name, device_type);
if(this.ai.isPercentType(_ui_prop)) {
_tmp = {"formatting":"", "value":"0/0"};
this.ai.setUiPercentValues(_tmp, _ui_prop, true);
return _tmp["formatting"];
} else {
return this.ai.setUiProperty(_ui_prop, "formatting");
}
return "";
}
this.isKeyFilter = function(device_type, field_name) {
return this.ai.isKeyFilter(device_type, field_name);
}
this.getDisplayKeyFilter = function(device_type, field_name, value) {
return this.ai.separateKeyFilter(device_type, field_name, value);
}
this.getDeviceKeyField = function(dtype) {
var key_field = this.ai["devList"][dtype]["key_field"];
return key_field == null ? "" : key_field;
}
this.getDeviceType = function(fname) {
var dvc_type = this.ai.getDeviceTypeByFieldName(fname);
return (dvc_type == null ? "" : dvc_type);
}
this.getUiValueDisplayStr = function(field_name, field_value) {
if(field_name == null || field_value == null) {
return field_value ? field_value : "";
}
return this.ai.getDataValue(field_name, field_value);
}
this.getFieldnameByView = function(device_type, view_name) {
if(device_type == null || device_type.toString().length == 0) {
return "";
}
var _category = this.ai.getFieldnameByView(device_type, view_name);
if(_category != null) {
return _category["fields"].join(" ");
}
return "";
}
this.getDefaultPage = function() {
return ArciHelper.getDefaultPageDashboard();
}
this.getUsagePage = function() {
var page = "";
var lfeature = this.ai.validateContent("WLAN_SECURITY_GW", "license_feature");
if(lfeature && WebUtil.isFeatureEnabled('pef')) {
page = "new_nwsu";
} else {
page = "new_nwsu_pef_disabled";
}
var _model = WebUtil.getSwitchModel();
if( _model.indexOf("Aruba65") >= 0 || _model.indexOf("Aruba62") >= 0 ) {
page = "new_nwsu_pef_disabled_65x";
}
return page;
}
this.getFirewallPage = function() {
var model = WebUtil.getSwitchModel();
var isPefNgLicenseInstalled = this.ai.validateContent("WLAN_SECURITY_GW", "license_feature");
if(isPefNgLicenseInstalled) {
if(WebUtil.isFeatureEnabled('pef')) {
if( !(/^Aruba(?:62|65|32|34|36|60)/.test(model))) {
if(WebUtil.isFeatureEnabled('dpi')) {
return "fw_porfidio";
} else {
return "fw_porfidio_dpi_disabled";
}
} else {
return "fw_summary";
}
} else {
return "fw_disabled";
}
}
}
this.getWanPage = function () {
var controller_type = WebUtil.controllerType();
var uplink_status   = WebUtil.uplinkStatus();
if ( (controller_type.toLowerCase() === "branch" || controller_type==="local") && uplink_status===true ) {
return "wan_uplink1";
}
return "";
};
this.enableFirewallVisibility = function() {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?firewall-Visibility");
}
this.enableDPI = function() {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?firewall dpi");
}
this.enableWebCC = function() {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?firewall web-cc");
}
this.enableIPClassification = function() {
var retDoc = WebUtil.execXml(WebUtil.execCommandContextXml+"?firewall ip-classification");
}
this.getCorvinaSummaryPage = function() {
if(ArciHelper.isStack)
return "cv_stack";
else
return "cv_summary";
}
this.getDrilldownList = function(device_type, data) {
return this.ai.getDrillDownList(device_type,
data["filter"],
data["data"]["datasrc"]["group_by"],
data["type"]);
}
this.getGroupByDisplayString = function(fname) {
var dvc_type = this.ai.getDeviceTypeByFieldName(fname);
var ui_prop = null, disp_field = this.ai.getDisplayField(fname, dvc_type);
if(disp_field != null) {
ui_prop = this.ai.getUiProperty(disp_field, dvc_type);
} else {
ui_prop = this.ai.getUiProperty(fname, dvc_type);
}
return this.ai.getUiDispString(ui_prop["disp_prop"]);
}
this.getEmailSupport = function() {
return oem_supportemail;
}
this.getPefTabList = function(data) {
return this.ArubaUI.getPefTabList(data);
}
this.getPefHeadLessTableList = function(data) {
return this.ai.getPefHeadLessTableList(data);
}
this.getFieldCategories = function(data) {
return this.ai.getFieldCategories(data);
}
this.customDialogRenderFunc = function () {
rolePol.initData();
var buf = rolePol.showAll();
return buf;
};
this.customDialogPostRenderFunc = function () {
rolePol.initAll();
rolePol.updateButtonState();
};
this.customDialogExecFunc = function () {
rolePol.apply();
};
this.appRFBlockUnblock = function(filters) {
var applyRF = this.convertFilterForAppRF(filters);
if($.isEmptyObject(applyRF)) {
var data = datadef.get(applyRF,null, 0);
datadef.applyRF = applyRF;
data["selected-role"] = applyRF["role_name"] || "";
data["selected-app-cat"] = applyRF["category_name"] || "";
data["selected-application"] = applyRF["app_name"] || "";
exd.getBlockDialog(data);
exd.setCallback(pushconfig.blockCmds);
} else {
var data = datadef.get(applyRF,null, 0);
datadef.applyRF = applyRF;
data["selected-role"] = applyRF["role_name"];
data["selected-app-cat"] = applyRF["category_name"];
data["selected-application"] = applyRF["app_name"];
exd.getBlockDialog(data);
exd.setCallback(pushconfig.blockCmds);
}
}
this.appRFThrottle = function(filters) {
var applyRF = this.convertFilterForAppRF(filters);
var pageID =  window.location.hash.split("/")[0];
var cmdKey = (pageID == "#fw_porfidio_wc") ? "web-cc" : "dpi";
var data = datadef.get(applyRF,'show '+cmdKey+' global-bandwidth-contract all', 1);
datadef.applyRF = applyRF;
data["selected-role"] = applyRF["role_name"] || "";
data["selected-app-cat"] = applyRF["category_name"] || "";
data["selected-application"] = applyRF["app_name"] || "";
exd.getThrottleDialog(data);
exd.setCallback(pushconfig.throttleCmds)
}
this.appRFQos = function(filters) {
var applyRF = this.convertFilterForAppRF(filters);
var data = datadef.get(applyRF,'show rights', 0, 'qos');
datadef.applyRF = applyRF;
data["selected-role"] = applyRF["role_name"];
data["selected-app-cat"] = applyRF["category_name"];
data["selected-application"] = applyRF["app_name"];
exd.getQosDialog(data);
exd.setCallback(pushconfig.qos);
}
this.convertFilterForAppRF = function(filters) {
var result = {
"category_name":"",
"role_name":"",
"app_name":""
};
var nameMapping = {};
nameMapping = {
"app_category_id": "category_name",
"client_role_name":"role_name",
"app_id": "app_name",
"web_cc_cat": "category_name",
"fw_web_cc_rep": "app_name"
};
if(filters && filters.filter_list) {
$.each(filters.filter_list, function(index, filter){
if(!filter.sort_by) {
if(nameMapping[filter["name"]]) {
result[nameMapping[filter["name"]]] = (filter["disp_string"] ? filter["disp_string"] : filter["value"]);
}
}
});
}
return result;
}
}
var AQS = new ArubaQueryService("", ArubaDataModel, ArubaUI, ArubaQuery);
try {
AQS.aqsXmlRpc = JsxwXmlRpc.createXMLHttpRequest();
} catch(e) {
AQS.aqsXmlRpc = null;
alert("Failed to create XMLHttpRequest object: \n"+
e.message ? e.message : "[Unknown Error]");
}
