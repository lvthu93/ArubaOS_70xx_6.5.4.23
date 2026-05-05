var dataParser = function() {
return {
parse : function(xml) {
if(!xml) {
return null;
}
var len_i,
len_j,
len_m,
t_l,
p_data,
json_data,
tab_list = [],
tab_data_obj = {},
tab_data_items,
item,
keys,
start,
tab_data_item_obj = {};
json_data = $.xml2json(xml);
t_l  = json_data.t || [];
p_data = json_data.data || {};
if(t_l instanceof Object && !(t_l instanceof Array)) {
t_l = [t_l];
}
len_m = t_l.length;
for(var m = 0; m < len_m; m++) {
start = null;
tab_data_obj = {};
tab_data_obj.key = t_l[m].tn;
tab_data_obj.data = [];
tab_data_items = t_l[m].r || [];
if (tab_data_items.constructor === Object){
var temp = tab_data_items;
tab_data_items = [];
tab_data_items.push(temp);
}
if(t_l[m].th){
keys = t_l[m].th.h;
}else{
keys = t_l[m].r[0].c;
start = 1
}
len_i = tab_data_items.length ;
tab_data_obj.keys = keys;
for(var i = start || 0; i < len_i; i++) {
tab_data_item_obj = {};
item = tab_data_items[i].c;
len_j = item.length;
for(var j = 0; j < len_j; j++) {
tab_data_item_obj[keys[j].toLowerCase()] = item[j];
}
tab_data_obj.data.push(tab_data_item_obj);
}
tab_list.push(tab_data_obj);
}
return {p_data : p_data, tab_data : tab_list};
},
filter : function(data, cols) {
var ret_data, obj, len
if(!cols || cols.length <= 0 ){
return data;
}
var ret_data = [];
len = data.length;
for(var i = 0; i < len; i++) {
obj = {}
for(var j= 0; j< cols.length; j++) {
obj[cols[j]] = data[i][cols[j]];
}
ret_data.push(obj);
}
return ret_data;
}
}
}();
