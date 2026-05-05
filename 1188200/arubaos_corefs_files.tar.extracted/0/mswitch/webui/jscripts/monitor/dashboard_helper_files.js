(function ($) {
'use strict';
if (!window.console) {
window.console = {};
}
if (!window.console.error) {
window.console.error = function () {};
}
if (!window.console.log) {
window.console.log = window.console.error;
}
if (!window.console.trace) {
window.console.trace = window.console.log;
}
window.console.traceError = function (message, error) {
var params = [],
arg,
i;
for (i = 0; i < arguments.length; i+=1) {
arg = arguments[i];
params.push(arg.toString ? arg.toString() : arg);
if (arg.stack) {
params.push('\n');
params.push(arg.stack);
}
}
if (!window.console.error.apply) {
window.console.error = Function.prototype.bind.call(window.console.error, window.console);
}
window.console.error.apply(window.console, params);
};
if ($.safeEach) {
throw new Error("$.safeEach already defined!!");
} else {
$.safeEach = function (object, fn) {
if (!object) {
throw new Error('safeEach: object must not be null. Received: ' + object);
}
var key,
i,
len = object.length,
isObj = len === undefined || $.isFunction(object);
if (isObj) {
for (key in object) {
if (object.hasOwnProperty(key)) {
if (fn(key, object[key]) === false) {
break;
}
}
}
} else {
for (i = 0; i < len; i++) {
if (fn(i, object[i]) === false) {
break;
}
}
}
};
}
var NUMERIC_SYMBOLS = ['k', 'M', 'G', 'T', 'P', 'E']
if ($.scaleValue) {
throw new Error("$.safeEach already defined!!");
} else {
$.scaleValue = function (value, precision) {
if (!value) {
return value;
}
if (!precision) {
precision = 3;
}
var numValue = Number(value);
if (isNaN(numValue)) {
return value;
}
if (numValue < 1000) {
return numValue.toFixed(0);
}
var nbK = Math.floor(Math.log(numValue) / Math.log(1000));
if (nbK > NUMERIC_SYMBOLS.length) {
nbK = NUMERIC_SYMBOLS.length;
}
var scaledValue = numValue / Math.pow(1000, nbK);
var symbol = nbK > 0 ? NUMERIC_SYMBOLS[nbK - 1] : '';
return Number(scaledValue).toPrecision(precision) + symbol;
}
}
}(jQuery));
CountryCode = function (countryDefRow) {
this._countryDefRow = countryDefRow;
}
$.extend(CountryCode.prototype, {
getIso2charCode: function () {
return this._countryDefRow[0];
},
getIso3charCode: function () {
return this._countryDefRow[1];
},
getMonName: function () {
return this._countryDefRow[2];
},
getName: function () {
return this._countryDefRow[3];
}
});
$.extend(CountryCode, {
_definitions: [
["AD", "AND", "andorra", "Andorra"],
["AE", "ARE", "uae", "United Arab Emirates"],
["AF", "AFG", "afghanistan", "Afghanistan"],
["AG", "ATG", "antigua", "Antigua and Barbuda"],
["AI", "AIA", "anguilla", "Anguilla"],
["AL", "ALB", "albania", "Albania"],
["AM", "ARM", "armenia", "Armenia"],
["AO", "AGO", "angola", "Angola"],
["AQ", "ATA", "antarctica", "Antarctica"],
["AR", "ARG", "argentina", "Argentina"],
["AS", "ASM", "american-samoa", "American Samoa"],
["AT", "AUT", "austria", "Austria"],
["AU", "AUS", "australia", "Australia"],
["AW", "ABW", "aruba", "Aruba"],
["AX", "ALA", "aland-islands", "Aland Islands"],
["AZ", "AZE", "azerbaijan", "Azerbaijan"],
["BA", "BIH", "bosnia", "Bosnia and Herzegovina"],
["BB", "BRB", "barbados", "Barbados"],
["BD", "BGD", "bangladesh", "Bangladesh"],
["BE", "BEL", "belgium", "Belgium"],
["BF", "BFA", "burkina faso", "Burkina Faso"],
["BG", "BGR", "bulgaria", "Bulgaria"],
["BH", "BHR", "bahrain", "Bahrain"],
["BI", "BDI", "berundi", "Burundi"],
["BJ", "BEN", "benin", "Benin"],
["BL", "BLM", "saint-bartelemey", "Saint Barthélemy"],
["BM", "BMU", "bermuda", "Bermuda"],
["BN", "BRN", "brunei", "Brunei Darussalam"],
["BO", "BOL", "bolivia", "Bolivia  (Plurinational State of)"],
["BQ", "BES", "bonaire", "Bonaire (Sint Eustatius and Saba)"],
["BR", "BRA", "brazil", "Brazil"],
["BS", "BHS", "bahamas", "Bahamas"],
["BT", "BTN", "bhutan", "Bhutan"],
["BV", "BVT", "bouvet-island", "Bouvet Island"],
["BW", "BWA", "botswana", "Botswana"],
["BY", "BLR", "belarus", "Belarus"],
["BZ", "BLZ", "belize", "Belize"],
["CA", "CAN", "canada", "Canada"],
["CC", "CCK", "cocos-islands", "Cocos (Keeling) Islands"],
["CD", "COD", "congo-dr", "Congo (the Democratic Republic of the)"],
["CF", "CAF", "central-african-republic", "Central African Republic"],
["CG", "COG", "congo", "Congo"],
["CH", "CHE", "switzerland", "Switzerland"],
["CI", "CIV", "ivory-coast", "Cote d'Ivoire !Côte d'Ivoire"],
["CK", "COK", "cook-islands", "Cook Islands"],
["CL", "CHL", "chile", "Chile"],
["CM", "CMR", "cameroon", "Cameroon"],
["CN", "CHN", "china", "China"],
["CO", "COL", "colombia", "Colombia"],
["CR", "CRI", "costa-rica", "Costa Rica"],
["CU", "CUB", "cuba", "Cuba"],
["CV", "CPV", "cape-verde", "Cabo Verde"],
["CW", "CUW", "curacao", "Curaçao"],
["CX", "CXR", "christman-island", "Christmas Island"],
["CY", "CYP", "cyprus", "Cyprus"],
["CZ", "CZE", "czech", "Czech Republic"],
["DE", "DEU", "germany", "Germany"],
["DJ", "DJI", "djibouti", "Djibouti"],
["DK", "DNK", "denmark", "Denmark"],
["DM", "DMA", "dominica", "Dominica"],
["DO", "DOM", "dominica", "Dominican Republic"],
["DZ", "DZA", "algeria", "Algeria"],
["EC", "ECU", "ecuador", "Ecuador"],
["EE", "EST", "estonia", "Estonia"],
["EG", "EGY", "egypt", "Egypt"],
["EH", "ESH", "western-sahara", "Western Sahara"],
["ER", "ERI", "eritrea", "Eritrea"],
["ES", "ESP", "spain", "Spain"],
["ET", "ETH", "ethiopia", "Ethiopia"],
["FI", "FIN", "finland", "Finland"],
["FJ", "FJI", "fiji", "Fiji"],
["FK", "FLK", "falkland-islands", "Falkland Islands (Malvinas)"],
["FM", "FSM", "micronesia", "Micronesia (Federated States of)"],
["FO", "FRO", "faroe-islands", "Faroe Islands"],
["FR", "FRA", "france", "France"],
["GA", "GAB", "gabon", "Gabon"],
["GB", "GBR", "united-kingdom", "United Kingdom of Great Britain and Northern Ireland"],
["GD", "GRD", "grenada", "Grenada"],
["GE", "GEO", "georgia", "Georgia"],
["GF", "GUF", "french-guiana", "French Guiana"],
["GG", "GGY", "guernsey", "Guernsey"],
["GH", "GHA", "ghana", "Ghana"],
["GI", "GIB", "gibraltar", "Gibraltar"],
["GL", "GRL", "greenland", "Greenland"],
["GM", "GMB", "gambia", "Gambia"],
["GN", "GIN", "guinea", "Guinea"],
["GP", "GLP", "guadeloupe", "Guadeloupe"],
["GQ", "GNQ", "equatorial-guinea", "Equatorial Guinea"],
["GR", "GRC", "greece", "Greece"],
["GS", "SGS", "south-georgia", "South Georgia and the South Sandwich Islands"],
["GT", "GTM", "guatemala", "Guatemala"],
["GU", "GUM", "guam", "Guam"],
["GW", "GNB", "guinea-bissau", "Guinea-Bissau"],
["GY", "GUY", "guyana", "Guyana"],
["HK", "HKG", "hong-kong", "Hong Kong"],
["HM", "HMD", "heard-island", "Heard Island and McDonald Islands"],
["HN", "HND", "honduras", "Honduras"],
["HR", "HRV", "crotia", "Croatia"],
["HT", "HTI", "haiti", "Haiti"],
["HU", "HUN", "hungary", "Hungary"],
["ID", "IDN", "indonesia", "Indonesia"],
["IE", "IRL", "ireland", "Ireland"],
["IL", "ISR", "israel", "Israel"],
["IM", "IMN", "isle-of-man", "Isle of Man"],
["IN", "IND", "india", "India"],
["IO", "IOT", "british indian ocean territory", "British Indian Ocean Territory"],
["IQ", "IRQ", "iraq", "Iraq"],
["IR", "IRN", "iran", "Iran (Islamic Republic of)"],
["IS", "ISL", "iceland", "Iceland"],
["IT", "ITA", "italy", "Italy"],
["JE", "JEY", "jersey", "Jersey"],
["JM", "JAM", "jamaica", "Jamaica"],
["JO", "JOR", "jordan", "Jordan"],
["JP", "JPN", "japan", "Japan"],
["KE", "KEN", "kenya", "Kenya"],
["KG", "KGZ", "kyrgyzstan", "Kyrgyzstan"],
["KH", "KHM", "cambodia", "Cambodia"],
["KI", "KIR", "kiribati", "Kiribati"],
["KM", "COM", "comoros", "Comoros"],
["KN", "KNA", "saint-kitts", "Saint Kitts and Nevis"],
["KP", "PRK", "north-korea", "Korea (Democratic People's Republic of)"],
["KR", "KOR", "south-korea", "Korea (Republic of)"],
["KW", "KWT", "kuwait", "Kuwait"],
["KY", "CYM", "cayman-islands", "Cayman Islands"],
["KZ", "KAZ", "kazakhstan", "Kazakhstan"],
["LA", "LAO", "lao-republic", "Lao People's Democratic Republic"],
["LB", "LBN", "lebanon", "Lebanon"],
["LC", "LCA", "saint-lucia", "Saint Lucia"],
["LI", "LIE", "liechtenstein", "Liechtenstein"],
["LK", "LKA", "sri-lanka", "Sri Lanka"],
["LR", "LBR", "liberia", "Liberia"],
["LS", "LSO", "lesotho", "Lesotho"],
["LT", "LTU", "lithuania", "Lithuania"],
["LU", "LUX", "luxembourg", "Luxembourg"],
["LV", "LVA", "latvia", "Latvia"],
["LY", "LBY", "libya", "Libya"],
["MA", "MAR", "morocco", "Morocco"],
["MC", "MCO", "monaco", "Monaco"],
["MD", "MDA", "moldova", "Moldova (Republic of)"],
["ME", "MNE", "montenegro", "Montenegro"],
["MF", "MAF", "saint-martin", "Saint Martin (French part)"],
["MG", "MDG", "madagascar", "Madagascar"],
["MH", "MHL", "marshall-islands", "Marshall Islands"],
["MK", "MKD", "macedonia", "Macedonia (the former Yugoslav Republic of)"],
["ML", "MLI", "mali", "Mali"],
["MM", "MMR", "myanmar", "Myanmar"],
["MN", "MNG", "mongolia", "Mongolia"],
["MO", "MAC", "macao", "Macao"],
["MP", "MNP", "mariana-islands", "Northern Mariana Islands"],
["MQ", "MTQ", "martinique", "Martinique"],
["MR", "MRT", "mauritania", "Mauritania"],
["MS", "MSR", "montserrat", "Montserrat"],
["MT", "MLT", "malta", "Malta"],
["MU", "MUS", "mauritius", "Mauritius"],
["MV", "MDV", "maldives", "Maldives"],
["MW", "MWI", "malawi", "Malawi"],
["MX", "MEX", "mexico", "Mexico"],
["MY", "MYS", "malaysia", "Malaysia"],
["MZ", "MOZ", "mozambique", "Mozambique"],
["NA", "NAM", "namibia", "Namibia"],
["NC", "NCL", "new-caledonia", "New Caledonia"],
["NE", "NER", "niger", "Niger"],
["NF", "NFK", "norfolk-island", "Norfolk Island"],
["NG", "NGA", "nigeria", "Nigeria"],
["NI", "NIC", "nicaragua", "Nicaragua"],
["NL", "NLD", "netherlands", "Netherlands"],
["NO", "NOR", "norway", "Norway"],
["NP", "NPL", "nepal", "Nepal"],
["NR", "NRU", "nauru", "Nauru"],
["NU", "NIU", "niue", "Niue"],
["NZ", "NZL", "new-zealand", "New Zealand"],
["OM", "OMN", "oman", "Oman"],
["PA", "PAN", "panama", "Panama"],
["PE", "PER", "peru", "Peru"],
["PF", "PYF", "franch-polynesia", "French Polynesia"],
["PG", "PNG", "papua-new-guinea", "Papua New Guinea"],
["PH", "PHL", "philippines", "Philippines"],
["PK", "PAK", "pakistan", "Pakistan"],
["PL", "POL", "poland", "Poland"],
["PM", "SPM", "poland", "Saint Pierre and Miquelon"],
["PN", "PCN", "pitcairn", "Pitcairn"],
["PR", "PRI", "peurto-rica", "Puerto Rico"],
["PS", "PSE", "palistine", "Palestine (State of)"],
["PT", "PRT", "portugal", "Portugal"],
["PW", "PLW", "palau", "Palau"],
["PY", "PRY", "paraguay", "Paraguay"],
["QA", "QAT", "qatar", "Qatar"],
["RE", "REU", "reunion", "Reunion !Réunion"],
["RO", "ROU", "romania", "Romania"],
["RS", "SRB", "serbia", "Serbia"],
["RU", "RUS", "russia", "Russian Federation"],
["RW", "RWA", "rwanda", "Rwanda"],
["SA", "SAU", "saudi-arabia", "Saudi Arabia"],
["SB", "SLB", "solomon-islands", "Solomon Islands"],
["SC", "SYC", "seychelles", "Seychelles"],
["SD", "SDN", "sudan", "Sudan"],
["SE", "SWE", "sweden", "Sweden"],
["SG", "SGP", "singapore", "Singapore"],
["SH", "SHN", "saint-helena", "Saint Helena (Ascension and Tristan da Cunha)"],
["SI", "SVN", "slovenia", "Slovenia"],
["SJ", "SJM", "svalbard", "Svalbard and Jan Mayen"],
["SK", "SVK", "slovakia", "Slovakia"],
["SL", "SLE", "sierra-leone", "Sierra Leone"],
["SM", "SMR", "san-marino", "San Marino"],
["SN", "SEN", "senegal", "Senegal"],
["SO", "SOM", "somalia", "Somalia"],
["SR", "SUR", "suriname", "Suriname"],
["SS", "SSD", "south-sudan", "South Sudan"],
["ST", "STP", "sao-tome", "Sao Tome and Principe"],
["SV", "SLV", "el-salvador", "El Salvador"],
["SX", "SXM", "sint-maarten", "Sint Maarten (Dutch part)"],
["SY", "SYR", "syria", "Syrian Arab Republic"],
["SZ", "SWZ", "swaziland", "Swaziland"],
["TC", "TCA", "turks-caicos", "Turks and Caicos Islands"],
["TD", "TCD", "chad", "Chad"],
["TF", "ATF", "french-southern-territories", "French Southern Territories"],
["TG", "TGO", "togo", "Togo"],
["TH", "THA", "thailand", "Thailand"],
["TJ", "TJK", "tajikistan", "Tajikistan"],
["TK", "TKL", "tokelau", "Tokelau"],
["TL", "TLS", "east-timor", "Timor-Leste"],
["TM", "TKM", "turkmenistan", "Turkmenistan"],
["TN", "TUN", "tunisia", "Tunisia"],
["TO", "TON", "tonga", "Tonga"],
["TR", "TUR", "turkey", "Turkey"],
["TT", "TTO", "trinidad", "Trinidad and Tobago"],
["TV", "TUV", "tuvalu", "Tuvalu"],
["TW", "TWN", "taiwan", "Taiwan (Province of China)"],
["TZ", "TZA", "tanzania", "Tanzania (United Republic of)"],
["UA", "UKR", "ukraine", "Ukraine"],
["UG", "UGA", "uganda", "Uganda"],
["UM", "UMI", "us-minor-islands", "United States Minor Outlying Islands"],
["US", "USA", "usa", "United States of America"],
["UY", "URY", "uruguay", "Uruguay"],
["UZ", "UZB", "uzbekistan", "Uzbekistan"],
["VA", "VAT", "vatican", "Holy See"],
["VC", "VCT", "saint-vincent", "Saint Vincent and the Grenadines"],
["VE", "VEN", "venezuela", "Venezuela (Bolivarian Republic of)"],
["VG", "VGB", "virgin-islands", "Virgin Islands (British)"],
["VI", "VIR", "virgin-islands", "Virgin Islands (U.S.)"],
["VN", "VNM", "vietnam", "Viet Nam"],
["VU", "VUT", "vanuatu", "Vanuatu"],
["WF", "WLF", "wallis-futuna", "Wallis and Futuna"],
["WS", "WSM", "samoa", "Samoa"],
["YE", "YEM", "yemen", "Yemen"],
["YT", "MYT", "mayotte", "Mayotte"],
["ZA", "ZAF", "south-africa", "South Africa"],
["ZM", "ZMB", "zambia", "Zambia"],
["ZW", "ZWE", "zimbabwe", "Zimbabwe"]
],
_mapping: {},
fromDefValue: function (defIndex, defValue) {
if (!defValue) {
return null;
}
if (this._mapping[defValue]) {
return this._mapping[defValue];
}
var i,
currDef;
for (i = 0; i < this._definitions.length; i += 1) {
currDef = this._definitions[i];
if (defValue === currDef[defIndex]) {
var countryCode = new CountryCode(currDef);
this._mapping[defValue] = countryCode;
return countryCode;
}
}
return null;
},
fromMonDesc: function (monDesc) {
return this.fromDefValue(2, monDesc);
},
fromIso2charCode: function (iso2charCode) {
return this.fromDefValue(0, iso2charCode);
},
fromIso2charTo3charCode: function (iso2charCode) {
var country = this.fromDefValue(0, monDesc);
if (!country) {
return null;
}
return country.getIso3charCode();
}
});
function capitalize(text, doStripUnderscore) {
if (doStripUnderscore) {
text = text.replace('_', ' ');
}
text = text.toLowerCase();
var words = text.split(' ');
var capitalizedWords = words.map(function (e) {
return e.charAt(0).toUpperCase() + e.slice(1);
});
return capitalizedWords.join(' ');
}
function mapFwIpReputationTableResponse(fw_ip_reputation_table_response) {
if (!fw_ip_reputation_table_response || !fw_ip_reputation_table_response.row || !fw_ip_reputation_table_response.row.length) {
window.console.error('mapping fw_ip_reputation_table response requires rows of threats masks');
return null;
}
var threatMaskIdx = null,
threatDescIdx = null;
$.safeEach(fw_ip_reputation_table_response.header, function (index, row) {
switch (row) {
case 'fw_ip_rep_thrt_msk':
threatMaskIdx = index;
break;
case 'fw_ip_rep_thrt_desc':
threatDescIdx = index;
break;
}
});
if (threatMaskIdx == null || threatDescIdx == null) {
window.console.error('mapping fw_ip_reputation_table response requires both columns fw_ip_rep_thrt_msk and fw_ip_rep_thrt_desc');
return null;
}
var bitMask,
name,
threatsMapping = {};
$.safeEach(fw_ip_reputation_table_response.row, function (index, row) {
bitMask = row[threatMaskIdx];
name = row[threatDescIdx];
threatsMapping[bitMask] = {
bitMask: bitMask,
name: name,
text: name
};
});
return threatsMapping;
}
function decomposeThreatsMask(bitsMask, bitValuesMapping) {
if (!bitsMask || !bitValuesMapping) {
return [];
}
var threats = [];
$.safeEach(bitValuesMapping, function (mask, bitValueDef) {
var res = bitsMask & mask;
if ((bitsMask & mask) !== 0) {
threats.push(bitValueDef);
}
});
return threats;
}
if(typeof(__mon_schema_js_included__) == "undefined") {
__mon_schema_js_included__ = true;
function mon_schema() {
this.globalFilterOperator = {
"and":"and",
"or":"or"
};
this.sortOrder = {
"asc":"asc",
"desc":"desc"
};
this.keywords = {
"this":"this"
};
this.comparativeOperator = {
"equals":"equals",
"not_equals":"not_equals",
"contains":"contains",
"matches":"matches",
"greater_than":"greater_than",
"greater_than_or_equal":"greater_than_or_equal",
"less_than":"less_than",
"less_than_or_equal":"less_than_or_equal",
"range":"range",
"last_x_secs":"last_x_secs",
"in_list":"in_list"
};
this.dataType = {
"mac_address":"mac_address",
"case_insensitive_string":"case_insensitive_string",
"case_sensitive_string":"case_sensitive_string",
"ip_address":"ip_address",
"unsigned_int_8":"unsigned_int_8",
"unsigned_int_16":"unsigned_int_16",
"unsigned_int_32":"unsigned_int_32",
"unsigned_int_64":"unsigned_int_64",
"signed_int_8":"signed_int_8",
"signed_int_16":"signed_int_16",
"signed_int_32":"signed_int_32",
"signed_int_64":"signed_int_64",
"enum1":"enum",
"time":"time",
"timestamp":"timestamp",
"fixed_size_array":"fixed_size_array",
"field_array":"field_array",
"two_dimensional_array":"two_dimensional_array",
"variable_size_array":"variable_size_array",
"bitmask":"bitmask"
};
this.module = {
"stm":"stm",
"wms":"wms",
"auth":"auth",
"mon_ssm":"mon_ssm",
"ssm_deamon":"ssm_deamon",
"amp":"amp",
"mdns":"mdns",
"fw_visibility":"fw_visibility",
"location_server":"location_server",
"ucm":"ucm",
"mon_ofa":"mon_ofa",
"ofa":"ofa",
"hwmon":"hwmon",
"fpapps":"fpapps",
"trapd":"trapd",
"licensemgr":"licensemgr",
"hcm":"hcm"
};
this.fieldCategory = {
"list_cols":"list_cols",
"list_tab_cols":"list_tab_cols",
"default_cols":"default_cols",
"info":"info",
"hardware":"hardware",
"network":"network",
"config":"config",
"rf_stats":"rf_stats",
"mac_stats":"mac_stats",
"misc":"misc",
"classification_details":"classification_details",
"detector_ap":"detector_ap",
"wve_ids":"wve_ids",
"air_quality":"air_quality",
"to_from_client_stats":"to_from_client_stats",
"tx_rx_stats":"tx_rx_stats",
"poe_details":"poe_details",
"details":"details",
"quality":"quality",
"prioritization":"prioritization",
"threats":"threats"
};
this.columnGroup = {
"to_client":"to_client",
"from_client":"from_client",
"promiscous":"promiscous",
"client_match":"client_match",
"main_board_temp":"main_board_temp",
"interface_board_temp":"interface_board_temp",
"amp_board_temp":"amp_board_temp",
"wlan_stats":"wlan_stats",
"endpoint_stats":"endpoint_stats"
};
this.mergedColumnGroup = {
"to_from_client":"to_from_client"
};
this.unit = {
"bps":"bps",
"dBm":"dBm",
"dB":"dB",
"W":"W",
"mW":"mW",
"C":"C",
"RPM":"RPM",
"kbps":"kbps",
"Mbps":"Mbps",
"msec":"msec",
"sec":"sec"
};
this.displayFormatting = {
"kmg":"kmg",
"kmg_rate":"kmg_rate",
"watt":"watt",
"custom_processing":"custom_processing",
"custom_formatting":"custom_formatting",
"percent_bar_kmg":"percent_bar_kmg",
"decimal2":"decimal2"
};
this.bucketsType = {
"equal_width_buckets":"equal_width_buckets",
"variable_width_buckets":"variable_width_buckets"
};
this.columnMap = {
"bytes":"bytes",
"data_throughput":"data_throughput",
"data_throughput_2_4_ghz":"data_throughput_2_4_ghz",
"data_throughput_5_ghz":"data_throughput_5_ghz"
};
this.field = {
"logging_interval":"logging_interval",
"logging_interval_in_millis":"logging_interval_in_millis",
"sys_up_time":"sys_up_time",
"ap_eth_mac_address":"ap_eth_mac_address",
"ap_deployment_mode":"ap_deployment_mode",
"radio_generic_mode":"radio_generic_mode",
"radio_mode":"radio_mode",
"ap_model":"ap_model",
"ap_serial_number":"ap_serial_number",
"ap_name":"ap_name",
"ap_group":"ap_group",
"ap_boot_time":"ap_boot_time",
"ap_uptime":"ap_uptime",
"ap_status":"ap_status",
"ap_provisioned":"ap_provisioned",
"ap_un_provisioned":"ap_un_provisioned",
"ap_ip_address":"ap_ip_address",
"ap_standby_ip":"ap_standby_ip",
"ap_standby":"ap_standby",
"ap_a_ant_gain":"ap_a_ant_gain",
"ap_g_ant_gain":"ap_g_ant_gain",
"master_ip":"master_ip",
"lms_ip":"lms_ip",
"radio_number":"radio_number",
"radio_phy_type":"radio_phy_type",
"radio_ht_phy_type":"radio_ht_phy_type",
"radio_band":"radio_band",
"radio_bssid":"radio_bssid",
"bssid":"bssid",
"ssid":"ssid",
"sta_mac_address":"sta_mac_address",
"anonymous_mac_address":"anonymous_mac_address",
"sta_location_x_by_1000":"sta_location_x_by_1000",
"sta_location_y_by_1000":"sta_location_y_by_1000",
"campus_id":"campus_id",
"campus_name":"campus_name",
"building_id":"building_id",
"building_name":"building_name",
"floor_id":"floor_id",
"floor_name":"floor_name",
"floor_latitude_by_1000":"floor_latitude_by_1000",
"floor_longitude_by_1000":"floor_longitude_by_1000",
"floor_img_path":"floor_img_path",
"floor_img_width":"floor_img_width",
"floor_img_height":"floor_img_height",
"user_uuid":"user_uuid",
"client_ip_address":"client_ip_address",
"client_phy_type":"client_phy_type",
"client_ht_phy_type":"client_ht_phy_type",
"openflow_state":"openflow_state",
"client_user_name":"client_user_name",
"client_user_name_ref":"client_user_name_ref",
"client_user_name_addr":"client_user_name_addr",
"client_dev_type":"client_dev_type",
"client_role_name":"client_role_name",
"blocked_client_role_name":"blocked_client_role_name",
"client_host_name":"client_host_name",
"vlan_id":"vlan_id",
"vlan_flags":"vlan_flags",
"channel":"channel",
"channel_str":"channel_str",
"max_eirp":"max_eirp",
"ap_quality":"ap_quality",
"eirp":"eirp",
"eirp_10x":"eirp_10x",
"noise_floor":"noise_floor",
"arm_ch_qual":"arm_ch_qual",
"client_health":"client_health",
"total_moves":"total_moves",
"successful_moves":"successful_moves",
"steer_capability":"steer_capability",
"rx_phy_events":"rx_phy_events",
"channel_busy":"channel_busy",
"channel_free":"channel_free",
"channel_interference":"channel_interference",
"tx_time":"tx_time",
"rx_me_time":"rx_me_time",
"rx_other_time":"rx_other_time",
"rx_time":"rx_time",
"current_channel_utilization":"current_channel_utilization",
"spectrum_channel_utilization":"spectrum_channel_utilization",
"tx_frames_received_for_transmit":"tx_frames_received_for_transmit",
"tx_frames_dropped":"tx_frames_dropped",
"tx_frames_transmitted":"tx_frames_transmitted",
"tx_bytes_received":"tx_bytes_received",
"tx_bytes_dropped":"tx_bytes_dropped",
"tx_bytes_transmitted":"tx_bytes_transmitted",
"tx_data_throughput":"tx_data_throughput",
"tx_data_throughput_2_4_ghz":"tx_data_throughput_2_4_ghz",
"tx_data_throughput_5_ghz":"tx_data_throughput_5_ghz",
"tx_time_received":"tx_time_received",
"tx_time_dropped":"tx_time_dropped",
"tx_time_transmitted":"tx_time_transmitted",
"tx_data_received_for_transmit":"tx_data_received_for_transmit",
"tx_data_received_for_transmit_2_4_ghz":"tx_data_received_for_transmit_2_4_ghz",
"tx_data_received_for_transmit_5_ghz":"tx_data_received_for_transmit_5_ghz",
"tx_data_dropped":"tx_data_dropped",
"tx_data_dropped_2_4_ghz":"tx_data_dropped_2_4_ghz",
"tx_data_dropped_5_ghz":"tx_data_dropped_5_ghz",
"tx_data_dropped_qualitative":"tx_data_dropped_qualitative",
"tx_data_transmitted":"tx_data_transmitted",
"tx_data_transmitted_2_4_ghz":"tx_data_transmitted_2_4_ghz",
"tx_data_transmitted_5_ghz":"tx_data_transmitted_5_ghz",
"tx_data_retried":"tx_data_retried",
"tx_data_retried_qualitative":"tx_data_retried_qualitative",
"tx_data_transmitted_retried":"tx_data_transmitted_retried",
"tx_time_data_received":"tx_time_data_received",
"tx_time_data_received_2_4_ghz":"tx_time_data_received_2_4_ghz",
"tx_time_data_received_5_ghz":"tx_time_data_received_5_ghz",
"tx_time_data_dropped":"tx_time_data_dropped",
"tx_time_data_transmitted":"tx_time_data_transmitted",
"tx_data_bytes_received_for_transmit":"tx_data_bytes_received_for_transmit",
"tx_data_bytes_dropped":"tx_data_bytes_dropped",
"tx_data_bytes_transmitted":"tx_data_bytes_transmitted",
"tx_data_bytes_transmitted_2_4_ghz":"tx_data_bytes_transmitted_2_4_ghz",
"tx_data_bytes_transmitted_5_ghz":"tx_data_bytes_transmitted_5_ghz",
"tx_bcast_data":"tx_bcast_data",
"tx_ucast_data":"tx_ucast_data",
"tx_mcast_data":"tx_mcast_data",
"tx_bcast_data_2_4_ghz":"tx_bcast_data_2_4_ghz",
"tx_ucast_data_2_4_ghz":"tx_ucast_data_2_4_ghz",
"tx_mcast_data_2_4_ghz":"tx_mcast_data_2_4_ghz",
"tx_bcast_data_5_ghz":"tx_bcast_data_5_ghz",
"tx_ucast_data_5_ghz":"tx_ucast_data_5_ghz",
"tx_mcast_data_5_ghz":"tx_mcast_data_5_ghz",
"tx_avg_data_rate":"tx_avg_data_rate",
"tx_avg_data_rate_2_4_ghz":"tx_avg_data_rate_2_4_ghz",
"tx_avg_data_rate_5_ghz":"tx_avg_data_rate_5_ghz",
"tx_mgmt":"tx_mgmt",
"rx_promisc_total":"rx_promisc_total",
"rx_promisc_good":"rx_promisc_good",
"rx_promisc_bad":"rx_promisc_bad",
"rx_promisc_bytes":"rx_promisc_bytes",
"rx_promisc_data":"rx_promisc_data",
"rx_promisc_data_bytes":"rx_promisc_data_bytes",
"rx_frames_others":"rx_frames_others",
"rx_bytes_others":"rx_bytes_others",
"rx_data_others":"rx_data_others",
"rx_data_bytes_others":"rx_data_bytes_others",
"rx_frames":"rx_frames",
"rx_bytes":"rx_bytes",
"rx_data_throughput":"rx_data_throughput",
"rx_data_throughput_2_4_ghz":"rx_data_throughput_2_4_ghz",
"rx_data_throughput_5_ghz":"rx_data_throughput_5_ghz",
"rx_data":"rx_data",
"rx_data_2_4_ghz":"rx_data_2_4_ghz",
"rx_data_5_ghz":"rx_data_5_ghz",
"rx_data_retried":"rx_data_retried",
"rx_data_retried_qualitative":"rx_data_retried_qualitative",
"rx_data_retried_2_4_ghz":"rx_data_retried_2_4_ghz",
"rx_data_retried_5_ghz":"rx_data_retried_5_ghz",
"rx_time_data":"rx_time_data",
"rx_time_data_2_4_ghz":"rx_time_data_2_4_ghz",
"rx_time_data_5_ghz":"rx_time_data_5_ghz",
"rx_data_bytes":"rx_data_bytes",
"rx_data_bytes_2_4_ghz":"rx_data_bytes_2_4_ghz",
"rx_data_bytes_5_ghz":"rx_data_bytes_5_ghz",
"rx_bcast_data":"rx_bcast_data",
"rx_ucast_data":"rx_ucast_data",
"rx_mcast_data":"rx_mcast_data",
"rx_bcast_data_2_4_ghz":"rx_bcast_data_2_4_ghz",
"rx_ucast_data_2_4_ghz":"rx_ucast_data_2_4_ghz",
"rx_mcast_data_2_4_ghz":"rx_mcast_data_2_4_ghz",
"rx_bcast_data_5_ghz":"rx_bcast_data_5_ghz",
"rx_ucast_data_5_ghz":"rx_ucast_data_5_ghz",
"rx_mcast_data_5_ghz":"rx_mcast_data_5_ghz",
"rx_avg_data_rate":"rx_avg_data_rate",
"rx_avg_data_rate_2_4_ghz":"rx_avg_data_rate_2_4_ghz",
"rx_avg_data_rate_5_ghz":"rx_avg_data_rate_5_ghz",
"total_data_throughput":"total_data_throughput",
"total_data_throughput_2_4_ghz":"total_data_throughput_2_4_ghz",
"total_data_throughput_5_ghz":"total_data_throughput_5_ghz",
"total_bcast_data":"total_bcast_data",
"total_mcast_data":"total_mcast_data",
"total_ucast_data":"total_ucast_data",
"total_bcast_data_2_4_ghz":"total_bcast_data_2_4_ghz",
"total_ucast_data_2_4_ghz":"total_ucast_data_2_4_ghz",
"total_mcast_data_2_4_ghz":"total_mcast_data_2_4_ghz",
"total_bcast_data_5_ghz":"total_bcast_data_5_ghz",
"total_ucast_data_5_ghz":"total_ucast_data_5_ghz",
"total_mcast_data_5_ghz":"total_mcast_data_5_ghz",
"total_data_frames":"total_data_frames",
"total_data_bytes":"total_data_bytes",
"total_data_type_dist":"total_data_type_dist",
"total_data_type_dist_2_4_ghz":"total_data_type_dist_2_4_ghz",
"total_data_type_dist_5_ghz":"total_data_type_dist_5_ghz",
"tx_data_type_dist":"tx_data_type_dist",
"tx_data_type_dist_2_4_ghz":"tx_data_type_dist_2_4_ghz",
"tx_data_type_dist_5_ghz":"tx_data_type_dist_5_ghz",
"rx_data_type_dist":"rx_data_type_dist",
"rx_data_type_dist_2_4_ghz":"rx_data_type_dist_2_4_ghz",
"rx_data_type_dist_5_ghz":"rx_data_type_dist_5_ghz",
"avg_data_rate":"avg_data_rate",
"avg_data_rate_2_4_ghz":"avg_data_rate_2_4_ghz",
"avg_data_rate_5_ghz":"avg_data_rate_5_ghz",
"avg_data_rate_qualitative":"avg_data_rate_qualitative",
"snr":"snr",
"snr_qualitative":"snr_qualitative",
"association_flags":"association_flags",
"speed":"speed",
"max_negotiated_rate":"max_negotiated_rate",
"speed_qualitative":"speed_qualitative",
"ap_count":"ap_count",
"ap_count_down":"ap_count_down",
"ap_count_up":"ap_count_up",
"ap_count_low_usage":"ap_count_low_usage",
"radio_count":"radio_count",
"radio_count_2_4_ghz":"radio_count_2_4_ghz",
"radio_count_5_ghz":"radio_count_5_ghz",
"sta_count":"sta_count",
"sta_count_qualitative":"sta_count_qualitative",
"sta_count_2_4_ghz":"sta_count_2_4_ghz",
"sta_count_5_ghz":"sta_count_5_ghz",
"vap_count":"vap_count",
"ssid_count":"ssid_count",
"tx_data_frame_rate_dist":"tx_data_frame_rate_dist",
"rx_data_frame_rate_dist":"rx_data_frame_rate_dist",
"tx_data_frame_rate_dist_2_4_ghz":"tx_data_frame_rate_dist_2_4_ghz",
"rx_data_frame_rate_dist_2_4_ghz":"rx_data_frame_rate_dist_2_4_ghz",
"tx_data_frame_rate_dist_5_ghz":"tx_data_frame_rate_dist_5_ghz",
"rx_data_frame_rate_dist_5_ghz":"rx_data_frame_rate_dist_5_ghz",
"tx_data_bytes_rate_dist":"tx_data_bytes_rate_dist",
"rx_data_bytes_rate_dist":"rx_data_bytes_rate_dist",
"connection_type_classification":"connection_type_classification",
"wms_probe_type":"wms_probe_type",
"mon_ap":"mon_ap",
"mon_bssid":"mon_bssid",
"mon_ssid":"mon_ssid",
"mon_ap_type":"mon_ap_type",
"mon_radio_phy_type":"mon_radio_phy_type",
"mon_radio_band":"mon_radio_band",
"mon_ap_classification":"mon_ap_classification",
"mon_ap_status":"mon_ap_status",
"mon_is_ibss":"mon_is_ibss",
"mon_ap_encr":"mon_ap_encr",
"mon_ap_encr_auth":"mon_ap_encr_auth",
"mon_ap_encr_cipher":"mon_ap_encr_cipher",
"mon_ap_is_dos":"mon_ap_is_dos",
"mon_ap_current_channel":"mon_ap_current_channel",
"mon_ht_sec_channel":"mon_ht_sec_channel",
"mon_ap_match_conf_level":"mon_ap_match_conf_level",
"mon_ap_match_type":"mon_ap_match_type",
"mon_ap_match_method":"mon_ap_match_method",
"mon_ap_match_name":"mon_ap_match_name",
"mon_ap_match_time":"mon_ap_match_time",
"mon_ap_create_time":"mon_ap_create_time",
"mon_sta":"mon_sta",
"mon_sta_mac_address":"mon_sta_mac_address",
"mon_sta_status":"mon_sta_status",
"mon_sta_classification":"mon_sta_classification",
"mon_sta_phy_type":"mon_sta_phy_type",
"mon_sta_is_ap":"mon_sta_is_ap",
"mon_sta_create_time":"mon_sta_create_time",
"mon_ap_count":"mon_ap_count",
"mon_sta_count":"mon_sta_count",
"probe":"probe",
"probe_count":"probe_count",
"probe_bssid":"probe_bssid",
"probe_ap_name":"probe_ap_name",
"probe_ip_address":"probe_ip_address",
"probe_radio_phy_type":"probe_radio_phy_type",
"wms_event_type":"wms_event_type",
"wms_event_db_id":"wms_event_db_id",
"wms_event_name":"wms_event_name",
"wms_event_target":"wms_event_target",
"wms_event_target_type":"wms_event_target_type",
"wms_event_feature_type":"wms_event_feature_type",
"wms_event_threat_level":"wms_event_threat_level",
"wms_event_feature_action":"wms_event_feature_action",
"wms_event_occurences":"wms_event_occurences",
"wms_event_details":"wms_event_details",
"wms_event_timestamp":"wms_event_timestamp",
"wms_event_setting":"wms_event_setting",
"wms_event_wve":"wms_event_wve",
"wms_event_count":"wms_event_count",
"fqln":"fqln",
"fqln_campus":"fqln_campus",
"fqln_bldg":"fqln_bldg",
"fqln_floor":"fqln_floor",
"system_mac":"system_mac",
"switch_ip":"switch_ip",
"switch_ip_mask":"switch_ip_mask",
"switch_default_gw":"switch_default_gw",
"chasis_serial_number":"chasis_serial_number",
"lif_name":"lif_name",
"lif_admin_state":"lif_admin_state",
"lif_oper_state":"lif_oper_state",
"lif_link_state":"lif_link_state",
"lif_status":"lif_status",
"lif_mtu":"lif_mtu",
"lif_eth_slot":"lif_eth_slot",
"lif_eth_module":"lif_eth_module",
"lif_eth_port":"lif_eth_port",
"ssm_lif_eth_speed":"ssm_lif_eth_speed",
"ssm_lif_eth_duplexity":"ssm_lif_eth_duplexity",
"lif_eth_speed":"lif_eth_speed",
"lif_eth_duplexity":"lif_eth_duplexity",
"lif_eth_media":"lif_eth_media",
"lif_port_id":"lif_port_id",
"lif_eth_capability":"lif_eth_capability",
"lif_poe_capable":"lif_poe_capable",
"lif_sub_type":"lif_sub_type",
"is_mux_port":"is_mux_port",
"poe_status":"poe_status",
"ssm_poe_port_enable":"ssm_poe_port_enable",
"poe_port_enable":"poe_port_enable",
"ssm_poe_port_ppl":"ssm_poe_port_ppl",
"poe_port_ppl":"poe_port_ppl",
"ssm_poe_port_priority":"ssm_poe_port_priority",
"poe_port_priority":"poe_port_priority",
"poe_port_ps_pd_status":"poe_port_ps_pd_status",
"poe_port_ps_pd_status_code":"poe_port_ps_pd_status_code",
"poe_port_ps_pd_class":"poe_port_ps_pd_class",
"poe_port_ps_pd_pwr":"poe_port_ps_pd_pwr",
"poe_lc_power_management_mode":"poe_lc_power_management_mode",
"poe_lc_power_budget":"poe_lc_power_budget",
"poe_lc_power_budget_watts":"poe_lc_power_budget_watts",
"poe_lc_power_guard_band":"poe_lc_power_guard_band",
"poe_lc_power_consumed":"poe_lc_power_consumed",
"system_power_consumed":"system_power_consumed",
"total_power_consumed":"total_power_consumed",
"ifstat_rx_bytes":"ifstat_rx_bytes",
"ifstat_tx_bytes":"ifstat_tx_bytes",
"ifstat_rx_ucast":"ifstat_rx_ucast",
"ifstat_rx_bcast":"ifstat_rx_bcast",
"ifstat_rx_mcast":"ifstat_rx_mcast",
"ifstat_tx_ucast":"ifstat_tx_ucast",
"ifstat_tx_bcast":"ifstat_tx_bcast",
"ifstat_tx_mcast":"ifstat_tx_mcast",
"ifstat_total_ucast":"ifstat_total_ucast",
"ifstat_total_bcast":"ifstat_total_bcast",
"ifstat_total_mcast":"ifstat_total_mcast",
"ifstat_rx_frames":"ifstat_rx_frames",
"ifstat_tx_frames":"ifstat_tx_frames",
"ifstat_tx_collisions":"ifstat_tx_collisions",
"ifstat_rx_crc_errors":"ifstat_rx_crc_errors",
"ifstat_rx_align_errors":"ifstat_rx_align_errors",
"ifstat_rx_errors":"ifstat_rx_errors",
"ifstat_total_errors":"ifstat_total_errors",
"ifstat_tx_usage":"ifstat_tx_usage",
"ifstat_rx_usage":"ifstat_rx_usage",
"ifstat_error_dist":"ifstat_error_dist",
"ifstat_data_type_dist":"ifstat_data_type_dist",
"firmware":"firmware",
"platform_model":"platform_model",
"radio_count_potential_issues":"radio_count_potential_issues",
"radio_count_low_usage":"radio_count_low_usage",
"radio_count_high_noise_floor_2_4_ghz":"radio_count_high_noise_floor_2_4_ghz",
"radio_count_high_noise_floor_5_ghz":"radio_count_high_noise_floor_5_ghz",
"radio_count_busy_channel_2_4_ghz":"radio_count_busy_channel_2_4_ghz",
"radio_count_busy_channel_5_ghz":"radio_count_busy_channel_5_ghz",
"radio_count_high_interfernce_2_4_ghz":"radio_count_high_interfernce_2_4_ghz",
"radio_count_high_interference_5_ghz":"radio_count_high_interference_5_ghz",
"radio_count_low_data_rate_2_4_ghz":"radio_count_low_data_rate_2_4_ghz",
"radio_count_low_data_rate_5_ghz":"radio_count_low_data_rate_5_ghz",
"radio_count_high_client_density_2_4_ghz":"radio_count_high_client_density_2_4_ghz",
"radio_count_high_client_density_5_ghz":"radio_count_high_client_density_5_ghz",
"sta_count_potential_issues":"sta_count_potential_issues",
"sta_count_low_usage":"sta_count_low_usage",
"sta_count_active":"sta_count_active",
"sta_count_low_data_rate_2_4_ghz":"sta_count_low_data_rate_2_4_ghz",
"sta_count_low_data_rate_5_ghz":"sta_count_low_data_rate_5_ghz",
"sta_count_low_snr_2_4_ghz":"sta_count_low_snr_2_4_ghz",
"sta_count_low_snr_5_ghz":"sta_count_low_snr_5_ghz",
"sta_count_low_speed_2_4_ghz":"sta_count_low_speed_2_4_ghz",
"sta_count_low_speed_5_ghz":"sta_count_low_speed_5_ghz",
"sys_avg_fan_speed":"sys_avg_fan_speed",
"sys_fan_status":"sys_fan_status",
"sys_psu_0_cat":"sys_psu_0_cat",
"sys_psu_1_cat":"sys_psu_1_cat",
"sys_avg_temp":"sys_avg_temp",
"sys_max_temp":"sys_max_temp",
"sys_power_perct":"sys_power_perct",
"sys_fan_speed_perct":"sys_fan_speed_perct",
"sys_temp_perct":"sys_temp_perct",
"airgroup_server_key":"airgroup_server_key",
"airgroup_server_ip_address":"airgroup_server_ip_address",
"airgroup_server_host_name":"airgroup_server_host_name",
"airgroup_server_role_name":"airgroup_server_role_name",
"airgroup_service_name":"airgroup_service_name",
"airgroup_server_conn_type":"airgroup_server_conn_type",
"airgroup_device_type":"airgroup_device_type",
"airgroup_user_group":"airgroup_user_group",
"airgroup_server_count":"airgroup_server_count",
"airgroup_server_accessibility":"airgroup_server_accessibility",
"airgroup_server_near_or_far":"airgroup_server_near_or_far",
"airgroup_cppm_device_type":"airgroup_cppm_device_type",
"airgroup_shared_user_list":"airgroup_shared_user_list",
"airgroup_shared_group_list":"airgroup_shared_group_list",
"airgroup_shared_role_list":"airgroup_shared_role_list",
"airgroup_shared_location":"airgroup_shared_location",
"tunnel_dest_ip":"tunnel_dest_ip",
"slot_number":"slot_number",
"stack_node_name":"stack_node_name",
"stack_node_mac_address":"stack_node_mac_address",
"stack_node_slot_num":"stack_node_slot_num",
"stack_node_state":"stack_node_state",
"stack_node_role":"stack_node_role",
"stack_node_serial":"stack_node_serial",
"stack_node_firmware_ver":"stack_node_firmware_ver",
"stack_topo_key":"stack_topo_key",
"stack_topo_root_mac":"stack_topo_root_mac",
"stack_topo_root_ifname":"stack_topo_root_ifname",
"stack_topo_nbr_mac":"stack_topo_nbr_mac",
"stack_topo_nbr_ifname":"stack_topo_nbr_ifname",
"fw_session_count":"fw_session_count",
"fw_session_id":"fw_session_id",
"fw_session_type":"fw_session_type",
"fw_denied_session":"fw_denied_session",
"blocked_user_name":"blocked_user_name",
"dev_type":"dev_type",
"blk_event_name":"blk_event_name",
"fw_blk_web_cc_rep":"fw_blk_web_cc_rep",
"fw_web_cc_md5_0":"fw_web_cc_md5_0",
"fw_web_cc_md5_1":"fw_web_cc_md5_1",
"web_cc_cat":"web_cc_cat",
"fw_web_cc_cat_id":"fw_web_cc_cat_id",
"blk_web_cc_cat":"blk_web_cc_cat",
"fw_web_cc_rep":"fw_web_cc_rep",
"fw_web_cc_url_prefix":"fw_web_cc_url_prefix",
"blk_web_cc_rep":"blk_web_cc_rep",
"blk_web_cc_url_prefix":"blk_web_cc_url_prefix",
"fw_session_direction":"fw_session_direction",
"fw_src_ip":"fw_src_ip",
"fw_client_ip":"fw_client_ip",
"fw_client_display_name":"fw_client_display_name",
"fw_ip_protocol":"fw_ip_protocol",
"app_id":"app_id",
"app_name":"app_name",
"app_category_id":"app_category_id",
"app_category_name":"app_category_name",
"app_display_name":"app_display_name",
"fw_dest_id":"fw_dest_id",
"fw_dest_name":"fw_dest_name",
"fw_dest_display_name":"fw_dest_display_name",
"fw_dest_alias_id":"fw_dest_alias_id",
"fw_dest_alias_name":"fw_dest_alias_name",
"fw_dest_alias_display_name":"fw_dest_alias_display_name",
"fw_ingress_id":"fw_ingress_id",
"fw_ingress_name":"fw_ingress_name",
"fw_uplink_vlan":"fw_uplink_vlan",
"fw_tx_pkts":"fw_tx_pkts",
"fw_tx_bytes":"fw_tx_bytes",
"fw_rx_pkts":"fw_rx_pkts",
"fw_rx_bytes":"fw_rx_bytes",
"fw_total_pkts":"fw_total_pkts",
"fw_total_bytes":"fw_total_bytes",
"client_auth_type":"client_auth_type",
"client_auth_subtype":"client_auth_subtype",
"client_encrypt_type":"client_encrypt_type",
"client_conn_type":"client_conn_type",
"client_conn_port":"client_conn_port",
"client_fwd_mode":"client_fwd_mode",
"airgroup_status":"airgroup_status",
"ucc_status":"ucc_status",
"ucc_sample_ts":"ucc_sample_ts",
"mos":"mos",
"final_mos":"final_mos",
"ucc_score":"ucc_score",
"ucc_quality":"ucc_quality",
"mos_quality":"mos_quality",
"avg_delay":"avg_delay",
"avg_jitter":"avg_jitter",
"avg_packet_loss":"avg_packet_loss",
"final_avg_delay":"final_avg_delay",
"final_avg_jitter":"final_avg_jitter",
"final_avg_packet_loss":"final_avg_packet_loss",
"delay":"delay",
"jitter":"jitter",
"packet_loss":"packet_loss",
"tx_rate":"tx_rate",
"tx_drop":"tx_drop",
"tx_retry":"tx_retry",
"rx_retry":"rx_retry",
"rx_rate":"rx_rate",
"sta_event":"sta_event",
"ucc_score_vs_ch":"ucc_score_vs_ch",
"mos_score_vs_ch":"mos_score_vs_ch",
"sta_roaming":"sta_roaming",
"ho_delay":"ho_delay",
"cdr_id":"cdr_id",
"ucc_call_id":"ucc_call_id",
"dest_ip":"dest_ip",
"bw_required":"bw_required",
"start_time":"start_time",
"call_duration":"call_duration",
"cac_status":"cac_status",
"call_state":"call_state",
"term_reason":"term_reason",
"alg":"alg",
"codec":"codec",
"media_type":"media_type",
"direction":"direction",
"unsteerable_reason":"unsteerable_reason",
"client_name":"client_name",
"dialled_number":"dialled_number",
"client_wmm":"client_wmm",
"modified_wmm":"modified_wmm",
"client_dscp":"client_dscp",
"modified_dscp":"modified_dscp",
"qos_correction":"qos_correction",
"ucc_ch_interference":"ucc_ch_interference",
"max_concurrent_calls":"max_concurrent_calls",
"total_calls":"total_calls",
"total_bad_calls":"total_bad_calls",
"total_unknown_calls":"total_unknown_calls",
"call_over_threshold":"call_over_threshold",
"call_denied":"call_denied",
"is_ch_util_threshold_reached":"is_ch_util_threshold_reached",
"ch_util_threshold_time":"ch_util_threshold_time",
"ucc_quality_good":"ucc_quality_good",
"ucc_quality_fair":"ucc_quality_fair",
"ucc_quality_poor":"ucc_quality_poor",
"ucc_quality_no_data":"ucc_quality_no_data",
"mos_quality_good":"mos_quality_good",
"mos_quality_fair":"mos_quality_fair",
"mos_quality_poor":"mos_quality_poor",
"mos_quality_no_data":"mos_quality_no_data",
"ucc_client_health":"ucc_client_health",
"ucc_connection_type":"ucc_connection_type",
"flow_key":"flow_key",
"flow_inport":"flow_inport",
"flow_eth_type":"flow_eth_type",
"flow_vlan":"flow_vlan",
"flow_src_mac":"flow_src_mac",
"flow_dst_mac":"flow_dst_mac",
"flow_src_ip":"flow_src_ip",
"flow_dst_ip":"flow_dst_ip",
"flow_protocol":"flow_protocol",
"flow_src_port":"flow_src_port",
"flow_dst_port":"flow_dst_port",
"flow_actions":"flow_actions",
"flow_sessions":"flow_sessions",
"flow_packets":"flow_packets",
"session_key":"session_key",
"session_user_role":"session_user_role",
"session_user_client":"session_user_client",
"session_ap":"session_ap",
"session_src_ip":"session_src_ip",
"session_dst_ip":"session_dst_ip",
"session_protocol":"session_protocol",
"session_src_port":"session_src_port",
"session_dst_port":"session_dst_port",
"session_packets":"session_packets",
"mos_connection_type":"mos_connection_type",
"server_name":"server_name",
"main_temp_sensor_index":"main_temp_sensor_index",
"temp_sensor_index":"temp_sensor_index",
"temp_sensor_name":"temp_sensor_name",
"fan_sensor_index":"fan_sensor_index",
"fan_sensor_name":"fan_sensor_name",
"max_temp_sensors":"max_temp_sensors",
"temp_low_thrs":"temp_low_thrs",
"temp_medium_thrs":"temp_medium_thrs",
"temp_high_thrs":"temp_high_thrs",
"max_fan_sensors":"max_fan_sensors",
"fan_low_thrs":"fan_low_thrs",
"fan_medium_thrs":"fan_medium_thrs",
"fan_high_thrs":"fan_high_thrs",
"sys_total_mem":"sys_total_mem",
"sys_avail_mem":"sys_avail_mem",
"sys_cache_mem":"sys_cache_mem",
"sys_load":"sys_load",
"sys_user_load":"sys_user_load",
"sys_idle_load":"sys_idle_load",
"sys_flash_total_mem":"sys_flash_total_mem",
"sys_flash_used_mem":"sys_flash_used_mem",
"sys_flash_free_mem":"sys_flash_free_mem",
"sys_name":"sys_name",
"sys_model_name":"sys_model_name",
"sys_serial":"sys_serial",
"sys_mac_start":"sys_mac_start",
"sys_mac_end":"sys_mac_end",
"sys_boot_time":"sys_boot_time",
"sys_sw_ver":"sys_sw_ver",
"sys_rom_ver":"sys_rom_ver",
"sys_default_part":"sys_default_part",
"sys_sw_ver_part0":"sys_sw_ver_part0",
"sys_sw_buildno_part0":"sys_sw_buildno_part0",
"sys_sw_label_part0":"sys_sw_label_part0",
"sys_sw_build_date_part0":"sys_sw_build_date_part0",
"sys_sw_ver_part1":"sys_sw_ver_part1",
"sys_sw_buildno_part1":"sys_sw_buildno_part1",
"sys_sw_label_part1":"sys_sw_label_part1",
"sys_sw_build_date_part1":"sys_sw_build_date_part1",
"sys_reboot_time":"sys_reboot_time",
"sys_reboot_reason":"sys_reboot_reason",
"temp_sensors_val":"temp_sensors_val",
"fan_sensors_val":"fan_sensors_val",
"system_total_memory":"system_total_memory",
"system_available_memory":"system_available_memory",
"system_cached_memory":"system_cached_memory",
"cpuload_system":"cpuload_system",
"cpuload_user":"cpuload_user",
"cpuload_idle":"cpuload_idle",
"internal_flash_used_memory":"internal_flash_used_memory",
"internal_flash_free_memory":"internal_flash_free_memory",
"internal_flash_total_memory":"internal_flash_total_memory",
"cpu_temperature":"cpu_temperature",
"card_temperature":"card_temperature",
"cpu_temperature_valid_bit":"cpu_temperature_valid_bit",
"card_temperature_valid_bit":"card_temperature_valid_bit",
"fan_speed_A":"fan_speed_A",
"fan_speed_B":"fan_speed_B",
"fan_speed_C":"fan_speed_C",
"fan_speed_D":"fan_speed_D",
"fan_speed_E":"fan_speed_E",
"fan_max_speed_A":"fan_max_speed_A",
"fan_max_speed_B":"fan_max_speed_B",
"fan_max_speed_C":"fan_max_speed_C",
"fan_max_speed_D":"fan_max_speed_D",
"fan_max_speed_E":"fan_max_speed_E",
"fan_speed_high_mark_A":"fan_speed_high_mark_A",
"fan_speed_high_mark_B":"fan_speed_high_mark_B",
"fan_speed_high_mark_C":"fan_speed_high_mark_C",
"fan_speed_high_mark_D":"fan_speed_high_mark_D",
"fan_speed_high_mark_E":"fan_speed_high_mark_E",
"fan_speed_low_mark_A":"fan_speed_low_mark_A",
"fan_speed_low_mark_B":"fan_speed_low_mark_B",
"fan_speed_low_mark_C":"fan_speed_low_mark_C",
"fan_speed_low_mark_D":"fan_speed_low_mark_D",
"fan_speed_low_mark_E":"fan_speed_low_mark_E",
"fan_speed_medium_mark_A":"fan_speed_medium_mark_A",
"fan_speed_medium_mark_B":"fan_speed_medium_mark_B",
"fan_speed_medium_mark_C":"fan_speed_medium_mark_C",
"fan_speed_medium_mark_D":"fan_speed_medium_mark_D",
"fan_speed_medium_mark_E":"fan_speed_medium_mark_E",
"fan_speed_A_valid_bit":"fan_speed_A_valid_bit",
"fan_speed_B_valid_bit":"fan_speed_B_valid_bit",
"fan_speed_C_valid_bit":"fan_speed_C_valid_bit",
"fan_speed_D_valid_bit":"fan_speed_D_valid_bit",
"fan_speed_E_valid_bit":"fan_speed_E_valid_bit",
"q3_remote2_temp":"q3_remote2_temp",
"q4_remote1_temp":"q4_remote1_temp",
"u21_local_temp":"u21_local_temp",
"port_1_temp":"port_1_temp",
"port_0_temp":"port_0_temp",
"j3_ddrD_temp":"j3_ddrD_temp",
"j1_ddrC_temp":"j1_ddrC_temp",
"j4_ddrB_temp":"j4_ddrB_temp",
"j2_ddrA_temp":"j2_ddrA_temp",
"q36_remote2_temp":"q36_remote2_temp",
"u29_remote1_temp":"u29_remote1_temp",
"u44_local_temp":"u44_local_temp",
"q1_remote1_temp":"q1_remote1_temp",
"q2_remote2_temp":"q2_remote2_temp",
"u24_local_temp":"u24_local_temp",
"amp_processor_card_temp":"amp_processor_card_temp",
"amp_processor_card_temp_valid_bit":"amp_processor_card_temp_valid_bit",
"amp_mobility_processor_temp":"amp_mobility_processor_temp",
"amp_mobility_processor_temp_valid_bit":"amp_mobility_processor_temp_valid_bit",
"fan_speed_M3mk1":"fan_speed_M3mk1",
"fan_speed_M3mk1_valid_bit":"fan_speed_M3mk1_valid_bit",
"fan_max_speed_M3mk1":"fan_max_speed_M3mk1",
"fan_speed_high_mark_M3mk1":"fan_speed_high_mark_M3mk1",
"fan_speed_medium_mark_M3mk1":"fan_speed_medium_mark_M3mk1",
"fan_speed_low_mark_M3mk1":"fan_speed_low_mark_M3mk1",
"q3_remote2_temp_valid_bit":"q3_remote2_temp_valid_bit",
"q4_remote1_temp_valid_bit":"q4_remote1_temp_valid_bit",
"u21_local_temp_valid_bit":"u21_local_temp_valid_bit",
"port_1_temp_valid_bit":"port_1_temp_valid_bit",
"port_0_temp_valid_bit":"port_0_temp_valid_bit",
"j3_ddrD_temp_valid_bit":"j3_ddrD_temp_valid_bit",
"j1_ddrC_temp_valid_bit":"j1_ddrC_temp_valid_bit",
"j4_ddrB_temp_valid_bit":"j4_ddrB_temp_valid_bit",
"j2_ddrA_temp_valid_bit":"j2_ddrA_temp_valid_bit",
"q36_remote2_temp_valid_bit":"q36_remote2_temp_valid_bit",
"u29_remote1_temp_valid_bit":"u29_remote1_temp_valid_bit",
"u44_local_temp_valid_bit":"u44_local_temp_valid_bit",
"q1_remote1_temp_valid_bit":"q1_remote1_temp_valid_bit",
"q2_remote2_temp_valid_bit":"q2_remote2_temp_valid_bit",
"u24_local_temp_valid_bit":"u24_local_temp_valid_bit",
"controller_name":"controller_name",
"controller_model_no":"controller_model_no",
"country":"country",
"serial_number":"serial_number",
"mac_address_start":"mac_address_start",
"mac_address_end":"mac_address_end",
"boottime_timestamp":"boottime_timestamp",
"software_version":"software_version",
"rom_version":"rom_version",
"slot_no":"slot_no",
"max_ports":"max_ports",
"ports_admin_state":"ports_admin_state",
"ports_oper_state":"ports_oper_state",
"controller_ip_ipv4":"controller_ip_ipv4",
"controller_ip_ipv6":"controller_ip_ipv6",
"uplink_priority":"uplink_priority",
"uplink_port":"uplink_port",
"vlan_desc":"vlan_desc",
"uplink_status":"uplink_status",
"wan_status":"wan_status",
"uplink_tx_pkts":"uplink_tx_pkts",
"uplink_rx_pkts":"uplink_rx_pkts",
"uplink_tx_bytes":"uplink_tx_bytes",
"uplink_rx_bytes":"uplink_rx_bytes",
"default_boot_partition":"default_boot_partition",
"partition_0_software_version":"partition_0_software_version",
"partition_0_build_number":"partition_0_build_number",
"partition_0_label":"partition_0_label",
"partition_0_builton":"partition_0_builton",
"partition_1_software_version":"partition_1_software_version",
"partition_1_build_number":"partition_1_build_number",
"partition_1_label":"partition_1_label",
"partition_1_builton":"partition_1_builton",
"deployment_mode":"deployment_mode",
"event_date":"event_date",
"event_time":"event_time",
"event_timestamp":"event_timestamp",
"event":"event",
"trapq_event_index":"trapq_event_index",
"cbl_total_count":"cbl_total_count",
"cbl_enabled_count":"cbl_enabled_count",
"cbl_license":"cbl_license",
"cbl_license_status":"cbl_license_status",
"cbl_license_key":"cbl_license_key",
"license_server_ip":"license_server_ip",
"licenses_expiry_date":"licenses_expiry_date",
"last_contacted_date":"last_contacted_date",
"centralized_licensing_availability":"centralized_licensing_availability",
"cl_license_type":"cl_license_type",
"cl_license_total":"cl_license_total",
"cl_license_used":"cl_license_used",
"cl_license_remaining":"cl_license_remaining",
"cl_hostname":"cl_hostname",
"cl_ip_address":"cl_ip_address",
"cl_access_points":"cl_access_points",
"cl_rf_protect":"cl_rf_protect",
"cl_next_gen_pef":"cl_next_gen_pef",
"cl_webcc":"cl_webcc",
"cl_last_updated":"cl_last_updated",
"license_role":"license_role",
"ip_probe_key":"ip_probe_key",
"probe_ip":"probe_ip",
"src_intf":"src_intf",
"avg_rtt":"avg_rtt",
"min_rtt":"min_rtt",
"max_rtt":"max_rtt",
"comp_link":"comp_link",
"tot_bytes_uncomp":"tot_bytes_uncomp",
"tot_bytes_comp":"tot_bytes_comp",
"comp_savings":"comp_savings",
"master_l3redundancy_key":"master_l3redundancy_key",
"master_l3redundancy_role":"master_l3redundancy_role",
"master_l3redundancy_ip":"master_l3redundancy_ip",
"master_l3redundancy_status":"master_l3redundancy_status",
"uplink_avg_jitter":"uplink_avg_jitter",
"uplink_min_jitter":"uplink_min_jitter",
"uplink_max_jitter":"uplink_max_jitter",
"uplink_mos_quality":"uplink_mos_quality",
"fw_ip_rep_thrt_msk":"fw_ip_rep_thrt_msk",
"fw_ip_geo_ctry_code":"fw_ip_geo_ctry_code",
"fw_country_code_threat_mask":"fw_country_code_threat_mask",
"fw_ip_rep_thrt_desc":"fw_ip_rep_thrt_desc",
"fw_ip_geo_ctry_code_alpha_2":"fw_ip_geo_ctry_code_alpha_2",
"fw_ip_geo_ctry_desc":"fw_ip_geo_ctry_desc",
"fw_country_code_app_category":"fw_country_code_app_category",
"client_phyc_ht_type":"client_phyc_ht_type",
"client_phyc_nss":"client_phyc_nss",
"client_phyc_d11_supt":"client_phyc_d11_supt"
};
this.ssmPrimaryObject = {
"vlan":"vlan",
"lif":"lif",
"sysinfo":"sysinfo",
"lco":"lco",
"stack_node":"stack_node",
"stack_topo":"stack_topo"
};
this.ssmAncillaryObject = {
"poe_pcfg":"poe_pcfg",
"poe_stat":"poe_stat",
"poe_ctrl":"poe_ctrl",
"ifstat":"ifstat",
"sys_stats":"sys_stats"
};
this.deviceType = {
"network":"network",
"ap":"ap",
"radio":"radio",
"sta":"sta",
"user":"user",
"ssid":"ssid",
"vap":"vap",
"vlan":"vlan",
"port":"port",
"linecard":"linecard",
"stack_node":"stack_node",
"stack_topo_neighbor":"stack_topo_neighbor",
"tunnel":"tunnel",
"system":"system",
"mon_bssid":"mon_bssid",
"mon_sta":"mon_sta",
"probe":"probe",
"wms_event":"wms_event",
"wms_event_type_info":"wms_event_type_info",
"wms_gap":"wms_gap",
"airgroup_user":"airgroup_user",
"airgroup_server":"airgroup_server",
"airgroup_cppm":"airgroup_cppm",
"fw_visibility_rec":"fw_visibility_rec",
"fw_web_cc_agg_denied_session_log":"fw_web_cc_agg_denied_session_log",
"fw_ip_reputation_geo_location":"fw_ip_reputation_geo_location",
"fw_traffic_by_country_and_application":"fw_traffic_by_country_and_application",
"fw_ip_reputation_table":"fw_ip_reputation_table",
"fw_geo_location_table":"fw_geo_location_table",
"fw_web_cc_info":"fw_web_cc_info",
"fw_web_cc_category_names":"fw_web_cc_category_names",
"fw_user":"fw_user",
"fw_application":"fw_application",
"fw_application_category":"fw_application_category",
"fw_destination":"fw_destination",
"fw_destination_alias":"fw_destination_alias",
"fw_ingress":"fw_ingress",
"network_and_ap":"network_and_ap",
"ap_and_radio":"ap_and_radio",
"radio_and_vap":"radio_and_vap",
"vap_and_sta":"vap_and_sta",
"user_and_sta":"user_and_sta",
"ssid_and_vap":"ssid_and_vap",
"mon_bssid_and_mon_sta":"mon_bssid_and_mon_sta",
"mon_bssid_and_probe":"mon_bssid_and_probe",
"mon_sta_and_probe":"mon_sta_and_probe",
"wms_event_and_mon_bssid":"wms_event_and_mon_bssid",
"wms_event_and_mon_sta":"wms_event_and_mon_sta",
"wms_event_and_probe":"wms_event_and_probe",
"wms_event_type_info_and_wms_event":"wms_event_type_info_and_wms_event",
"wms_gap_and_probe":"wms_gap_and_probe",
"network_and_system":"network_and_system",
"network_and_airgroup_user":"network_and_airgroup_user",
"network_and_airgroup_server":"network_and_airgroup_server",
"network_and_hwmon_stats":"network_and_hwmon_stats",
"airgroup_user_and_airgroup_server":"airgroup_user_and_airgroup_server",
"linecard_and_port":"linecard_and_port",
"system_and_linecard":"system_and_linecard",
"fw_user_and_fw_visibility_rec":"fw_user_and_fw_visibility_rec",
"fw_web_cc_category_names_and_fw_visibility_rec":"fw_web_cc_category_names_and_fw_visibility_rec",
"fw_web_cc_agg_denied_session_log_and_fw_visibility_rec":"fw_web_cc_agg_denied_session_log_and_fw_visibility_rec",
"fw_application_and_fw_visibility_rec":"fw_application_and_fw_visibility_rec",
"fw_application_category_and_fw_visibility_rec":"fw_application_category_and_fw_visibility_rec",
"fw_destination_and_fw_visibility_rec":"fw_destination_and_fw_visibility_rec",
"fw_destination_alias_and_fw_visibility_rec":"fw_destination_alias_and_fw_visibility_rec",
"fw_ip_reputation_table_and_fw_visibility_rec":"fw_ip_reputation_table_and_fw_visibility_rec",
"fw_geo_location_table_and_fw_visibility_rec":"fw_geo_location_table_and_fw_visibility_rec",
"fw_ip_reputation_table_and_fw_ip_reputation_geo_location":"fw_ip_reputation_table_and_fw_ip_reputation_geo_location",
"fw_geo_location_table_and_fw_ip_reputation_geo_location":"fw_geo_location_table_and_fw_ip_reputation_geo_location",
"fw_visibility_rec_and_fw_traffic_by_country_and_application":"fw_visibility_rec_and_fw_traffic_by_country_and_application",
"fw_geo_location_table_and_fw_traffic_by_country_and_application":"fw_geo_location_table_and_fw_traffic_by_country_and_application",
"fw_application_category_and_fw_traffic_by_country_and_application":"fw_application_category_and_fw_traffic_by_country_and_application",
"fw_ip_reputation_geo_location_and_fw_visibility_rec":"fw_ip_reputation_geo_location_and_fw_visibility_rec",
"fw_ingress_and_fw_visibility_rec":"fw_ingress_and_fw_visibility_rec",
"network_and_fw_visibility_rec":"network_and_fw_visibility_rec",
"sta_and_fw_visibility_rec":"sta_and_fw_visibility_rec",
"building":"building",
"campus":"campus",
"floor":"floor",
"campus_and_building":"campus_and_building",
"building_and_floor":"building_and_floor",
"ucc_session_record":"ucc_session_record",
"ucc_ap":"ucc_ap",
"network_and_ucc_session_record":"network_and_ucc_session_record",
"openflow_flow_record":"openflow_flow_record",
"openflow_session_record":"openflow_session_record",
"openflow_flow_session_record":"openflow_flow_session_record",
"hwmon_temp_sensor_descs":"hwmon_temp_sensor_descs",
"hwmon_fan_sensor_descs":"hwmon_fan_sensor_descs",
"hwmon_sensor_descs":"hwmon_sensor_descs",
"hwmon_sys_info":"hwmon_sys_info",
"hwmon_sensor_stats":"hwmon_sensor_stats",
"hwmon_stats":"hwmon_stats",
"uplink_vlan":"uplink_vlan",
"controller_ip":"controller_ip",
"controller_ports":"controller_ports",
"controller_info":"controller_info",
"trapq_events":"trapq_events",
"licensing_info":"licensing_info",
"cl_licensing_info":"cl_licensing_info",
"cbl_licensing_info":"cbl_licensing_info",
"cl_licensing_details":"cl_licensing_details",
"ip_probe":"ip_probe",
"wan_compression":"wan_compression",
"master_l3redundancy_status":"master_l3redundancy_status"
};
this.dataSource = {
"memory":"memory",
"database":"database"
};
this.valueType = {
"simple":"simple",
"computed_from_other_fields":"computed_from_other_fields",
"conditionally_computed_from_other_fields":"conditionally_computed_from_other_fields",
"simple_value_derived_from_related_device":"simple_value_derived_from_related_device",
"computed_value_derived_from_related_device":"computed_value_derived_from_related_device"
};
this.ssmObjectReferenceType = {
"forward":"forward",
"backward":"backward",
"singleton":"singleton"
};
this.aggregate = {
"none":"none",
"mapped":"mapped",
"count":"count",
"count_distinct":"count_distinct",
"sum":"sum",
"max":"max",
"min":"min",
"average":"average"
};
this.instanceDataStructure = {
"tree":"tree",
"fixed_size_array":"fixed_size_array"
};
this.relationshipType = {
"parent":"parent",
"associated_1_to_n":"associated_1_to_n",
"associated_n_to_m":"associated_n_to_m",
"collection_of":"collection_of"
};
this.queryType = {
"list":"list",
"trend":"trend",
"distribution":"distribution",
"histogram":"histogram"
};
this.queryResult = {
"success":"success",
"failure":"failure"
};
}
}if(typeof(__data_model_js_included__) == "undefined") {
__data_model_js_included__ = true;
function data_model() {
this.data_model = {
"aruba_model":{
"data_type_capability_list":{
"mac_address":{
"type":this.dataType.mac_address,
"is_sortable":true,
"default_sort_order":this.sortOrder.asc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.equals,this.comparativeOperator.matches,this.comparativeOperator.not_equals],
"is_a_stat_trendable":false
},
"ip_address":{
"type":this.dataType.ip_address,
"is_sortable":true,
"default_sort_order":this.sortOrder.asc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.contains,this.comparativeOperator.matches,this.comparativeOperator.equals,this.comparativeOperator.not_equals],
"is_a_stat_trendable":false
},
"unsigned_int_8":{
"type":this.dataType.unsigned_int_8,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"unsigned_int_16":{
"type":this.dataType.unsigned_int_16,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"unsigned_int_32":{
"type":this.dataType.unsigned_int_32,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"unsigned_int_64":{
"type":this.dataType.unsigned_int_64,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"signed_int_8":{
"type":this.dataType.signed_int_8,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"signed_int_16":{
"type":this.dataType.signed_int_16,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"signed_int_32":{
"type":this.dataType.signed_int_32,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"signed_int_64":{
"type":this.dataType.signed_int_64,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.equals,this.comparativeOperator.not_equals,this.comparativeOperator.range],
"is_a_stat_trendable":true
},
"time":{
"type":this.dataType.time,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal],
"is_a_stat_trendable":false
},
"timestamp":{
"type":this.dataType.timestamp,
"is_sortable":true,
"default_sort_order":this.sortOrder.desc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.greater_than,this.comparativeOperator.greater_than_or_equal,this.comparativeOperator.less_than,this.comparativeOperator.less_than_or_equal,this.comparativeOperator.last_x_secs],
"is_a_stat_trendable":false
},
"case_sensitive_string":{
"type":this.dataType.case_sensitive_string,
"is_sortable":true,
"default_sort_order":this.sortOrder.asc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.contains,this.comparativeOperator.equals,this.comparativeOperator.not_equals],
"is_a_stat_trendable":false
},
"case_insensitive_string":{
"type":this.dataType.case_insensitive_string,
"is_sortable":true,
"default_sort_order":this.sortOrder.asc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.contains,this.comparativeOperator.equals,this.comparativeOperator.not_equals],
"is_a_stat_trendable":false
},
"bitmask":{
"type":this.dataType.bitmask,
"is_sortable":false,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.matches],
"is_a_stat_trendable":false
},
"enum":{
"type":this.dataType.enum1,
"is_sortable":true,
"default_sort_order":this.sortOrder.asc,
"is_filterable":true,
"permitted_operators":[this.comparativeOperator.equals,this.comparativeOperator.not_equals],
"is_a_stat_trendable":false
},
"fixed_size_array":{
"type":this.dataType.fixed_size_array,
"is_sortable":false,
"is_filterable":false,
"is_a_stat_trendable":true
},
"field_array":{
"type":this.dataType.field_array,
"is_sortable":false,
"is_filterable":false,
"is_a_stat_trendable":true
},
"two_dimensional_array":{
"type":this.dataType.two_dimensional_array,
"is_sortable":false,
"is_filterable":false,
"is_a_stat_trendable":false
},
"variable_size_array":{
"type":this.dataType.variable_size_array,
"is_sortable":false,
"is_filterable":false,
"is_a_stat_trendable":false
}
},
"module_list":{
"stm":{
"module":this.module.stm,
"papi_port":"STM_MON"
},
"wms":{
"module":this.module.wms,
"papi_port":"WMS_MON"
},
"mon_ssm":{
"module":this.module.mon_ssm,
"papi_port":"MON_SSM_MON",
"config":['']
},
"auth":{
"module":this.module.auth,
"papi_port":"AUTH_MON"
},
"amp":{
"module":this.module.amp,
"papi_port":"AMP_MON"
},
"mdns":{
"module":this.module.mdns,
"papi_port":"MDNS_MON"
},
"fw_visibility":{
"module":this.module.fw_visibility,
"papi_port":"FW_VISIBILITY_MON"
},
"location_server":{
"module":this.module.location_server,
"papi_port":"LOCATION_SERVER_MON"
},
"ucm":{
"module":this.module.ucm,
"papi_port":"UCM_MON"
},
"mon_ofa":{
"module":this.module.mon_ofa,
"papi_port":"MON_OFA"
},
"hwmon":{
"module":this.module.hwmon,
"papi_port":"HWMON_MON"
},
"fpapps":{
"module":this.module.fpapps,
"papi_port":"FPAPPS_MON"
},
"trapd":{
"module":this.module.trapd,
"papi_port":"TRAPD_MON"
},
"licensemgr":{
"module":this.module.licensemgr,
"papi_port":"LICENSEMGR_MON"
},
"hcm":{
"module":this.module.hcm,
"papi_port":"HCM_MON"
}
},
"merged_column_group_list":{
"to_from_client":{
"name":this.mergedColumnGroup.to_from_client,
"display_name":"To/From Client",
"column_group":[this.columnGroup.to_client,this.columnGroup.from_client]
}
},
"column_group_list":{
"to_client":{
"name":this.columnGroup.to_client,
"display_name":"To Client"
},
"from_client":{
"name":this.columnGroup.from_client,
"display_name":"From Client"
},
"client_match":{
"name":this.columnGroup.client_match,
"display_name":"Client Match"
},
"promiscous":{
"name":this.columnGroup.promiscous,
"display_name":"Promiscous"
},
"main_board_temp":{
"name":this.columnGroup.main_board_temp,
"display_name":"Main Board Temperature"
},
"interface_board_temp":{
"name":this.columnGroup.interface_board_temp,
"display_name":"Interface Board Temperature"
},
"amp_board_temp":{
"name":this.columnGroup.amp_board_temp,
"display_name":"AMP Board Temperature"
},
"wlan_stats":{
"name":this.columnGroup.wlan_stats,
"display_name":"WLAN"
},
"endpoint_stats":{
"name":this.columnGroup.endpoint_stats,
"display_name":"End-to-End"
}
},
"category_list":{
"network":{
"name":this.fieldCategory.network,
"display_name":"Network"
},
"mac_stats":{
"name":this.fieldCategory.mac_stats,
"display_name":"MAC Stats"
},
"rf_stats":{
"name":this.fieldCategory.rf_stats,
"display_name":"RF Stats"
},
"info":{
"name":this.fieldCategory.info,
"display_name":"Info"
},
"misc":{
"name":this.fieldCategory.misc,
"display_name":"Miscellaneous"
},
"classification_details":{
"name":this.fieldCategory.classification_details,
"display_name":"Classification Details"
},
"wve_ids":{
"name":this.fieldCategory.wve_ids,
"display_name":"Wireless Vulnerabilities and Exploits IDs"
},
"detector_ap":{
"name":this.fieldCategory.detector_ap,
"display_name":"Most recent detecting AP"
},
"default_cols":{
"name":this.fieldCategory.default_cols,
"display_name":"Default Columns"
},
"air_quality":{
"name":this.fieldCategory.air_quality,
"display_name":"Air Quality Metrics"
},
"to_from_client_stats":{
"name":this.fieldCategory.to_from_client_stats,
"display_name":"To/From Client Stats"
},
"tx_rx_stats":{
"name":this.fieldCategory.tx_rx_stats,
"display_name":"Tx/Rx Stats"
},
"poe_details":{
"name":this.fieldCategory.poe_details,
"display_name":"PoE Details"
},
"hardware":{
"name":this.fieldCategory.hardware,
"display_name":"Hardware"
},
"details":{
"name":this.fieldCategory.details,
"display_name":"Details"
},
"quality":{
"name":this.fieldCategory.quality,
"display_name":"Quality"
},
"prioritization":{
"name":this.fieldCategory.prioritization,
"display_name":"Prioritization"
},
"threats":{
"name":this.fieldCategory.threats,
"display_name":"Threats"
}
},
"operator_list":{
"equals":{
"name":this.comparativeOperator.equals,
"display_name":"="
},
"not_equals":{
"name":this.comparativeOperator.not_equals,
"display_name":"~="
},
"contains":{
"name":this.comparativeOperator.contains,
"display_name":""
},
"matches":{
"name":this.comparativeOperator.matches,
"display_name":""
},
"greater_than":{
"name":this.comparativeOperator.greater_than,
"display_name":">"
},
"greater_than_or_equal":{
"name":this.comparativeOperator.greater_than_or_equal,
"display_name":">="
},
"less_than":{
"name":this.comparativeOperator.less_than,
"display_name":"<"
},
"less_than_or_equal":{
"name":this.comparativeOperator.less_than_or_equal,
"display_name":"<="
},
"range":{
"name":this.comparativeOperator.range,
"display_name":""
},
"last_x_secs":{
"name":this.comparativeOperator.last_x_secs,
"display_name":""
},
"in_list":{
"name":this.comparativeOperator.in_list,
"display_name":""
}
},
"field_list":{
"ap_eth_mac_address":{
"field_name":this.field.ap_eth_mac_address,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Ethernet MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.hardware
}
},
"ap_deployment_mode":{
"field_name":this.field.ap_deployment_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"campus",
"display_string":"Campus"
},
"1":{
"value":1,
"identifier":"remote",
"display_string":"Remote"
}
},
"display_props":{
"display_string":"AP Mode",
"min_length_in_chars":10,
"category":this.fieldCategory.hardware
}
},
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ap",
"display_string":"yes"
},
"1":{
"value":1,
"identifier":"monitor",
"display_string":"no"
}
},
"display_props":{
"display_string":"Accepts Clients",
"min_length_in_chars":13,
"category":this.fieldCategory.hardware
}
},
"radio_mode":{
"field_name":this.field.radio_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ap",
"display_string":"Access"
},
"1":{
"value":1,
"identifier":"mesh_portal",
"display_string":"Mesh Portal"
},
"2":{
"value":2,
"identifier":"mesh_point",
"display_string":"Mesh Point"
},
"3":{
"value":3,
"identifier":"air_monitor",
"display_string":"AM"
},
"4":{
"value":4,
"identifier":"spectrum_sensor",
"display_string":"Spectrum"
}
},
"display_props":{
"display_string":"Radio Mode",
"min_length_in_chars":10,
"category":this.fieldCategory.hardware
}
},
"ap_model":{
"field_name":this.field.ap_model,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Model",
"min_length_in_chars":10,
"category":this.fieldCategory.hardware
}
},
"ap_name":{
"field_name":this.field.ap_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"AP Name",
"min_length_in_chars":17,
"category":this.fieldCategory.hardware
}
},
"ap_serial_number":{
"field_name":this.field.ap_serial_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Serial Number",
"min_length_in_chars":16,
"category":this.fieldCategory.hardware
}
},
"ap_group":{
"field_name":this.field.ap_group,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Group",
"min_length_in_chars":12,
"category":this.fieldCategory.hardware
}
},
"ap_boot_time":{
"field_name":this.field.ap_boot_time,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Boot time",
"min_length_in_chars":10
}
},
"ap_uptime":{
"field_name":this.field.ap_uptime,
"data_type":this.dataType.time,
"is_a_statistic":false,
"display_props":{
"display_string":"Up time",
"min_length_in_chars":17
}
},
"ap_status":{
"field_name":this.field.ap_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"down",
"display_string":"down",
"color_code":"dist_warning",
"image":"/images/x-down.gif"
},
"1":{
"value":1,
"identifier":"up",
"display_string":"up",
"color_code":"dist_normal",
"image":"/images/circle-good.gif"
}
},
"display_props":{
"display_string":"Status",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"ap_provisioned":{
"field_name":this.field.ap_provisioned,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes"
}
},
"display_props":{
"display_string":"Provisioned",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"is_mux_port":{
"field_name":this.field.is_mux_port,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"no"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"yes"
}
},
"display_props":{
"display_string":"Mux Port",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"ap_ip_address":{
"field_name":this.field.ap_ip_address,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"IP Address",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"ap_standby_ip":{
"field_name":this.field.ap_standby_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Standby IP",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"ap_standby":{
"field_name":this.field.ap_standby,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"no"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"yes"
}
},
"display_props":{
"display_string":"Standby",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"ap_a_ant_gain":{
"field_name":this.field.ap_a_ant_gain,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"",
"min_length_in_chars":1,
"category":this.fieldCategory.hardware
}
},
"ap_g_ant_gain":{
"field_name":this.field.ap_g_ant_gain,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"",
"min_length_in_chars":1,
"category":this.fieldCategory.hardware
}
},
"lms_ip":{
"field_name":this.field.lms_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"LMS IP",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"master_ip":{
"field_name":this.field.master_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Master IP",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"radio_number":{
"field_name":this.field.radio_number,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"AP Radio Number",
"min_length_in_chars":1,
"category":this.fieldCategory.hardware
}
},
"radio_phy_type":{
"field_name":this.field.radio_phy_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"a",
"display_string":"a"
},
"1":{
"value":1,
"identifier":"a_ht",
"display_string":"n 20 MHz"
},
"2":{
"value":2,
"identifier":"a_ht_40",
"display_string":"n 40 MHz"
},
"3":{
"value":3,
"identifier":"b_g",
"display_string":"b/g"
},
"4":{
"value":4,
"identifier":"b_g_ht",
"display_string":"n 20 MHz"
},
"5":{
"value":5,
"identifier":"b_g_ht_40",
"display_string":"n 40 MHz"
},
"6":{
"value":6,
"identifier":"ac_ht",
"display_string":"ac 20 MHz"
},
"7":{
"value":7,
"identifier":"ac_ht_40",
"display_string":"ac 40 MHz"
},
"8":{
"value":8,
"identifier":"ac_ht_80",
"display_string":"ac 80 MHz"
},
"9":{
"value":9,
"identifier":"ac_ht_80plus80",
"display_string":"ac 80+80 MHz"
},
"10":{
"value":10,
"identifier":"ac_ht_160",
"display_string":"ac 160 MHz"
}
},
"display_props":{
"display_string":"Radio PHY",
"min_length_in_chars":9,
"category":this.fieldCategory.hardware
}
},
"radio_ht_phy_type":{
"field_name":this.field.radio_ht_phy_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"a",
"display_string":"a"
},
"1":{
"value":1,
"identifier":"b_g",
"display_string":"b/g"
},
"2":{
"value":2,
"identifier":"ht_20",
"display_string":"n 20 MHz"
},
"3":{
"value":3,
"identifier":"ht_40",
"display_string":"n 40 MHz"
},
"4":{
"value":4,
"identifier":"ac_ht_20",
"display_string":"ac 20 MHz"
},
"5":{
"value":5,
"identifier":"ac_ht_40",
"display_string":"ac 40 MHz"
},
"6":{
"value":6,
"identifier":"ac_ht_80",
"display_string":"ac 80 MHz"
},
"7":{
"value":7,
"identifier":"ac_ht_80plus80",
"display_string":"ac 80+80 MHz"
},
"8":{
"value":8,
"identifier":"ac_ht_160",
"display_string":"ac 160 MHz"
}
},
"display_props":{
"display_string":"Radio PHY",
"min_length_in_chars":9,
"category":this.fieldCategory.hardware
}
},
"radio_band":{
"field_name":this.field.radio_band,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"2_4_GHZ",
"display_string":"2.4 GHz"
},
"1":{
"value":1,
"identifier":"5_GHZ",
"display_string":"5 GHz"
}
},
"display_props":{
"display_string":"Band",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_bssid":{
"field_name":this.field.radio_bssid,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Radio BSSID",
"min_length_in_chars":17,
"category":this.fieldCategory.network
}
},
"bssid":{
"field_name":this.field.bssid,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"BSSID",
"min_length_in_chars":17,
"category":this.fieldCategory.network
}
},
"ssid":{
"field_name":this.field.ssid,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"WLAN",
"min_length_in_chars":20,
"category":this.fieldCategory.network
}
},
"campus_id":{
"field_name":this.field.campus_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Campus ID",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"campus_name":{
"field_name":this.field.campus_name,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Campus Name",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"building_id":{
"field_name":this.field.building_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Building ID",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"building_name":{
"field_name":this.field.building_name,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Building Name",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"floor_id":{
"field_name":this.field.floor_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor ID",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"floor_name":{
"field_name":this.field.floor_name,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Name",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"floor_latitude_by_1000":{
"field_name":this.field.floor_latitude_by_1000,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Latitude",
"min_length_in_chars":14,
"category":this.fieldCategory.info
}
},
"floor_longitude_by_1000":{
"field_name":this.field.floor_longitude_by_1000,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Longitude",
"min_length_in_chars":14,
"category":this.fieldCategory.info
}
},
"floor_img_path":{
"field_name":this.field.floor_img_path,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Image Path",
"min_length_in_chars":80,
"category":this.fieldCategory.info
}
},
"floor_img_width":{
"field_name":this.field.floor_img_width,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Image Width",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"floor_img_height":{
"field_name":this.field.floor_img_height,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Floor Image Width",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"sta_location_x_by_1000":{
"field_name":this.field.sta_location_x_by_1000,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Station coord X by 1000",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"sta_location_y_by_1000":{
"field_name":this.field.sta_location_y_by_1000,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Station coord Y by 1000",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"anonymous_mac_address":{
"field_name":this.field.anonymous_mac_address,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Anonymous MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.hardware
}
},
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Station MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.hardware
}
},
"user_uuid":{
"field_name":this.field.user_uuid,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"User UUID",
"min_length_in_chars":15
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"IP Address",
"min_length_in_chars":15
}
},
"client_phy_type":{
"field_name":this.field.client_phy_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"a",
"display_string":"a",
"color_code":"bw_1"
},
"1":{
"value":1,
"identifier":"a_ht",
"display_string":"5GHz n 20 MHz",
"fd_display_string":"n20",
"breakdown_display_string":"n 20 MHz",
"color_code":"bw_2"
},
"2":{
"value":2,
"identifier":"a_ht_40",
"display_string":"5GHz n 40 MHz",
"fd_display_string":"n40",
"breakdown_display_string":"n 40 MHz",
"color_code":"bw_3"
},
"3":{
"value":3,
"identifier":"g",
"display_string":"g",
"color_code":"bw_2"
},
"4":{
"value":4,
"identifier":"g_ht",
"display_string":"2.4GHz n 20 MHz",
"fd_display_string":"n20",
"breakdown_display_string":"n 20 MHz",
"color_code":"bw_3"
},
"5":{
"value":5,
"identifier":"g_ht_40",
"display_string":"2.4GHz n 40 MHz",
"fd_display_string":"n40",
"breakdown_display_string":"n 40 MHz",
"color_code":"bw_4"
},
"6":{
"value":6,
"identifier":"b",
"display_string":"b",
"color_code":"bw_1"
},
"7":{
"value":7,
"identifier":"ac_ht",
"display_string":"ac 20 MHz",
"fd_display_string":"ac20",
"color_code":"bw_5"
},
"8":{
"value":8,
"identifier":"ac_ht_40",
"display_string":"ac 40 MHz",
"fd_display_string":"ac40",
"color_code":"bw_6"
},
"9":{
"value":9,
"identifier":"ac_ht_80",
"display_string":"ac 80 MHz",
"fd_display_string":"ac80",
"color_code":"bw_7"
},
"10":{
"value":10,
"identifier":"ac_ht_80plus80",
"display_string":"ac 80+80 MHz",
"fd_display_string":"ac80plus80",
"color_code":"bw_8"
},
"11":{
"value":11,
"identifier":"ac_ht_160",
"display_string":"ac 160 MHz",
"fd_display_string":"ac160",
"color_code":"bw_9"
}
},
"display_props":{
"display_string":"Client PHY",
"min_length_in_chars":9,
"text_color_code":"default"
}
},
"client_ht_phy_type":{
"field_name":this.field.client_ht_phy_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"a",
"display_string":"a"
},
"1":{
"value":1,
"identifier":"b",
"display_string":"b"
},
"2":{
"value":2,
"identifier":"g",
"display_string":"g"
},
"3":{
"value":3,
"identifier":"ht_20",
"display_string":"n 20 MHz"
},
"4":{
"value":4,
"identifier":"ht_40",
"display_string":"n 40 MHz"
},
"5":{
"value":5,
"identifier":"ac_ht_20",
"display_string":"ac 20 MHz"
},
"6":{
"value":6,
"identifier":"ac_ht_40",
"display_string":"ac 40 MHz"
},
"7":{
"value":7,
"identifier":"ac_ht_80",
"display_string":"ac 80 MHz"
},
"8":{
"value":8,
"identifier":"ac_ht_80plus80",
"display_string":"ac 80+80 MHz"
},
"9":{
"value":9,
"identifier":"ac_ht_160",
"display_string":"ac 160 MHz"
}
},
"display_props":{
"display_string":"Client PHY",
"min_length_in_chars":9,
"text_color_code":"default"
}
},
"openflow_state":{
"field_name":this.field.openflow_state,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"disabled",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"enabled",
"display_string":"True"
}
},
"display_props":{
"display_string":"Open Flow",
"min_length_in_chars":10,
"text_color_code":"default"
}
},
"airgroup_server_count":{
"field_name":this.field.airgroup_server_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.airgroup_server,
"display_props":{
"display_string":"Airgroup Servers",
"min_length_in_chars":6,
"category":this.fieldCategory.misc
}
},
"airgroup_server_ip_address":{
"field_name":this.field.airgroup_server_ip_address,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"IP Address",
"min_length_in_chars":30
}
},
"airgroup_server_key":{
"field_name":this.field.airgroup_server_key,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Airgroup Server Key",
"min_length_in_chars":25
}
},
"airgroup_server_host_name":{
"field_name":this.field.airgroup_server_host_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Host Name",
"min_length_in_chars":25
}
},
"airgroup_server_role_name":{
"field_name":this.field.airgroup_server_role_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Role",
"min_length_in_chars":16
}
},
"airgroup_server_conn_type":{
"field_name":this.field.airgroup_server_conn_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"wired",
"display_string":"wired"
},
"1":{
"value":1,
"identifier":"wireless",
"display_string":"wireless"
}
},
"display_props":{
"display_string":"Wired/Wireless",
"min_length_in_chars":14
}
},
"airgroup_user_group":{
"field_name":this.field.airgroup_user_group,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Group(s)",
"min_length_in_chars":16
}
},
"airgroup_device_type":{
"field_name":this.field.airgroup_device_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"1":{
"value":1,
"identifier":"mdns",
"display_string":"mDNS"
},
"2":{
"value":2,
"identifier":"dlna",
"display_string":"DLNA"
},
"3":{
"value":3,
"identifier":"multiple",
"display_string":"mDNS,DLNA"
}
},
"display_props":{
"display_string":"AirGroup Type",
"min_length_in_chars":12
}
},
"airgroup_server_accessibility":{
"field_name":this.field.airgroup_server_accessibility,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"accessible",
"display_string":"yes"
},
"1":{
"value":1,
"identifier":"not_accessible",
"display_string":"no"
}
},
"display_props":{
"display_string":"Accessible",
"min_length_in_chars":10
}
},
"airgroup_server_near_or_far":{
"field_name":this.field.airgroup_server_near_or_far,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"near",
"display_string":"near"
},
"1":{
"value":1,
"identifier":"far",
"display_string":"far"
}
},
"display_props":{
"display_string":"Near/Far",
"min_length_in_chars":10
}
},
"airgroup_service_name":{
"field_name":this.field.airgroup_service_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Service",
"min_length_in_chars":20
}
},
"airgroup_status":{
"field_name":this.field.airgroup_status,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"AirGroup",
"min_length_in_chars":20
}
},
"ucc_status":{
"field_name":this.field.ucc_status,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"UCC",
"min_length_in_chars":20
}
},
"client_host_name":{
"field_name":this.field.client_host_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Host Name",
"min_length_in_chars":25
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Client",
"min_length_in_chars":25,
"override_display_string":{
"display_props":{
"device_type":"airgroup_user",
"display_string":"User Name"
}
}
}
},
"blocked_user_name":{
"field_name":this.field.blocked_user_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Blocked UserName",
"min_length_in_chars":22
}
},
"dev_type":{
"field_name":this.field.dev_type,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Device Type",
"min_length_in_chars":16
}
},
"blk_event_name":{
"field_name":this.field.blk_event_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Event Name",
"min_length_in_chars":23
}
},
"fw_blk_web_cc_rep":{
"field_name":this.field.fw_blk_web_cc_rep,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Web Reputation",
"min_length_in_chars":15
}
},
"fw_denied_session":{
"field_name":this.field.fw_denied_session,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Denied session flag",
"min_length_in_chars":1
}
},
"client_user_name_ref":{
"field_name":this.field.client_user_name_ref,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Client",
"min_length_in_chars":25
}
},
"client_user_name_addr":{
"field_name":this.field.client_user_name_addr,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Client",
"min_length_in_chars":25
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Device",
"min_length_in_chars":9
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Role",
"min_length_in_chars":16
}
},
"blocked_client_role_name":{
"field_name":this.field.blocked_client_role_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Role",
"min_length_in_chars":16
}
},
"fw_session_type":{
"field_name":this.field.fw_session_type,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"session type",
"min_length_in_chars":12
}
},
"blk_web_cc_cat":{
"field_name":this.field.blk_web_cc_cat,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Web Content Category",
"min_length_in_chars":32
}
},
"vlan_id":{
"field_name":this.field.vlan_id,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"VLAN ID",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"airgroup_cppm_device_type":{
"field_name":this.field.airgroup_cppm_device_type,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Device Type",
"min_length_in_chars":6
}
},
"airgroup_shared_user_list":{
"field_name":this.field.airgroup_shared_user_list,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Shared User List",
"min_length_in_chars":25
}
},
"airgroup_shared_group_list":{
"field_name":this.field.airgroup_shared_group_list,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Shared Group List",
"min_length_in_chars":25
}
},
"airgroup_shared_role_list":{
"field_name":this.field.airgroup_shared_role_list,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Shared Role List",
"min_length_in_chars":25
}
},
"airgroup_shared_location":{
"field_name":this.field.airgroup_shared_location,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Shared Location",
"min_length_in_chars":25
}
},
"ap_quality":{
"field_name":this.field.ap_quality,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"good",
"display_string":"Good",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"poor",
"display_string":"Poor",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Quality",
"min_length_in_chars":7
}
},
"channel":{
"field_name":this.field.channel,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"Channel",
"default_filter_operator":this.comparativeOperator.equals,
"min_length_in_chars":9,
"category":this.fieldCategory.network
}
},
"channel_str":{
"field_name":this.field.channel_str,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Channel",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"max_eirp":{
"field_name":this.field.max_eirp,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Max EIRP",
"min_length_in_chars":14,
"category":this.fieldCategory.hardware,
"unit":this.unit.dBm
}
},
"eirp":{
"field_name":this.field.eirp,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"display_props":{
"display_string":"EIRP",
"min_length_in_chars":10,
"unit":this.unit.dBm
}
},
"eirp_10x":{
"field_name":this.field.eirp_10x,
"data_type":this.dataType.signed_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"EIRP",
"min_length_in_chars":10,
"unit":this.unit.dBm
}
},
"noise_floor":{
"field_name":this.field.noise_floor,
"data_type":this.dataType.signed_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"Noise Floor",
"min_length_in_chars":15,
"category":this.fieldCategory.rf_stats,
"unit":this.unit.dBm,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":-110,
"increments":5,
"num_buckets":9
}
},
"range_list":{
"-110":{
"start_range":-110,
"end_range":-85,
"color_code":"dist_normal"
},
"-85":{
"start_range":-85,
"end_range":-80,
"color_code":"dist_warning"
},
"-80":{
"start_range":-80,
"end_range":-65,
"color_code":"dist_bad"
}
}
}
}
},
"arm_ch_qual":{
"field_name":this.field.arm_ch_qual,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"display_props":{
"display_string":"Channel Quality",
"min_length_in_chars":15,
"category":this.fieldCategory.rf_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":20,
"color_code":"dist_bad"
},
"20":{
"start_range":20,
"end_range":40,
"color_code":"dist_warning"
},
"40":{
"start_range":40,
"end_range":100,
"color_code":"dist_normal"
}
}
}
}
},
"rx_phy_events":{
"field_name":this.field.rx_phy_events,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Noise Signals",
"min_length_in_chars":9,
"category":this.fieldCategory.rf_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":100,
"num_buckets":9
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":500,
"color_code":"dist_normal"
},
"500":{
"start_range":500,
"end_range":700,
"color_code":"dist_warning"
},
"700":{
"start_range":700,
"end_range":900,
"color_code":"dist_bad"
}
}
}
}
},
"channel_busy":{
"field_name":this.field.channel_busy,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"Channel Busy",
"display_only_percent_value":true,
"min_length_in_chars":12,
"category":this.fieldCategory.rf_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":50,
"color_code":"dist_normal"
},
"50":{
"start_range":50,
"end_range":80,
"color_code":"dist_warning"
},
"80":{
"start_range":80,
"end_range":100,
"color_code":"dist_bad"
}
}
}
}
},
"channel_free":{
"field_name":this.field.channel_free,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"Channel Free",
"display_only_percent_value":true,
"min_length_in_chars":11,
"category":this.fieldCategory.rf_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
}
}
}
},
"channel_interference":{
"field_name":this.field.channel_interference,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"Interference",
"display_only_percent_value":true,
"min_length_in_chars":11,
"category":this.fieldCategory.rf_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":20,
"color_code":"dist_normal"
},
"20":{
"start_range":20,
"end_range":30,
"color_code":"dist_warning"
},
"30":{
"start_range":30,
"end_range":100,
"color_code":"dist_bad"
}
}
}
}
},
"tx_time":{
"field_name":this.field.tx_time,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"AP Tx Time",
"display_only_percent_value":true,
"min_length_in_chars":10,
"category":this.fieldCategory.rf_stats
}
},
"rx_me_time":{
"field_name":this.field.rx_me_time,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"AP Rx me Time",
"display_only_percent_value":true,
"min_length_in_chars":13,
"category":this.fieldCategory.rf_stats
}
},
"rx_other_time":{
"field_name":this.field.rx_other_time,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"AP Rx other Time",
"display_only_percent_value":true,
"min_length_in_chars":13,
"category":this.fieldCategory.rf_stats
}
},
"rx_time":{
"field_name":this.field.rx_time,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.logging_interval_in_millis,
"display_props":{
"display_string":"AP Rx Time",
"display_only_percent_value":true,
"min_length_in_chars":10,
"category":this.fieldCategory.rf_stats
}
},
"current_channel_utilization":{
"field_name":this.field.current_channel_utilization,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"AP Tx Time":{
"display_string":"AP Tx Time",
"color_code":"dist_normal",
"field_name":this.field.tx_time
},
"AP Rx Time":{
"display_string":"AP Rx Time",
"color_code":"dist_normal",
"field_name":this.field.rx_time
},
"Intereference":{
"display_string":"Intereference",
"color_code":"dist_warning",
"field_name":this.field.channel_interference
},
"Channel Free":{
"display_string":"Channel Free",
"color_code":"gray",
"field_name":this.field.channel_free
}
},
"display_props":{
"display_string":"Channel Utilization",
"min_length_in_chars":17,
"category":this.fieldCategory.rf_stats
}
},
"spectrum_channel_utilization":{
"field_name":this.field.spectrum_channel_utilization,
"data_type":this.dataType.two_dimensional_array,
"base_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"array_details":{
"channel":{
"identifier":"channel",
"display_string":"Channel",
"color_code":""
},
"scan_duration":{
"identifier":"scan_duration",
"display_string":"Scan duration",
"color_code":""
},
"last_scan_time":{
"identifier":"last_scan_time",
"display_string":"Last scan time",
"color_code":""
},
"tx_time":{
"identifier":"tx_time",
"display_string":"AP Tx Time",
"color_code":""
},
"rx_time":{
"identifier":"rx_time",
"display_string":"AP Rx Time",
"color_code":""
},
"ch_interference":{
"identifier":"ch_interference",
"display_string":"Intereference",
"color_code":""
},
"ch_free":{
"identifier":"ch_free",
"display_string":"Channel Free",
"color_code":""
}
},
"display_props":{
"display_string":"Spectrum Channel Utilization",
"min_length_in_chars":8,
"category":this.fieldCategory.rf_stats,
"formatting":this.displayFormatting.custom_formatting
}
},
"tx_frames_received_for_transmit":{
"field_name":this.field.tx_frames_received_for_transmit,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (all recvd for transmission)",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_frames_dropped":{
"field_name":this.field.tx_frames_dropped,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_frames_received_for_transmit,
"display_props":{
"display_string":"Frames (all dropped)",
"min_length_in_chars":18,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_frames_transmitted":{
"field_name":this.field.tx_frames_transmitted,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (all)",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_bytes_received":{
"field_name":this.field.tx_bytes_received,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes (all recvd for transmission)",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_bytes_dropped":{
"field_name":this.field.tx_bytes_dropped,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_bytes_received,
"display_props":{
"display_string":"Bytes (all dropped)",
"min_length_in_chars":16,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_bytes_transmitted":{
"field_name":this.field.tx_bytes_transmitted,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes (all)",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg,
"column_mapping_key":[this.columnMap.bytes]
}
},
"client_health":{
"field_name":this.field.client_health,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"display_props":{
"display_string":"Health(%)",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":25,
"color_code":"dist_bad"
},
"25":{
"start_range":25,
"end_range":50,
"color_code":"dist_warning"
},
"50":{
"start_range":50,
"end_range":100,
"color_code":"dist_normal"
}
}
}
}
},
"total_moves":{
"field_name":this.field.total_moves,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Attempts",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.client_match
}
},
"successful_moves":{
"field_name":this.field.successful_moves,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Successes",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.client_match
}
},
"steer_capability":{
"field_name":this.field.steer_capability,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"enum_details":{
"1":{
"value":1,
"identifier":"no",
"display_string":"no"
},
"0":{
"value":0,
"identifier":"yes",
"display_string":"yes"
}
},
"display_props":{
"display_string":"Supported",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.client_match
}
},
"tx_time_received":{
"field_name":this.field.tx_time_received,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time (all)",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_dropped":{
"field_name":this.field.tx_time_dropped,
"data_type":this.dataType.time,
"is_a_statistic":true,
"percent_of":this.field.tx_time_received,
"display_props":{
"display_string":"Air Time (all dropped)",
"min_length_in_chars":18,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_transmitted":{
"field_name":this.field.tx_time_transmitted,
"data_type":this.dataType.time,
"is_a_statistic":true,
"percent_of":this.field.tx_time_received,
"display_props":{
"display_string":"Time (all transmitted)",
"min_length_in_chars":28,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_data_received_2_4_ghz":{
"field_name":this.field.tx_time_data_received_2_4_ghz,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_data_received_5_ghz":{
"field_name":this.field.tx_time_data_received_5_ghz,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_data_dropped":{
"field_name":this.field.tx_time_data_dropped,
"data_type":this.dataType.time,
"is_a_statistic":true,
"percent_of":this.field.tx_time_data_received,
"display_props":{
"display_string":"Air Time (dropped)",
"min_length_in_chars":16,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_time_data_transmitted":{
"field_name":this.field.tx_time_data_transmitted,
"data_type":this.dataType.time,
"is_a_statistic":true,
"percent_of":this.field.tx_time_data_received,
"display_props":{
"display_string":"Air Time (transmitted)",
"min_length_in_chars":19,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (recvd for transmit)",
"min_length_in_chars":23,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_received_for_transmit_2_4_ghz":{
"field_name":this.field.tx_data_received_for_transmit_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (recvd for transmit)",
"min_length_in_chars":23,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_received_for_transmit_5_ghz":{
"field_name":this.field.tx_data_received_for_transmit_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (recvd for transmit)",
"min_length_in_chars":23,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_received_for_transmit,
"display_props":{
"display_string":"Dropped Frames",
"min_length_in_chars":14,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_dropped_qualitative":{
"field_name":this.field.tx_data_dropped_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"too many",
"display_string":"too many",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Dropped Frames Quality",
"min_length_in_chars":4,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_data_dropped_2_4_ghz":{
"field_name":this.field.tx_data_dropped_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_received_for_transmit_2_4_ghz,
"display_props":{
"display_string":"Dropped Frames",
"min_length_in_chars":14,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_dropped_5_ghz":{
"field_name":this.field.tx_data_dropped_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_received_for_transmit_5_ghz,
"display_props":{
"display_string":"Dropped Frames",
"min_length_in_chars":14,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_transmitted_5_ghz":{
"field_name":this.field.tx_data_transmitted_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_transmitted_2_4_ghz":{
"field_name":this.field.tx_data_transmitted_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_retried":{
"field_name":this.field.tx_data_retried,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Retried Frames",
"min_length_in_chars":13,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_retried_qualitative":{
"field_name":this.field.tx_data_retried_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"too many",
"display_string":"too many",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Retried Frames Quality",
"min_length_in_chars":4,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_data_transmitted_retried":{
"field_name":this.field.tx_data_transmitted_retried,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Retried Frames (success)",
"min_length_in_chars":21,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_bytes_received_for_transmit":{
"field_name":this.field.tx_data_bytes_received_for_transmit,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes (recvd for transmit)",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_bytes_dropped":{
"field_name":this.field.tx_data_bytes_dropped,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_bytes_received_for_transmit,
"display_props":{
"display_string":"Bytes Dropped",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_bytes_transmitted_2_4_ghz":{
"field_name":this.field.tx_data_bytes_transmitted_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_bytes_transmitted_5_ghz":{
"field_name":this.field.tx_data_bytes_transmitted_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"total_bcast_data":{
"field_name":this.field.total_bcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_bcast_data_2_4_ghz":{
"field_name":this.field.total_bcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_bcast_data_5_ghz":{
"field_name":this.field.total_bcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_mcast_data":{
"field_name":this.field.total_mcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_mcast_data_2_4_ghz":{
"field_name":this.field.total_mcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_mcast_data_5_ghz":{
"field_name":this.field.total_mcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_ucast_data":{
"field_name":this.field.total_ucast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_ucast_data_2_4_ghz":{
"field_name":this.field.total_ucast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_ucast_data_5_ghz":{
"field_name":this.field.total_ucast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_data_frames":{
"field_name":this.field.total_data_frames,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"tx_bcast_data":{
"field_name":this.field.tx_bcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_bcast_data_2_4_ghz":{
"field_name":this.field.tx_bcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_bcast_data_5_ghz":{
"field_name":this.field.tx_bcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_ucast_data":{
"field_name":this.field.tx_ucast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_ucast_data_2_4_ghz":{
"field_name":this.field.tx_ucast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_ucast_data_5_ghz":{
"field_name":this.field.tx_ucast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_mcast_data":{
"field_name":this.field.tx_mcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_mcast_data_2_4_ghz":{
"field_name":this.field.tx_mcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_mcast_data_5_ghz":{
"field_name":this.field.tx_mcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.tx_data_transmitted,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"tx_mgmt":{
"field_name":this.field.tx_mgmt,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Mgmt Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_total":{
"field_name":this.field.rx_promisc_total,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_good":{
"field_name":this.field.rx_promisc_good,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_total,
"display_props":{
"display_string":"Rx Good Frames",
"min_length_in_chars":14,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_bad":{
"field_name":this.field.rx_promisc_bad,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_total,
"display_props":{
"display_string":"Rx Bad Frames",
"min_length_in_chars":13,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_bytes":{
"field_name":this.field.rx_promisc_bytes,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Bytes",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_data":{
"field_name":this.field.rx_promisc_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_good,
"display_props":{
"display_string":"Rx Data Frames",
"min_length_in_chars":14,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_promisc_data_bytes":{
"field_name":this.field.rx_promisc_data_bytes,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_bytes,
"display_props":{
"display_string":"Rx Data Bytes",
"min_length_in_chars":16,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.promiscous,
"formatting":this.displayFormatting.kmg
}
},
"rx_frames_others":{
"field_name":this.field.rx_frames_others,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_good,
"display_props":{
"display_string":"Rx Frames (To Others)",
"min_length_in_chars":19,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"rx_bytes_others":{
"field_name":this.field.rx_bytes_others,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_bytes,
"display_props":{
"display_string":"Rx Bytes (To Others)",
"min_length_in_chars":17,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_others":{
"field_name":this.field.rx_data_others,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_data,
"display_props":{
"display_string":"Rx Data Frames (heard from other radios)",
"min_length_in_chars":32,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_bytes_others":{
"field_name":this.field.rx_data_bytes_others,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_promisc_bytes,
"display_props":{
"display_string":"Rx Data Bytes (heard from other radios)",
"min_length_in_chars":32,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"rx_frames":{
"field_name":this.field.rx_frames,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames (all)",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_bytes":{
"field_name":this.field.rx_bytes,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes (all)",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg,
"column_mapping_key":[this.columnMap.bytes]
}
},
"rx_data":{
"field_name":this.field.rx_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_2_4_ghz":{
"field_name":this.field.rx_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_5_ghz":{
"field_name":this.field.rx_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Frames",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Retried Frames",
"min_length_in_chars":13,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_retried_2_4_ghz":{
"field_name":this.field.rx_data_retried_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Retried Frames",
"min_length_in_chars":13,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_retried_5_ghz":{
"field_name":this.field.rx_data_retried_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Retried Frames",
"min_length_in_chars":13,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_retried_qualitative":{
"field_name":this.field.rx_data_retried_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"too many",
"display_string":"too many",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Retried Frames Quality",
"min_length_in_chars":4,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client
}
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_bytes_2_4_ghz":{
"field_name":this.field.rx_data_bytes_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_bytes_5_ghz":{
"field_name":this.field.rx_data_bytes_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":6,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time (to AP)",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats
}
},
"rx_time_data_2_4_ghz":{
"field_name":this.field.rx_time_data_2_4_ghz,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time (to AP)",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats
}
},
"rx_time_data_5_ghz":{
"field_name":this.field.rx_time_data_5_ghz,
"data_type":this.dataType.time,
"is_a_statistic":true,
"display_props":{
"display_string":"Air Time (to AP)",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats
}
},
"rx_bcast_data":{
"field_name":this.field.rx_bcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_bcast_data_2_4_ghz":{
"field_name":this.field.rx_bcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_bcast_data_5_ghz":{
"field_name":this.field.rx_bcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_ucast_data":{
"field_name":this.field.rx_ucast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_ucast_data_2_4_ghz":{
"field_name":this.field.rx_ucast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_ucast_data_5_ghz":{
"field_name":this.field.rx_ucast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_mcast_data":{
"field_name":this.field.rx_mcast_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_mcast_data_2_4_ghz":{
"field_name":this.field.rx_mcast_data_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_mcast_data_5_ghz":{
"field_name":this.field.rx_mcast_data_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"percent_of":this.field.rx_data,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps
}
},
"total_data_throughput_2_4_ghz":{
"field_name":this.field.total_data_throughput_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps
}
},
"total_data_throughput_5_ghz":{
"field_name":this.field.total_data_throughput_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps
}
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"tx_data_throughput_2_4_ghz":{
"field_name":this.field.tx_data_throughput_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"tx_data_throughput_5_ghz":{
"field_name":this.field.tx_data_throughput_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"rx_data_throughput_2_4_ghz":{
"field_name":this.field.rx_data_throughput_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"rx_data_throughput_5_ghz":{
"field_name":this.field.rx_data_throughput_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Usage",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"column_mapping_key":[this.columnMap.data_throughput,this.columnMap.data_throughput_2_4_ghz,this.columnMap.data_throughput_5_ghz]
}
},
"total_data_type_dist":{
"field_name":this.field.total_data_type_dist,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.total_bcast_data
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.total_mcast_data
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.total_ucast_data
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_type_dist":{
"field_name":this.field.tx_data_type_dist,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.tx_bcast_data
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.tx_mcast_data
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.tx_ucast_data
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_type_dist":{
"field_name":this.field.rx_data_type_dist,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.rx_bcast_data
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.rx_mcast_data
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.rx_ucast_data
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"total_data_type_dist_2_4_ghz":{
"field_name":this.field.total_data_type_dist_2_4_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.total_bcast_data_2_4_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.total_mcast_data_2_4_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.total_ucast_data_2_4_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_type_dist_2_4_ghz":{
"field_name":this.field.tx_data_type_dist_2_4_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.tx_bcast_data_2_4_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.tx_mcast_data_2_4_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.tx_ucast_data_2_4_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_type_dist_2_4_ghz":{
"field_name":this.field.rx_data_type_dist_2_4_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.rx_bcast_data_2_4_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.rx_mcast_data_2_4_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.rx_ucast_data_2_4_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"total_data_type_dist_5_ghz":{
"field_name":this.field.total_data_type_dist_5_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.total_bcast_data_5_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.total_mcast_data_5_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.total_ucast_data_5_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"tx_data_type_dist_5_ghz":{
"field_name":this.field.tx_data_type_dist_5_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.tx_bcast_data_5_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.tx_mcast_data_5_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.tx_ucast_data_5_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg
}
},
"rx_data_type_dist_5_ghz":{
"field_name":this.field.rx_data_type_dist_5_ghz,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.rx_bcast_data_5_ghz
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.rx_mcast_data_5_ghz
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.rx_ucast_data_5_ghz
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg
}
},
"snr":{
"field_name":this.field.snr,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"display_props":{
"display_string":"SNR",
"min_length_in_chars":8,
"category":this.fieldCategory.rf_stats,
"unit":this.unit.dB,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":10,
"increments":5,
"num_buckets":10
}
},
"range_list":{
"10":{
"start_range":10,
"end_range":15,
"color_code":"dist_bad"
},
"15":{
"start_range":15,
"end_range":30,
"color_code":"dist_warning"
},
"30":{
"start_range":30,
"end_range":60,
"color_code":"dist_normal"
}
}
}
}
},
"snr_qualitative":{
"field_name":this.field.snr_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"low",
"display_string":"low",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"SNR Quality",
"min_length_in_chars":4
}
},
"association_flags":{
"field_name":this.field.association_flags,
"data_type":this.dataType.bitmask,
"is_a_statistic":false,
"bitmask_details":{
"0":{
"bit_position":0,
"identifier":"abcd",
"display_string":"abcd"
},
"1":{
"bit_position":1,
"identifier":"efgh",
"display_string":"efgh"
},
"2":{
"bit_position":2,
"identifier":"ijkl",
"display_string":"ijkl"
}
},
"display_props":{
"display_string":"Association Flags"
}
},
"speed":{
"field_name":this.field.speed,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Speed",
"min_length_in_chars":11,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"max_negotiated_rate":{
"field_name":this.field.max_negotiated_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Max Speed",
"min_length_in_chars":15,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"speed_qualitative":{
"field_name":this.field.speed_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"low",
"display_string":"low",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Speed Quality",
"min_length_in_chars":4
}
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"tx_avg_data_rate_2_4_ghz":{
"field_name":this.field.tx_avg_data_rate_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"tx_avg_data_rate_5_ghz":{
"field_name":this.field.tx_avg_data_rate_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.to_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"rx_avg_data_rate_2_4_ghz":{
"field_name":this.field.rx_avg_data_rate_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"rx_avg_data_rate_5_ghz":{
"field_name":this.field.rx_avg_data_rate_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"column_group":this.columnGroup.from_client,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"avg_data_rate_2_4_ghz":{
"field_name":this.field.avg_data_rate_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"avg_data_rate_5_ghz":{
"field_name":this.field.avg_data_rate_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Goodput",
"min_length_in_chars":12,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.variable_width_buckets,
"variable_width_buckets":{
"buckets":[0,12000000,54000000,108000000,300000000,450000000,1300000000,1700000000]
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":12000000,
"color_code":"bw_1"
},
"12000000":{
"start_range":12000000,
"end_range":54000000,
"color_code":"bw_2"
},
"54000000":{
"start_range":54000000,
"end_range":108000000,
"color_code":"bw_3"
},
"108000000":{
"start_range":108000000,
"end_range":300000000,
"color_code":"bw_4"
},
"300000000":{
"start_range":300000000,
"end_range":450000000,
"color_code":"bw_5"
},
"450000000":{
"start_range":450000000,
"end_range":1300000000,
"color_code":"bw_6"
},
"1300000000":{
"start_range":1300000000,
"end_range":1700000000,
"color_code":"bw_7"
}
}
}
}
},
"avg_data_rate_qualitative":{
"field_name":this.field.avg_data_rate_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"low",
"display_string":"low",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Goodput Quality",
"min_length_in_chars":4
}
},
"ap_count":{
"field_name":this.field.ap_count,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.ap,
"display_props":{
"display_string":"APs",
"min_length_in_chars":4,
"category":this.fieldCategory.misc
}
},
"ap_count_down":{
"field_name":this.field.ap_count_down,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.ap,
"display_props":{
"display_string":"Down APs",
"min_length_in_chars":8,
"category":this.fieldCategory.misc
}
},
"ap_count_up":{
"field_name":this.field.ap_count_up,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.ap,
"display_props":{
"display_string":"Up APs",
"min_length_in_chars":8,
"category":this.fieldCategory.misc
}
},
"ap_count_low_usage":{
"field_name":this.field.ap_count_low_usage,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.ap,
"display_props":{
"display_string":"Inactive",
"min_length_in_chars":8,
"category":this.fieldCategory.misc
}
},
"ap_un_provisioned":{
"field_name":this.field.ap_un_provisioned,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.ap,
"display_props":{
"display_string":"Unprovisioned",
"min_length_in_chars":10,
"category":this.fieldCategory.misc
}
},
"radio_count":{
"field_name":this.field.radio_count,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_2_4_ghz":{
"field_name":this.field.radio_count_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_5_ghz":{
"field_name":this.field.radio_count_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"ucc_quality_good":{
"field_name":this.field.ucc_quality_good,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Good",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"ucc_good_line"
}
},
"ucc_quality_fair":{
"field_name":this.field.ucc_quality_fair,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Fair",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"ucc_fair_line"
}
},
"ucc_quality_poor":{
"field_name":this.field.ucc_quality_poor,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Poor",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"ucc_bad_line"
}
},
"ucc_quality_no_data":{
"field_name":this.field.ucc_quality_no_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Not Available",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"ucc_unknown"
}
},
"mos_quality_good":{
"field_name":this.field.mos_quality_good,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Good",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"mos_good_line"
}
},
"mos_quality_fair":{
"field_name":this.field.mos_quality_fair,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Fair",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"mos_fair_line"
}
},
"mos_quality_poor":{
"field_name":this.field.mos_quality_poor,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Poor",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"mos_bad_line"
}
},
"mos_quality_no_data":{
"field_name":this.field.mos_quality_no_data,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.ucc_session_record,
"display_props":{
"display_string":"Not Available",
"min_length_in_chars":12,
"category":this.fieldCategory.misc,
"color_code":"mos_unknown"
}
},
"radio_count_high_noise_floor_2_4_ghz":{
"field_name":this.field.radio_count_high_noise_floor_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_high_noise_floor_5_ghz":{
"field_name":this.field.radio_count_high_noise_floor_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_busy_channel_2_4_ghz":{
"field_name":this.field.radio_count_busy_channel_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_busy_channel_5_ghz":{
"field_name":this.field.radio_count_busy_channel_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_high_interfernce_2_4_ghz":{
"field_name":this.field.radio_count_high_interfernce_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_high_interference_5_ghz":{
"field_name":this.field.radio_count_high_interference_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_low_data_rate_2_4_ghz":{
"field_name":this.field.radio_count_low_data_rate_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_low_data_rate_5_ghz":{
"field_name":this.field.radio_count_low_data_rate_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_high_client_density_2_4_ghz":{
"field_name":this.field.radio_count_high_client_density_2_4_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_high_client_density_5_ghz":{
"field_name":this.field.radio_count_high_client_density_5_ghz,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_potential_issues":{
"field_name":this.field.radio_count_potential_issues,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"radio_count_low_usage":{
"field_name":this.field.radio_count_low_usage,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.radio,
"display_props":{
"display_string":"Radios",
"min_length_in_chars":6,
"category":this.fieldCategory.hardware
}
},
"vap_count":{
"field_name":this.field.vap_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"count_of_device":this.deviceType.vap,
"display_props":{
"display_string":"BSSIDs",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count":{
"field_name":this.field.sta_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":3,
"num_buckets":5
}
}
}
}
},
"sta_count_2_4_ghz":{
"field_name":this.field.sta_count_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":3,
"num_buckets":5
}
}
}
}
},
"sta_count_5_ghz":{
"field_name":this.field.sta_count_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":3,
"num_buckets":5
}
}
}
}
},
"sta_count_qualitative":{
"field_name":this.field.sta_count_qualitative,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"normal",
"display_string":"normal"
},
"1":{
"value":1,
"identifier":"high",
"display_string":"high",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Client Density",
"min_length_in_chars":4,
"category":this.fieldCategory.network
}
},
"sta_count_potential_issues":{
"field_name":this.field.sta_count_potential_issues,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_snr_2_4_ghz":{
"field_name":this.field.sta_count_low_snr_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_snr_5_ghz":{
"field_name":this.field.sta_count_low_snr_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_data_rate_2_4_ghz":{
"field_name":this.field.sta_count_low_data_rate_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_data_rate_5_ghz":{
"field_name":this.field.sta_count_low_data_rate_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_speed_2_4_ghz":{
"field_name":this.field.sta_count_low_speed_2_4_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_speed_5_ghz":{
"field_name":this.field.sta_count_low_speed_5_ghz,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"sta_count_low_usage":{
"field_name":this.field.sta_count_low_usage,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Inactive",
"min_length_in_chars":8,
"category":this.fieldCategory.network
}
},
"sta_count_active":{
"field_name":this.field.sta_count_active,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.sta,
"display_props":{
"display_string":"Active",
"min_length_in_chars":6,
"category":this.fieldCategory.network
}
},
"ssid_count":{
"field_name":this.field.ssid_count,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"count_of_device":this.deviceType.ssid,
"display_props":{
"display_string":"WLANs",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"connection_type_classification":{
"field_name":this.field.connection_type_classification,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"optimal",
"display_string":"optimal",
"color_code":"dist_normal"
},
"1":{
"value":1,
"identifier":"less_optimal",
"display_string":"less optimal",
"color_code":"dist_warning"
},
"2":{
"value":2,
"identifier":"sub_optimal",
"display_string":"sub optimal",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Connectivity Type",
"min_length_in_chars":14
}
},
"vlan_flags":{
"field_name":this.field.vlan_flags,
"data_type":this.dataType.bitmask,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"bitmask_details":{
"0":{
"bit_position":0,
"identifier":"VLAN_IS_RANGE_DERIVED",
"display_string":"range derived"
},
"1":{
"bit_position":1,
"identifier":"VLAN_IS_ACTIVE",
"display_string":"active"
},
"2":{
"bit_position":2,
"identifier":"VLAN_IS_INACTIVE",
"display_string":"inactive"
},
"3":{
"bit_position":3,
"identifier":"VLAN_DEFAULT",
"display_string":"default"
},
"4":{
"bit_position":4,
"identifier":"VLAN_INTERNAL",
"display_string":"internal"
},
"5":{
"bit_position":5,
"identifier":"VLAN_WIRED_AUTH",
"display_string":"wired auth"
},
"6":{
"bit_position":6,
"identifier":"VLAN_WIRED_TERM",
"display_string":"wired term"
},
"7":{
"bit_position":7,
"identifier":"VLAN_WIRED_TERM_PEAP",
"display_string":"wired term peap"
},
"8":{
"bit_position":8,
"identifier":"VLAN_WIRED_TERM_TLS",
"display_string":"wired term tls"
}
},
"display_props":{
"display_string":"Vlan Flags",
"min_length_in_chars":20
}
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_data_frame_rate_dist_2_4_ghz":{
"field_name":this.field.tx_data_frame_rate_dist_2_4_ghz,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"tx_data_frame_rate_dist_5_ghz":{
"field_name":this.field.tx_data_frame_rate_dist_5_ghz,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client
}
},
"rx_data_frame_rate_dist_2_4_ghz":{
"field_name":this.field.rx_data_frame_rate_dist_2_4_ghz,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client
}
},
"rx_data_frame_rate_dist_5_ghz":{
"field_name":this.field.rx_data_frame_rate_dist_5_ghz,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Frame Rates",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client
}
},
"tx_data_bytes_rate_dist":{
"field_name":this.field.tx_data_bytes_rate_dist,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Byte Rates",
"min_length_in_chars":16,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.to_client
}
},
"rx_data_bytes_rate_dist":{
"field_name":this.field.rx_data_bytes_rate_dist,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"array_details":{
"0_to_12_Mbps":{
"identifier":"0_to_12_Mbps",
"display_string":"0 to 12 Mbps",
"fd_display_string":"0-12 Mbps",
"color_code":"bw_1"
},
"12_to_54_Mbps":{
"identifier":"12_to_54_Mbps",
"display_string":"12 to 54 Mbps",
"fd_display_string":"12-54 Mbps",
"color_code":"bw_2"
},
"54_to_108_Mbps":{
"identifier":"54_to_108_Mbps",
"display_string":"54 to 108 Mbps",
"fd_display_string":"54-108 Mbps",
"color_code":"bw_3"
},
"108_to_300_Mbps":{
"identifier":"108_to_300_Mbps",
"display_string":"108 to 300 Mbps",
"fd_display_string":"108-300 Mbps",
"color_code":"bw_4"
},
"300_to_450_Mbps":{
"identifier":"300_to_450_Mbps",
"display_string":"300 to 450 Mbps",
"fd_display_string":"300-450 Mbps",
"color_code":"bw_5"
},
"450_to_1300_Mbps":{
"identifier":"450_to_1300_Mbps",
"display_string":"450 to 1300 Mbps",
"fd_display_string":"450-1300 Mbps",
"color_code":"bw_6"
},
"1300_plus_Mbps":{
"identifier":"1300_plus_Mbps",
"display_string":"1300+ Mbps",
"color_code":"bw_7"
}
},
"display_props":{
"display_string":"Byte Rates",
"min_length_in_chars":16,
"category":this.fieldCategory.mac_stats,
"column_group":this.columnGroup.from_client
}
},
"wms_probe_type":{
"field_name":this.field.wms_probe_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"air_monitor",
"display_string":"air-monitor"
},
"1":{
"value":1,
"identifier":"soft_ap",
"display_string":"soft-ap"
},
"2":{
"value":2,
"identifier":"sap_monitor",
"display_string":"sap-monitor"
},
"3":{
"value":3,
"identifier":"mesh_portal",
"display_string":"mesh-portal"
},
"4":{
"value":4,
"identifier":"mesh_point",
"display_string":"mesh-point"
}
},
"display_props":{
"display_string":"WMS Probe Type"
}
},
"mon_ap":{
"field_name":this.field.mon_ap,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Discovered AP",
"min_length_in_chars":25,
"category":this.fieldCategory.info
}
},
"probe":{
"field_name":this.field.probe,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Probe",
"min_length_in_chars":25,
"category":this.fieldCategory.network
}
},
"mon_bssid":{
"field_name":this.field.mon_bssid,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"BSSID",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"mon_ssid":{
"field_name":this.field.mon_ssid,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"SSID",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"mon_ap_type":{
"field_name":this.field.mon_ap_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"soft_ap",
"display_string":"Soft AP"
},
"1":{
"value":1,
"identifier":"cisco_ap",
"display_string":"Cisco AP"
},
"2":{
"value":2,
"identifier":"generic_ap",
"display_string":"Generic AP"
},
"3":{
"value":3,
"identifier":"mesh_ap",
"display_string":"Mesh AP"
}
},
"display_props":{
"display_string":"AP Type",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"mon_radio_phy_type":{
"field_name":this.field.mon_radio_phy_type,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"PHY Type",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"mon_radio_band":{
"field_name":this.field.mon_radio_band,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"80211b__80211g",
"display_string":"2.4 GHz"
},
"1":{
"value":1,
"identifier":"80211a",
"display_string":"5 GHz"
}
},
"display_props":{
"display_string":"Band",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"mon_ap_classification":{
"field_name":this.field.mon_ap_classification,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"unsecure",
"display_string":"Rogue"
},
"1":{
"value":1,
"identifier":"suspect_unsecure",
"display_string":"Suspected Rogue"
},
"2":{
"value":2,
"identifier":"interfering",
"display_string":"Interfering"
},
"3":{
"value":3,
"identifier":"known_interfering",
"display_string":"Neighbor"
},
"4":{
"value":4,
"identifier":"valid",
"display_string":"Valid"
},
"5":{
"value":5,
"identifier":"dos",
"display_string":"Manually Contained"
}
},
"display_props":{
"display_string":"AP Classification",
"min_length_in_chars":16,
"category":this.fieldCategory.classification_details
}
},
"mon_ap_status":{
"field_name":this.field.mon_ap_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"down",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"up",
"display_string":"Yes"
}
},
"display_props":{
"display_string":"Active",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"mon_is_ibss":{
"field_name":this.field.mon_is_ibss,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes"
}
},
"display_props":{
"display_string":"Adhoc",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"mon_ap_current_channel":{
"field_name":this.field.mon_ap_current_channel,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Channel",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"mon_ht_sec_channel":{
"field_name":this.field.mon_ht_sec_channel,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Sec Channel",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"mon_ap_encr":{
"field_name":this.field.mon_ap_encr,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"0",
"display_string":"Unknown"
},
"1":{
"value":1,
"identifier":"1",
"display_string":"Open"
},
"2":{
"value":2,
"identifier":"2",
"display_string":"WEP"
},
"3":{
"value":3,
"identifier":"3",
"display_string":"WEP/WPA"
},
"4":{
"value":4,
"identifier":"4",
"display_string":"WPA"
},
"5":{
"value":5,
"identifier":"5",
"display_string":"WPA2"
}
},
"display_props":{
"display_string":"Encryption",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"mon_ap_encr_cipher":{
"field_name":this.field.mon_ap_encr_cipher,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"0",
"display_string":"None"
},
"1":{
"value":1,
"identifier":"1",
"display_string":"WEP40"
},
"2":{
"value":2,
"identifier":"2",
"display_string":"WEP104"
},
"3":{
"value":3,
"identifier":"3",
"display_string":"TKIP"
},
"4":{
"value":4,
"identifier":"4",
"display_string":"AES"
},
"5":{
"value":5,
"identifier":"5",
"display_string":"Other"
}
},
"display_props":{
"display_string":"Encryption Cipher",
"min_length_in_chars":14,
"category":this.fieldCategory.info
}
},
"mon_ap_encr_auth":{
"field_name":this.field.mon_ap_encr_auth,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"0",
"display_string":"None"
},
"1":{
"value":1,
"identifier":"1",
"display_string":"PSK"
},
"2":{
"value":2,
"identifier":"2",
"display_string":"8021x"
},
"3":{
"value":3,
"identifier":"3",
"display_string":"Other"
}
},
"display_props":{
"display_string":"Encryption Authentication",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"mon_ap_is_dos":{
"field_name":this.field.mon_ap_is_dos,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes"
}
},
"display_props":{
"display_string":"Marked to Contain",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"mon_ap_create_time":{
"field_name":this.field.mon_ap_create_time,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Discovered Time",
"min_length_in_chars":21,
"category":this.fieldCategory.info
}
},
"mon_ap_match_conf_level":{
"field_name":this.field.mon_ap_match_conf_level,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Confidence Level",
"min_length_in_chars":14,
"category":this.fieldCategory.classification_details,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":25,
"num_buckets":4
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":25
},
"25":{
"start_range":25,
"end_range":50
},
"50":{
"start_range":50,
"end_range":75
},
"75":{
"start_range":75,
"end_range":100
}
}
}
}
},
"mon_ap_match_type":{
"field_name":this.field.mon_ap_match_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ap_wm",
"display_string":"AP-Wired-Mac-Table"
},
"1":{
"value":1,
"identifier":"cfg_wm",
"display_string":"Config-Wired-Mac-Table"
},
"2":{
"value":2,
"identifier":"eth_gw_wm",
"display_string":"Eth-GW-Wired-Mac-Table"
},
"3":{
"value":3,
"identifier":"eth_wm",
"display_string":"Eth-Wired-Mac-Table"
},
"4":{
"value":4,
"identifier":"ext_wm",
"display_string":"External-Wired-Mac-Table"
},
"5":{
"value":5,
"identifier":"mms",
"display_string":"Mobility-Manager"
},
"6":{
"value":6,
"identifier":"unknown",
"display_string":"Unknown"
},
"7":{
"value":7,
"identifier":"user",
"display_string":"User"
},
"8":{
"value":8,
"identifier":"vap_override",
"display_string":"Base-BSSID-Override"
},
"9":{
"value":9,
"identifier":"class_off",
"display_string":"Classification-Disabled"
},
"10":{
"value":10,
"identifier":"ap_bssid",
"display_string":"AP-BSSID"
},
"11":{
"value":11,
"identifier":"prop_eth_wm",
"display_string":"Propagated-Eth-Wired-Mac-Table"
},
"12":{
"value":12,
"identifier":"ap_rule",
"display_string":"AP-Rule"
},
"13":{
"value":13,
"identifier":"system_wm",
"display_string":"System-Wired-Mac"
},
"14":{
"value":14,
"identifier":"system_gw_wm",
"display_string":"System-GW-Wired-Mac"
}
},
"display_props":{
"display_string":"Match Type",
"min_length_in_chars":30,
"category":this.fieldCategory.classification_details
}
},
"mon_ap_match_method":{
"field_name":this.field.mon_ap_match_method,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"exact",
"display_string":"Exact-Match"
},
"1":{
"value":1,
"identifier":"minus_one",
"display_string":"Minus-One-Match"
},
"2":{
"value":2,
"identifier":"plus_one",
"display_string":"Plus-One-Match"
},
"3":{
"value":3,
"identifier":"unknown",
"display_string":"Unknown"
},
"4":{
"value":4,
"identifier":"oui",
"display_string":"OUI-Match"
}
},
"display_props":{
"display_string":"Match Method",
"min_length_in_chars":15,
"category":this.fieldCategory.classification_details
}
},
"mon_ap_match_name":{
"field_name":this.field.mon_ap_match_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Match AP/Rule Name",
"min_length_in_chars":20,
"category":this.fieldCategory.classification_details
}
},
"mon_ap_match_time":{
"field_name":this.field.mon_ap_match_time,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Match Time",
"min_length_in_chars":21,
"category":this.fieldCategory.classification_details
}
},
"mon_sta":{
"field_name":this.field.mon_sta,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Discovered Client",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"mon_sta_mac_address":{
"field_name":this.field.mon_sta_mac_address,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"mon_sta_status":{
"field_name":this.field.mon_sta_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"down",
"display_string":"Down"
},
"1":{
"value":1,
"identifier":"failed",
"display_string":"Failed"
},
"2":{
"value":2,
"identifier":"up",
"display_string":"Up"
}
},
"display_props":{
"display_string":"Status",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"mon_sta_create_time":{
"field_name":this.field.mon_sta_create_time,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Discovered Time",
"min_length_in_chars":21,
"category":this.fieldCategory.info
}
},
"mon_sta_classification":{
"field_name":this.field.mon_sta_classification,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"dos",
"display_string":"Manually-contained"
},
"1":{
"value":1,
"identifier":"interfering",
"display_string":"Interfering"
},
"2":{
"value":2,
"identifier":"valid",
"display_string":"Valid"
}
},
"display_props":{
"display_string":"Client Classification",
"min_length_in_chars":18,
"category":this.fieldCategory.classification_details
}
},
"mon_sta_phy_type":{
"field_name":this.field.mon_sta_phy_type,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"PHY Type",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"mon_sta_is_ap":{
"field_name":this.field.mon_sta_is_ap,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"no"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"yes"
}
},
"display_props":{
"display_string":"Mon STA is AP",
"min_length_in_chars":5,
"category":this.fieldCategory.info
}
},
"mon_ap_count":{
"field_name":this.field.mon_ap_count,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.mon_bssid,
"display_props":{
"display_string":"Mon AP Count",
"min_length_in_chars":6,
"category":this.fieldCategory.misc
}
},
"probe_count":{
"field_name":this.field.probe_count,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"count_of_device":this.deviceType.probe,
"display_props":{
"display_string":"Probe Count",
"min_length_in_chars":6,
"category":this.fieldCategory.misc
}
},
"mon_sta_count":{
"field_name":this.field.mon_sta_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.mon_sta,
"display_props":{
"display_string":"Clients",
"min_length_in_chars":7,
"category":this.fieldCategory.info
}
},
"probe_ap_name":{
"field_name":this.field.probe_ap_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"AP Name",
"min_length_in_chars":16,
"category":this.fieldCategory.detector_ap
}
},
"probe_bssid":{
"field_name":this.field.probe_bssid,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"BSSID",
"min_length_in_chars":17,
"category":this.fieldCategory.detector_ap
}
},
"probe_ip_address":{
"field_name":this.field.probe_ip_address,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Address",
"min_length_in_chars":15,
"category":this.fieldCategory.detector_ap
}
},
"probe_radio_phy_type":{
"field_name":this.field.probe_radio_phy_type,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Radio PHY Type",
"min_length_in_chars":14,
"category":this.fieldCategory.detector_ap
}
},
"wms_event_type":{
"field_name":this.field.wms_event_type,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Event Name",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"wms_event_db_id":{
"field_name":this.field.wms_event_db_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"ID",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"wms_event_name":{
"field_name":this.field.wms_event_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Type",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"wms_event_setting":{
"field_name":this.field.wms_event_setting,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Trigger",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"wms_event_target":{
"field_name":this.field.wms_event_target,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Target",
"min_length_in_chars":17,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.custom_processing
}
},
"wms_event_target_type":{
"field_name":this.field.wms_event_target_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ap",
"display_string":"AP"
},
"1":{
"value":1,
"identifier":"sta",
"display_string":"Client"
},
"2":{
"value":2,
"identifier":"probe",
"display_string":"Probe"
},
"3":{
"value":3,
"identifier":"Any",
"display_string":"Any"
}
},
"display_props":{
"display_string":"Target Type",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"wms_event_feature_action":{
"field_name":this.field.wms_event_feature_action,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"detection",
"display_string":"Detection"
},
"1":{
"value":1,
"identifier":"protection",
"display_string":"Containment"
}
},
"display_props":{
"display_string":"Feature Type",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"wms_event_threat_level":{
"field_name":this.field.wms_event_threat_level,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"low",
"display_string":"Low",
"color_code":"yellow"
},
"1":{
"value":1,
"identifier":"medium",
"display_string":"Med",
"color_code":"dist_warning"
},
"2":{
"value":2,
"identifier":"high",
"display_string":"High",
"color_code":"dist_bad"
}
},
"display_props":{
"display_string":"Level",
"min_length_in_chars":5,
"category":this.fieldCategory.info
}
},
"wms_event_feature_type":{
"field_name":this.field.wms_event_feature_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"infrastructure",
"display_string":"Infrastructure"
},
"1":{
"value":1,
"identifier":"client",
"display_string":"Client"
}
},
"display_props":{
"display_string":"Target Type",
"min_length_in_chars":12,
"category":this.fieldCategory.info
}
},
"wms_event_details":{
"field_name":this.field.wms_event_details,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Details",
"min_length_in_chars":44,
"category":this.fieldCategory.info
}
},
"wms_event_occurences":{
"field_name":this.field.wms_event_occurences,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Occurrences",
"min_length_in_chars":11,
"category":this.fieldCategory.info
}
},
"wms_event_timestamp":{
"field_name":this.field.wms_event_timestamp,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Last Seen",
"min_length_in_chars":21,
"category":this.fieldCategory.info
}
},
"wms_event_wve":{
"field_name":this.field.wms_event_wve,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"WVE ID(s)",
"min_length_in_chars":26,
"category":this.fieldCategory.wve_ids,
"formatting":this.displayFormatting.custom_formatting
}
},
"wms_event_count":{
"field_name":this.field.wms_event_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"count_of_device":this.deviceType.wms_event,
"display_props":{
"display_string":"Events",
"min_length_in_chars":7,
"category":this.fieldCategory.info
}
},
"logging_interval":{
"field_name":this.field.logging_interval,
"data_type":this.dataType.unsigned_int_32,
"is_a_constant":true
},
"logging_interval_in_millis":{
"field_name":this.field.logging_interval_in_millis,
"data_type":this.dataType.unsigned_int_32,
"is_a_constant":true
},
"sys_up_time":{
"field_name":this.field.sys_up_time,
"data_type":this.dataType.time,
"is_a_constant":true,
"display_props":{
"display_string":"Sys Up time",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fqln":{
"field_name":this.field.fqln,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"FQLN",
"min_length_in_chars":255,
"category":this.fieldCategory.info
}
},
"fqln_campus":{
"field_name":this.field.fqln_campus,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"FQLN Campus",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"fqln_bldg":{
"field_name":this.field.fqln_bldg,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"FQLN Building",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"fqln_floor":{
"field_name":this.field.fqln_floor,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"FQLN Floor",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"system_mac":{
"field_name":this.field.system_mac,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"System MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.network
}
},
"switch_ip":{
"field_name":this.field.switch_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Switch IP",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"tunnel_dest_ip":{
"field_name":this.field.tunnel_dest_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Mux Server IP",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"switch_ip_mask":{
"field_name":this.field.switch_ip_mask,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Switch IP Mask",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"switch_default_gw":{
"field_name":this.field.switch_default_gw,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Default Gateway",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"chasis_serial_number":{
"field_name":this.field.chasis_serial_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Serial Number",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"lif_name":{
"field_name":this.field.lif_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Name",
"min_length_in_chars":32,
"category":this.fieldCategory.network,
"sorting":this.field.lif_port_id
}
},
"lif_admin_state":{
"field_name":this.field.lif_admin_state,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"LIF_ADMIN_STATE_DOWN",
"display_string":"disable",
"color_code":"black"
},
"1":{
"value":1,
"identifier":"LIF_ADMIN_STATE_UP",
"display_string":"enable",
"color_code":"green"
}
},
"display_props":{
"display_string":"Config",
"min_length_in_chars":7,
"category":this.fieldCategory.network
}
},
"lif_link_state":{
"field_name":this.field.lif_link_state,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"LIF_LINK_STATE_DOWN",
"display_string":"down",
"color_code":"black"
},
"1":{
"value":1,
"identifier":"LIF_LINK_STATE_UP",
"display_string":"up",
"color_code":"dist_normal"
}
},
"display_props":{
"display_string":"Link State",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"lif_oper_state":{
"field_name":this.field.lif_oper_state,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"LIF_OPER_STATE_DOWN",
"display_string":"down",
"color_code":"black"
},
"1":{
"value":1,
"identifier":"LIF_OPER_STATE_UP",
"display_string":"up",
"color_code":"dist_normal"
}
},
"display_props":{
"display_string":"Oper State",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"lif_status":{
"field_name":this.field.lif_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"LIF_ADMIN_STATE_DOWN",
"display_string":"admin disabled",
"color_code":"red"
},
"1":{
"value":1,
"identifier":"LIF_LINK_STATE_DOWN",
"display_string":"down",
"color_code":"black"
},
"2":{
"value":2,
"identifier":"LIF_OPER_STATE_DOWN",
"display_string":"oper down (link up)",
"color_code":"bw_5"
},
"3":{
"value":3,
"identifier":"LIF_OPER_STATE_UP",
"display_string":"up",
"color_code":"dist_normal"
}
},
"display_props":{
"display_string":"Status",
"min_length_in_chars":16,
"category":this.fieldCategory.network
}
},
"lif_mtu":{
"field_name":this.field.lif_mtu,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"MTU",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"lif_eth_slot":{
"field_name":this.field.lif_eth_slot,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Slot",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"lif_sub_type":{
"field_name":this.field.lif_sub_type,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false
},
"lif_eth_module":{
"field_name":this.field.lif_eth_module,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Module",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"lif_eth_port":{
"field_name":this.field.lif_eth_port,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Port",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"lif_port_id":{
"field_name":this.field.lif_port_id,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Port",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"ssm_lif_eth_speed":{
"field_name":this.field.ssm_lif_eth_speed,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"lif_eth_speed":{
"field_name":this.field.lif_eth_speed,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ARUBA_PORTSPEED_INVALID",
"display_string":"down",
"color_code":"black"
},
"2":{
"value":2,
"identifier":"ARUBA_PORTSPEED_10",
"display_string":"10 M",
"color_code":"speed_10"
},
"3":{
"value":3,
"identifier":"ARUBA_PORTSPEED_100",
"display_string":"100 M",
"color_code":"speed_100"
},
"5":{
"value":5,
"identifier":"ARUBA_PORTSPEED_1000",
"display_string":"1 G",
"color_code":"speed_1000"
},
"13":{
"value":13,
"identifier":"ARUBA_PORTSPEED_10000",
"display_string":"10 G",
"color_code":"speed_10000"
}
},
"display_props":{
"display_string":"Speed",
"min_length_in_chars":12,
"category":this.fieldCategory.network,
"unit":this.unit.bps
}
},
"ssm_lif_eth_duplexity":{
"field_name":this.field.ssm_lif_eth_duplexity,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"lif_eth_duplexity":{
"field_name":this.field.lif_eth_duplexity,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ARUBA_PORTDUPLEX_INVALID",
"display_string":"down",
"color_code":"black"
},
"2":{
"value":2,
"identifier":"ARUBA_PORTDUPLEX_FULL",
"display_string":"full",
"color_code":"duplex_full"
},
"3":{
"value":3,
"identifier":"ARUBA_PORTDUPLEX_HALF",
"display_string":"half",
"color_code":"duplex_half"
}
},
"display_props":{
"display_string":"Duplex",
"min_length_in_chars":12,
"category":this.fieldCategory.network
}
},
"lif_eth_media":{
"field_name":this.field.lif_eth_media,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"ARUBA_LIF_MEDIA_INVALID",
"display_string":"invalid"
},
"1":{
"value":1,
"identifier":"ARUBA_LIF_MEDIA_COPPER",
"display_string":"copper"
},
"2":{
"value":2,
"identifier":"ARUBA_LIF_MEDIA_XAUI",
"display_string":"XAUI"
},
"3":{
"value":3,
"identifier":"ARUBA_LIF_MEDIA_SFP_1G_T",
"display_string":"SFP-1G-T"
},
"4":{
"value":4,
"identifier":"ARUBA_LIF_MEDIA_SFP_1G_X",
"display_string":"SFP-1G-X"
},
"5":{
"value":5,
"identifier":"ARUBA_LIF_MEDIA_SFPP_10G",
"display_string":"SFPP-10G"
},
"6":{
"value":6,
"identifier":"ARUBA_LIF_MEDIA_SFPP_10G_DAC",
"display_string":"SFPP-10G-DAC"
}
},
"display_props":{
"display_string":"Media Type",
"min_length_in_chars":14,
"category":this.fieldCategory.network
}
},
"lif_eth_capability":{
"field_name":this.field.lif_eth_capability,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false
},
"lif_poe_capable":{
"field_name":this.field.lif_poe_capable,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"poe_lc_power_budget_watts":{
"field_name":this.field.poe_lc_power_budget_watts,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"PoE Pwr Budget",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"unit":this.unit.W
}
},
"poe_lc_power_budget":{
"field_name":this.field.poe_lc_power_budget,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"PoE Pwr Budget",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt,
"unit":this.unit.W
}
},
"poe_lc_power_consumed":{
"field_name":this.field.poe_lc_power_consumed,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"PoE Pwr (W)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt
}
},
"system_power_consumed":{
"field_name":this.field.system_power_consumed,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"System Pwr (W)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt
}
},
"total_power_consumed":{
"field_name":this.field.total_power_consumed,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Total Pwr (W)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt
}
},
"poe_lc_power_guard_band":{
"field_name":this.field.poe_lc_power_guard_band,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Pwr Guard Band",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"unit":this.unit.mW
}
},
"poe_lc_power_management_mode":{
"field_name":this.field.poe_lc_power_management_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"1":{
"value":1,
"identifier":"POE_PM_METHOD_DYNAMIC",
"display_string":"dynamic"
},
"2":{
"value":2,
"identifier":"POE_PM_METHOD_STATIC",
"display_string":"static"
},
"3":{
"value":3,
"identifier":"POE_PM_METHOD_CLASS",
"display_string":"class"
}
},
"display_props":{
"display_string":"Pwr Mgmt Mode",
"min_length_in_chars":5,
"category":this.fieldCategory.network
}
},
"poe_status":{
"field_name":this.field.poe_status,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"POE_PORT_DISABLE",
"display_string":"disable",
"color_code":"black"
},
"1":{
"value":1,
"identifier":"POE_PORT_OFF",
"display_string":"not drawing power",
"color_code":"orange"
},
"2":{
"value":2,
"identifier":"POE_PORT_ON",
"display_string":"drawing power",
"color_code":"dist_normal"
}
},
"display_props":{
"display_string":"PoE Status",
"min_length_in_chars":17,
"category":this.fieldCategory.network
}
},
"ssm_poe_port_enable":{
"field_name":this.field.ssm_poe_port_enable,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"poe_port_enable":{
"field_name":this.field.poe_port_enable,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"POE_PORT_DISABLE",
"display_string":"disable",
"color_code":"black"
},
"1":{
"value":1,
"identifier":"POE_PORT_ENABLE",
"display_string":"enable",
"color_code":"poe_enabled"
}
},
"display_props":{
"display_string":"PoE Config",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"ssm_poe_port_ppl":{
"field_name":this.field.ssm_poe_port_ppl,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false
},
"poe_port_ppl":{
"field_name":this.field.poe_port_ppl,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"PoE Power Limit (W)",
"min_length_in_chars":12,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt
}
},
"ssm_poe_port_priority":{
"field_name":this.field.ssm_poe_port_priority,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"poe_port_priority":{
"field_name":this.field.poe_port_priority,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"POE_PRIORITY_NA",
"display_string":"n/a"
},
"1":{
"value":1,
"identifier":"POE_PRIORITY_LOW",
"display_string":"low"
},
"2":{
"value":2,
"identifier":"POE_PRIORITY_HIGH",
"display_string":"high"
},
"3":{
"value":3,
"identifier":"POE_PRIORITY_CRITICAL",
"display_string":"critical"
}
},
"display_props":{
"display_string":"PoE Port Priority",
"min_length_in_chars":8,
"category":this.fieldCategory.network
}
},
"poe_port_ps_pd_class":{
"field_name":this.field.poe_port_ps_pd_class,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"PD Class",
"min_length_in_chars":8,
"category":this.fieldCategory.network
}
},
"poe_port_ps_pd_pwr":{
"field_name":this.field.poe_port_ps_pd_pwr,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"Power Consumption (W)",
"min_length_in_chars":16,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.watt
}
},
"poe_port_ps_pd_status_code":{
"field_name":this.field.poe_port_ps_pd_status_code,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"PD Status Code",
"min_length_in_chars":12,
"category":this.fieldCategory.network
}
},
"poe_port_ps_pd_status":{
"field_name":this.field.poe_port_ps_pd_status,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"display_string":"off"
},
"1":{
"value":1,
"display_string":"on"
}
},
"display_props":{
"display_string":"PD Status",
"min_length_in_chars":9,
"category":this.fieldCategory.network
}
},
"ifstat_rx_bcast":{
"field_name":this.field.ifstat_rx_bcast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Broadcast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_mcast":{
"field_name":this.field.ifstat_rx_mcast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Multicast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_ucast":{
"field_name":this.field.ifstat_rx_ucast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Unicast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_frames":{
"field_name":this.field.ifstat_rx_frames,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_bytes":{
"field_name":this.field.ifstat_rx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Bytes",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_usage":{
"field_name":this.field.ifstat_rx_usage,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Usage",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps
}
},
"ifstat_tx_bcast":{
"field_name":this.field.ifstat_tx_bcast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Broadcast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_mcast":{
"field_name":this.field.ifstat_tx_mcast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Multicast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_ucast":{
"field_name":this.field.ifstat_tx_ucast,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Unicast Frames",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_total_bcast":{
"field_name":this.field.ifstat_total_bcast,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Bcast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_total_mcast":{
"field_name":this.field.ifstat_total_mcast,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Mcast Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_total_ucast":{
"field_name":this.field.ifstat_total_ucast,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Ucast Frames",
"min_length_in_chars":11,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_data_type_dist":{
"field_name":this.field.ifstat_data_type_dist,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"Bcast":{
"display_string":"Bcast",
"color_code":"bw_1",
"field_name":this.field.ifstat_total_bcast
},
"Mcast":{
"display_string":"Mcast",
"color_code":"bw_4",
"field_name":this.field.ifstat_total_mcast
},
"Ucast":{
"display_string":"Ucast",
"color_code":"bw_7",
"field_name":this.field.ifstat_total_ucast
}
},
"display_props":{
"display_string":"Frame Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_frames":{
"field_name":this.field.ifstat_tx_frames,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Frames",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_bytes":{
"field_name":this.field.ifstat_tx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Bytes",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_usage":{
"field_name":this.field.ifstat_tx_usage,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Usage",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg_rate,
"unit":this.unit.bps
}
},
"ifstat_rx_align_errors":{
"field_name":this.field.ifstat_rx_align_errors,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Alignment Errors",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_crc_errors":{
"field_name":this.field.ifstat_rx_crc_errors,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx CRC Errors",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_rx_errors":{
"field_name":this.field.ifstat_rx_errors,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Errors",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_tx_collisions":{
"field_name":this.field.ifstat_tx_collisions,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Collisions",
"min_length_in_chars":8,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_total_errors":{
"field_name":this.field.ifstat_total_errors,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Total Errors",
"min_length_in_chars":12,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"ifstat_error_dist":{
"field_name":this.field.ifstat_error_dist,
"data_type":this.dataType.field_array,
"is_a_statistic":true,
"array_details":{
"collisions":{
"display_string":"collisions",
"color_code":"dist_warning",
"field_name":this.field.ifstat_tx_collisions
},
"CRC":{
"display_string":"CRC",
"color_code":"dist_bad",
"field_name":this.field.ifstat_rx_crc_errors
},
"alignment":{
"display_string":"alignment",
"color_code":"yellow",
"field_name":this.field.ifstat_rx_align_errors
}
},
"display_props":{
"display_string":"Error Types",
"min_length_in_chars":15,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"firmware":{
"field_name":this.field.firmware,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Firmware",
"min_length_in_chars":32,
"category":this.fieldCategory.hardware
}
},
"platform_model":{
"field_name":this.field.platform_model,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Model",
"min_length_in_chars":32,
"category":this.fieldCategory.hardware
}
},
"sys_power_perct":{
"field_name":this.field.sys_power_perct,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Power",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"sys_fan_speed_perct":{
"field_name":this.field.sys_fan_speed_perct,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Fan Speed",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"sys_temp_perct":{
"field_name":this.field.sys_temp_perct,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"sys_avg_temp":{
"field_name":this.field.sys_avg_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Avg Temp Sensor",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware,
"unit":this.unit.C
}
},
"sys_max_temp":{
"field_name":this.field.sys_max_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Max Temp Sensor",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware,
"unit":this.unit.C
}
},
"sys_avg_fan_speed":{
"field_name":this.field.sys_avg_fan_speed,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Fan Speed",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware,
"unit":this.unit.RPM
}
},
"sys_fan_status":{
"field_name":this.field.sys_fan_status,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"display_string":"absent",
"color_code":"red"
},
"4":{
"value":4,
"display_string":"failed",
"color_code":"red"
},
"32":{
"value":32,
"display_string":"full speed",
"color_code":"red"
},
"8":{
"value":8,
"display_string":"low speed",
"color_code":"green"
},
"16":{
"value":16,
"display_string":"normal speed",
"color_code":"green"
}
},
"display_props":{
"display_string":"Fan Status",
"min_length_in_chars":12,
"category":this.fieldCategory.hardware
}
},
"sys_psu_0_cat":{
"field_name":this.field.sys_psu_0_cat,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"2":{
"value":2,
"display_string":"present"
},
"3":{
"value":3,
"display_string":"absent",
"color_code":"red"
},
"4":{
"value":4,
"display_string":"failed",
"color_code":"red"
},
"5":{
"value":5,
"display_string":"not_supported",
"color_code":"red"
}
},
"display_props":{
"display_string":"PSU 0",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"sys_psu_1_cat":{
"field_name":this.field.sys_psu_1_cat,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"2":{
"value":2,
"display_string":"present"
},
"3":{
"value":3,
"display_string":"absent",
"color_code":"red"
},
"4":{
"value":4,
"display_string":"failed",
"color_code":"red"
},
"5":{
"value":5,
"display_string":"not_supported",
"color_code":"red"
}
},
"display_props":{
"display_string":"PSU 1",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"slot_number":{
"field_name":this.field.slot_number,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Slot",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"stack_node_slot_num":{
"field_name":this.field.stack_node_slot_num,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Slot",
"min_length_in_chars":5,
"category":this.fieldCategory.hardware
}
},
"stack_node_state":{
"field_name":this.field.stack_node_state,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"display_string":"active"
},
"1":{
"value":1,
"display_string":"dormant (version mistmatch)"
},
"2":{
"value":2,
"display_string":"dormant (split)",
"color_code":"red"
},
"3":{
"value":3,
"identifier":"State",
"display_string":"dormant (slot exceeded)",
"color_code":"red"
}
},
"display_props":{
"display_string":"",
"min_length_in_chars":10,
"category":this.fieldCategory.hardware
}
},
"stack_node_role":{
"field_name":this.field.stack_node_role,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"display_string":"invalid",
"color_code":"red"
},
"1":{
"value":1,
"display_string":"primary"
},
"2":{
"value":2,
"display_string":"secondary"
},
"3":{
"value":3,
"display_string":"member"
}
},
"display_props":{
"display_string":"Role",
"min_length_in_chars":10,
"category":this.fieldCategory.hardware
}
},
"stack_node_name":{
"field_name":this.field.stack_node_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Stack Node",
"min_length_in_chars":15,
"category":this.fieldCategory.hardware
}
},
"stack_node_serial":{
"field_name":this.field.stack_node_serial,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Serial",
"min_length_in_chars":15,
"category":this.fieldCategory.hardware
}
},
"stack_node_firmware_ver":{
"field_name":this.field.stack_node_firmware_ver,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false
},
"stack_node_mac_address":{
"field_name":this.field.stack_node_mac_address,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Node MAC",
"min_length_in_chars":17,
"category":this.fieldCategory.hardware
}
},
"stack_topo_root_mac":{
"field_name":this.field.stack_topo_root_mac,
"data_type":this.dataType.mac_address,
"is_a_statistic":false
},
"stack_topo_nbr_mac":{
"field_name":this.field.stack_topo_nbr_mac,
"data_type":this.dataType.mac_address,
"is_a_statistic":false
},
"stack_topo_key":{
"field_name":this.field.stack_topo_key,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false
},
"stack_topo_root_ifname":{
"field_name":this.field.stack_topo_root_ifname,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false
},
"stack_topo_nbr_ifname":{
"field_name":this.field.stack_topo_nbr_ifname,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false
},
"fw_session_id":{
"field_name":this.field.fw_session_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Session No.",
"min_length_in_chars":12
}
},
"fw_web_cc_md5_0":{
"field_name":this.field.fw_web_cc_md5_0,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"MD5 0",
"min_length_in_chars":17
}
},
"fw_web_cc_md5_1":{
"field_name":this.field.fw_web_cc_md5_1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"MD5 1",
"min_length_in_chars":17
}
},
"web_cc_cat":{
"field_name":this.field.web_cc_cat,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Web Content Category",
"min_length_in_chars":32
}
},
"fw_web_cc_cat_id":{
"field_name":this.field.fw_web_cc_cat_id,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Web Content Category ID",
"min_length_in_chars":12
}
},
"fw_web_cc_rep":{
"field_name":this.field.fw_web_cc_rep,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"unknown",
"display_string":"Unknown",
"color_code":"wc_unknown",
"image":"/images/x-down.gif"
},
"1":{
"value":1,
"identifier":"high_risk",
"display_string":"High-Risk",
"color_code":"wc_highrisk",
"image":"/images/highrisk.png"
},
"2":{
"value":2,
"identifier":"suspicious",
"display_string":"Suspicious",
"color_code":"wc_suspicious",
"image":"/images/suspicious.png"
},
"3":{
"value":3,
"identifier":"moderate_risk",
"display_string":"Moderate-Risk",
"color_code":"wc_moderaterisk",
"image":"/images/moderaterisk.png"
},
"4":{
"value":4,
"identifier":"low_risk",
"display_string":"Low-Risk",
"color_code":"wc_lowrisk",
"image":"/images/lowrisk.png"
},
"5":{
"value":5,
"identifier":"trustworthy",
"display_string":"Trustworthy",
"color_code":"wc_trustworthy",
"image":"/images/trustworthy.png"
}
},
"display_props":{
"display_string":"Web Content Reputation Score",
"min_length_in_chars":26
}
},
"blk_web_cc_rep":{
"field_name":this.field.blk_web_cc_rep,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"unknown",
"display_string":"Unknown",
"color_code":"wc_unknown",
"image":"/images/x-down.gif"
},
"1":{
"value":1,
"identifier":"high_risk",
"display_string":"High-Risk",
"color_code":"wc_highrisk",
"image":"/images/highrisk.png"
},
"2":{
"value":2,
"identifier":"suspicious",
"display_string":"Suspicious",
"color_code":"wc_suspicious",
"image":"/images/suspicious.png"
},
"3":{
"value":3,
"identifier":"moderate_risk",
"display_string":"Moderate-Risk",
"color_code":"wc_moderaterisk",
"image":"/images/moderaterisk.png"
},
"4":{
"value":4,
"identifier":"low_risk",
"display_string":"Low-Risk",
"color_code":"wc_lowrisk",
"image":"/images/lowrisk.png"
},
"5":{
"value":5,
"identifier":"trustworthy",
"display_string":"Trustworthy",
"color_code":"wc_trustworthy",
"image":"/images/trustworthy.png"
}
},
"display_props":{
"display_string":"Blocked Web Content Reputation Score",
"min_length_in_chars":26
}
},
"blk_web_cc_url_prefix":{
"field_name":this.field.blk_web_cc_url_prefix,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Blocked Web Content URL Prefix",
"min_length_in_chars":64
}
},
"fw_web_cc_url_prefix":{
"field_name":this.field.fw_web_cc_url_prefix,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Web Content URL Prefix",
"min_length_in_chars":64
}
},
"fw_session_direction":{
"field_name":this.field.fw_session_direction,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"image":"/images/session-out-icon-grey.png"
},
"1":{
"value":1,
"image":"/images/session-in-icon-grey.png"
}
},
"display_props":{
"display_string":"",
"min_length_in_chars":4,
"category":this.fieldCategory.hardware
}
},
"fw_src_ip":{
"field_name":this.field.fw_src_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Source IP",
"min_length_in_chars":15
}
},
"fw_client_ip":{
"field_name":this.field.fw_client_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"User",
"min_length_in_chars":15
}
},
"fw_client_display_name":{
"field_name":this.field.fw_client_display_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"User",
"min_length_in_chars":25
}
},
"fw_ip_protocol":{
"field_name":this.field.fw_ip_protocol,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"6":{
"value":6,
"display_string":"tcp"
},
"17":{
"value":17,
"display_string":"udp"
}
},
"display_props":{
"display_string":"IP Protocol",
"min_length_in_chars":10
}
},
"app_id":{
"field_name":this.field.app_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Application",
"min_length_in_chars":10
}
},
"app_name":{
"field_name":this.field.app_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Application",
"min_length_in_chars":20
}
},
"app_category_id":{
"field_name":this.field.app_category_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Application Category",
"min_length_in_chars":10
}
},
"app_category_name":{
"field_name":this.field.app_category_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Application Category",
"min_length_in_chars":20
}
},
"app_display_name":{
"field_name":this.field.app_display_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Application",
"min_length_in_chars":20
}
},
"fw_dest_id":{
"field_name":this.field.fw_dest_id,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination IP",
"min_length_in_chars":15
}
},
"fw_dest_display_name":{
"field_name":this.field.fw_dest_display_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination Name/IP",
"min_length_in_chars":32
}
},
"fw_dest_name":{
"field_name":this.field.fw_dest_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination Name/IP",
"min_length_in_chars":40
}
},
"fw_dest_alias_id":{
"field_name":this.field.fw_dest_alias_id,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination",
"min_length_in_chars":15
}
},
"fw_dest_alias_name":{
"field_name":this.field.fw_dest_alias_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination Alias",
"min_length_in_chars":20
}
},
"fw_dest_alias_display_name":{
"field_name":this.field.fw_dest_alias_display_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination",
"min_length_in_chars":40
}
},
"fw_ingress_id":{
"field_name":this.field.fw_ingress_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"WLAN",
"min_length_in_chars":10
}
},
"fw_ingress_name":{
"field_name":this.field.fw_ingress_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"WLAN",
"min_length_in_chars":25
}
},
"fw_uplink_vlan":{
"field_name":this.field.fw_uplink_vlan,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Uplink Vlan",
"min_length_in_chars":5
}
},
"fw_total_pkts":{
"field_name":this.field.fw_total_pkts,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Packets",
"min_length_in_chars":9,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"fw_tx_pkts":{
"field_name":this.field.fw_tx_pkts,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Tx Packets",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"fw_rx_pkts":{
"field_name":this.field.fw_rx_pkts,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Rx Packets",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"fw_total_bytes":{
"field_name":this.field.fw_total_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Bytes",
"min_length_in_chars":7,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.percent_bar_kmg
}
},
"fw_tx_bytes":{
"field_name":this.field.fw_tx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Tx Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"fw_rx_bytes":{
"field_name":this.field.fw_rx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Rx Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.mac_stats,
"formatting":this.displayFormatting.kmg
}
},
"fw_session_count":{
"field_name":this.field.fw_session_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Sessions",
"min_length_in_chars":8
}
},
"fw_ip_rep_thrt_msk":{
"field_name":this.field.fw_ip_rep_thrt_msk,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Threat Mask",
"min_length_in_chars":1
}
},
"fw_ip_geo_ctry_code":{
"field_name":this.field.fw_ip_geo_ctry_code,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"country code",
"min_length_in_chars":1
}
},
"fw_country_code_threat_mask":{
"field_name":this.field.fw_country_code_threat_mask,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Key",
"min_length_in_chars":1
}
},
"fw_ip_rep_thrt_desc":{
"field_name":this.field.fw_ip_rep_thrt_desc,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Threat",
"min_length_in_chars":24,
"category":this.fieldCategory.info
}
},
"fw_ip_geo_ctry_code_alpha_2":{
"field_name":this.field.fw_ip_geo_ctry_code_alpha_2,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Country Code",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fw_ip_geo_ctry_desc":{
"field_name":this.field.fw_ip_geo_ctry_desc,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Country",
"min_length_in_chars":24,
"category":this.fieldCategory.info
}
},
"fw_country_code_app_category":{
"field_name":this.field.fw_country_code_app_category,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Key",
"min_length_in_chars":1
}
},
"client_auth_type":{
"field_name":this.field.client_auth_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"none",
"display_string":"None"
},
"1":{
"value":1,
"identifier":"captive_portal",
"display_string":"Captive Portal"
},
"2":{
"value":2,
"identifier":"mac",
"display_string":"MAC"
},
"3":{
"value":3,
"identifier":"vpn",
"display_string":"VPN"
},
"4":{
"value":4,
"identifier":"8021x",
"display_string":"8021x"
},
"5":{
"value":5,
"identifier":"kerberos",
"display_string":"Kerberos"
},
"6":{
"value":6,
"identifier":"radius_accounting",
"display_string":"Radius Accounting"
},
"7":{
"value":7,
"identifier":"secureid",
"display_string":"SecureID"
},
"8":{
"value":8,
"identifier":"radius",
"display_string":"Radius"
},
"9":{
"value":9,
"identifier":"mgmt",
"display_string":"Switch Management"
},
"10":{
"value":10,
"identifier":"8021x_machine_auth",
"display_string":"8021x Machine Auth"
},
"11":{
"value":11,
"identifier":"8021x_user_auth",
"display_string":"8021x User Auth"
},
"12":{
"value":12,
"identifier":"8021x_wired_auth",
"display_string":"8021x Wired Auth"
},
"13":{
"value":13,
"identifier":"8021x_wired_machine_auth",
"display_string":"8021x Wired Machine Auth"
},
"14":{
"value":14,
"identifier":"8021x_wired_user_auth",
"display_string":"8021x Wired User Auth"
},
"15":{
"value":15,
"identifier":"public_cookie",
"display_string":"Public Cookie"
},
"16":{
"value":16,
"identifier":"tacacs_accounting",
"display_string":"TACACS Accounting"
},
"17":{
"value":17,
"identifier":"xsec",
"display_string":"xSec"
},
"18":{
"value":18,
"identifier":"xsec_machine_auth",
"display_string":"xSec Machine Auth"
},
"19":{
"value":19,
"identifier":"xsec_user_auth",
"display_string":"xSec User Auth"
},
"20":{
"value":20,
"identifier":"xsec_wired_auth",
"display_string":"xSec Wired Auth"
},
"21":{
"value":21,
"identifier":"xsec_wired_machine_auth",
"display_string":"xSec Wired Machine Auth"
},
"22":{
"value":22,
"identifier":"xsec_wired_user_auth",
"display_string":"xSec Wired User Auth"
},
"23":{
"value":23,
"identifier":"ntlm",
"display_string":"NTLM"
},
"24":{
"value":24,
"identifier":"ap",
"display_string":"AP"
},
"25":{
"value":25,
"identifier":"via_web",
"display_string":"VIA (Web)"
},
"26":{
"value":26,
"identifier":"gis",
"display_string":"GIS"
},
"27":{
"value":27,
"identifier":"transport_vpn",
"display_string":"Transport VPN"
},
"28":{
"value":28,
"identifier":"via_vpn",
"display_string":"VIA (VPN)"
}
},
"display_props":{
"display_string":"Auth Type",
"min_length_in_chars":25,
"category":this.fieldCategory.info
}
},
"client_auth_subtype":{
"field_name":this.field.client_auth_subtype,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"none",
"display_string":"None"
},
"1":{
"value":1,
"identifier":"pap",
"display_string":"PAP"
},
"2":{
"value":2,
"identifier":"chap",
"display_string":"CHAP"
},
"3":{
"value":3,
"identifier":"mschap",
"display_string":"MSCHAP"
},
"4":{
"value":4,
"identifier":"mschapv2",
"display_string":"MSCHAPv2"
},
"5":{
"value":5,
"identifier":"eap_tls",
"display_string":"EAP-TLS"
},
"6":{
"value":6,
"identifier":"eap_ttls",
"display_string":"EAP-TTLS"
},
"7":{
"value":7,
"identifier":"eap_leap",
"display_string":"EAP-LEAP"
},
"8":{
"value":8,
"identifier":"eap_md5",
"display_string":"EAP-MD5"
},
"9":{
"value":9,
"identifier":"eap_peap",
"display_string":"EAP-PEAP"
},
"10":{
"value":10,
"identifier":"eap_fast",
"display_string":"EAP-FAST"
},
"11":{
"value":11,
"identifier":"eap_zlxeap",
"display_string":"EAP-ZLXEAP"
},
"12":{
"value":12,
"identifier":"eap_peap_tlv",
"display_string":"EAP-PEAP-TLV"
},
"13":{
"value":13,
"identifier":"eap_sim",
"display_string":"EAP-SIM"
},
"14":{
"value":14,
"identifier":"eap_aka",
"display_string":"EAP-AKA"
},
"15":{
"value":15,
"identifier":"eap_potp",
"display_string":"EAP-POTP"
},
"16":{
"value":16,
"identifier":"eap_symantec",
"display_string":"EAP-SYMANTEC"
},
"17":{
"value":17,
"identifier":"eap_otp",
"display_string":"EAP-OTP"
},
"18":{
"value":18,
"identifier":"eap_aka_5448",
"display_string":"EAP-AKA-5448"
}
},
"display_props":{
"display_string":"Auth Sub-type",
"min_length_in_chars":13,
"category":this.fieldCategory.info
}
},
"client_encrypt_type":{
"field_name":this.field.client_encrypt_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"none",
"display_string":"None"
},
"1":{
"value":1,
"identifier":"static_wep",
"display_string":"Static WEP"
},
"2":{
"value":2,
"identifier":"dynamic_wep",
"display_string":"Dynamic WEP"
},
"3":{
"value":3,
"identifier":"wpa_psk_tkip",
"display_string":"WPA PSK TKIP"
},
"4":{
"value":4,
"identifier":"wpa_tkip",
"display_string":"WPA TKIP"
},
"5":{
"value":5,
"identifier":"wpa_psk_aes",
"display_string":"WPA PSK AES"
},
"6":{
"value":6,
"identifier":"wpa_aes",
"display_string":"WPA AES"
},
"7":{
"value":7,
"identifier":"wpa2_psk_tkip",
"display_string":"WPA2 PSK TKIP"
},
"8":{
"value":8,
"identifier":"wpa2_tkip",
"display_string":"WPA2 TKIP"
},
"9":{
"value":9,
"identifier":"wpa2_psk_aes",
"display_string":"WPA2 PSK AES"
},
"10":{
"value":10,
"identifier":"wpa2_aes",
"display_string":"WPA2 AES"
},
"11":{
"value":11,
"identifier":"xsec",
"display_string":"xSec"
},
"12":{
"value":12,
"identifier":"wpa2_aes_gcm_128",
"display_string":"WPA2 AES_GCM_128"
},
"13":{
"value":13,
"identifier":"wpa2_aes_gcm_256",
"display_string":"WPA2 AES_GCM_256"
},
"14":{
"value":14,
"identifier":"aes_cmac_128",
"display_string":"AES_CMAC_128"
},
"15":{
"value":15,
"identifier":"unknown",
"display_string":"Unknown"
}
},
"display_props":{
"display_string":"Encryption Type",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"client_conn_type":{
"field_name":this.field.client_conn_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"wired",
"display_string":"Wired"
},
"1":{
"value":1,
"identifier":"wireless",
"display_string":"Wireless"
}
},
"display_props":{
"display_string":"Wired/Wireless",
"min_length_in_chars":14
}
},
"client_conn_port":{
"field_name":this.field.client_conn_port,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Connected Port",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"client_fwd_mode":{
"field_name":this.field.client_fwd_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"FORWARD_TUNNEL_ENCRYPTED",
"display_string":"Tunnel"
},
"1":{
"value":1,
"identifier":"FORWARD_BRIDGE",
"display_string":"Forward Bridged"
},
"2":{
"value":2,
"identifier":"FORWARD_TUNNEL_DECRYPTED",
"display_string":"Tunnel Decrypted"
},
"3":{
"value":3,
"identifier":"FORWARD_SPLIT_TUNNEL",
"display_string":"Split Tunnel"
}
},
"display_props":{
"display_string":"Forward Mode",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"system_total_memory":{
"field_name":this.field.system_total_memory,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Total Memory in Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"system_available_memory":{
"field_name":this.field.system_available_memory,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Available Memory in Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.kmg
}
},
"system_cached_memory":{
"field_name":this.field.system_cached_memory,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Cached Memory Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.kmg
}
},
"cpuload_system":{
"field_name":this.field.cpuload_system,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"System (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"cpuload_user":{
"field_name":this.field.cpuload_user,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"User (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"cpuload_idle":{
"field_name":this.field.cpuload_idle,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Idle (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"internal_flash_total_memory":{
"field_name":this.field.internal_flash_total_memory,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flash Total (Bytes)",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"internal_flash_used_memory":{
"field_name":this.field.internal_flash_used_memory,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flash used (Bytes)",
"min_length_in_chars":10,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.kmg
}
},
"internal_flash_free_memory":{
"field_name":this.field.internal_flash_free_memory,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"flash remaining (in Bytes)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"cpu_temperature":{
"field_name":this.field.cpu_temperature,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"CPU Temperature (degree C)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"card_temperature":{
"field_name":this.field.card_temperature,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Card Temperature(degree C)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"u24_local_temp":{
"field_name":this.field.u24_local_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"U24 - Local Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"q1_remote1_temp":{
"field_name":this.field.q1_remote1_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Q1  - Remote 1 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"q2_remote2_temp":{
"field_name":this.field.q2_remote2_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Q2  - Remote 2 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"u44_local_temp":{
"field_name":this.field.u44_local_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"U44 - Local Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"amp_processor_card_temp":{
"field_name":this.field.amp_processor_card_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"AMP Processor Card Temperature",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.amp_board_temp
}
},
"amp_mobility_processor_temp":{
"field_name":this.field.amp_mobility_processor_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"AMP mobility_processor Temperature",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.amp_board_temp
}
},
"u29_remote1_temp":{
"field_name":this.field.u29_remote1_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"U29  - Remote 1 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"q36_remote2_temp":{
"field_name":this.field.q36_remote2_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Q36  - Remote 2 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"j2_ddrA_temp":{
"field_name":this.field.j2_ddrA_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"J2  - DDR A Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"j4_ddrB_temp":{
"field_name":this.field.j4_ddrB_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"J4  - DDR B Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"j1_ddrC_temp":{
"field_name":this.field.j1_ddrC_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"J1  - DDR C Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"j3_ddrD_temp":{
"field_name":this.field.j3_ddrD_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"J3  - DDR D Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"port_0_temp":{
"field_name":this.field.port_0_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Port 0 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"port_1_temp":{
"field_name":this.field.port_1_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Port 1 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.main_board_temp
}
},
"u21_local_temp":{
"field_name":this.field.u21_local_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"U21 - Local Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.interface_board_temp
}
},
"q4_remote1_temp":{
"field_name":this.field.q4_remote1_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Q4  - Remote 1 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.interface_board_temp
}
},
"q3_remote2_temp":{
"field_name":this.field.q3_remote2_temp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Q3  - Remote 2 Temp",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"column_group":this.columnGroup.interface_board_temp
}
},
"cpu_temperature_valid_bit":{
"field_name":this.field.cpu_temperature_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"CPU Temperature Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"card_temperature_valid_bit":{
"field_name":this.field.card_temperature_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"CARD Temperature Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"q3_remote2_temp_valid_bit":{
"field_name":this.field.q3_remote2_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"q3_remote2_temp Temperature Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.interface_board_temp
}
},
"q4_remote1_temp_valid_bit":{
"field_name":this.field.q4_remote1_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"q4_remote1_temp Temperature Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.interface_board_temp
}
},
"u21_local_temp_valid_bit":{
"field_name":this.field.u21_local_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"U21 - Local Temp Temperature Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.interface_board_temp
}
},
"port_1_temp_valid_bit":{
"field_name":this.field.port_1_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"port_1 temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"port_0_temp_valid_bit":{
"field_name":this.field.port_0_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"port_0 temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"j3_ddrD_temp_valid_bit":{
"field_name":this.field.j3_ddrD_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"j3_ddrD_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"j1_ddrC_temp_valid_bit":{
"field_name":this.field.j1_ddrC_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"j1_ddrC_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"j4_ddrB_temp_valid_bit":{
"field_name":this.field.j4_ddrB_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"j4_ddrB_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"j2_ddrA_temp_valid_bit":{
"field_name":this.field.j2_ddrA_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"j2_ddrA_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"q36_remote2_temp_valid_bit":{
"field_name":this.field.q36_remote2_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"q36_remote2_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"u29_remote1_temp_valid_bit":{
"field_name":this.field.u29_remote1_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"u29_remote1_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"u44_local_temp_valid_bit":{
"field_name":this.field.u44_local_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"u44_local_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"q1_remote1_temp_valid_bit":{
"field_name":this.field.q1_remote1_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"q1_remote1_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"q2_remote2_temp_valid_bit":{
"field_name":this.field.q2_remote2_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"q2_remote2_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"u24_local_temp_valid_bit":{
"field_name":this.field.u24_local_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"u24_local_temp Valid bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.main_board_temp
}
},
"amp_mobility_processor_temp_valid_bit":{
"field_name":this.field.amp_mobility_processor_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"amp_mobility_processor_temp_valid_bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.amp_board_temp
}
},
"amp_processor_card_temp_valid_bit":{
"field_name":this.field.amp_processor_card_temp_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"amp_processor_card_temp_valid_bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.amp_board_temp
}
},
"fan_max_speed_A":{
"field_name":this.field.fan_max_speed_A,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan max speed A (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_max_speed_B":{
"field_name":this.field.fan_max_speed_B,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan max speed B (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_max_speed_C":{
"field_name":this.field.fan_max_speed_C,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan max speed C (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_max_speed_D":{
"field_name":this.field.fan_max_speed_D,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan max speed D (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_max_speed_E":{
"field_name":this.field.fan_max_speed_E,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed E (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_high_mark_A":{
"field_name":this.field.fan_speed_high_mark_A,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed high mark A(RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_high_mark_B":{
"field_name":this.field.fan_speed_high_mark_B,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_high mark B (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_high_mark_C":{
"field_name":this.field.fan_speed_high_mark_C,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed high mark C (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_high_mark_D":{
"field_name":this.field.fan_speed_high_mark_D,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_high_mark_D (RPM)",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_high_mark_E":{
"field_name":this.field.fan_speed_high_mark_E,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_high_mark_E (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_A":{
"field_name":this.field.fan_speed_medium_mark_A,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed medium mark A(RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_B":{
"field_name":this.field.fan_speed_medium_mark_B,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_medium mark B (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_C":{
"field_name":this.field.fan_speed_medium_mark_C,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed medium mark C (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_D":{
"field_name":this.field.fan_speed_medium_mark_D,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_medium_mark_D (RPM)",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_E":{
"field_name":this.field.fan_speed_medium_mark_E,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_medium_mark_E (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_A":{
"field_name":this.field.fan_speed_low_mark_A,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed low mark A(RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_B":{
"field_name":this.field.fan_speed_low_mark_B,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_low mark B (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_C":{
"field_name":this.field.fan_speed_low_mark_C,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed low mark C (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_D":{
"field_name":this.field.fan_speed_low_mark_D,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_low_mark_D (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_E":{
"field_name":this.field.fan_speed_low_mark_E,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_low_mark_E (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_low_mark_M3mk1":{
"field_name":this.field.fan_speed_low_mark_M3mk1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_low_mark_M3mk1 (RPM)",
"min_length_in_chars":4,
"category":this.fieldCategory.info
}
},
"fan_speed_medium_mark_M3mk1":{
"field_name":this.field.fan_speed_medium_mark_M3mk1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_medium_mark_M3mk1 (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_high_mark_M3mk1":{
"field_name":this.field.fan_speed_high_mark_M3mk1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_speed_high_mark_M3mk1 (RPM)",
"min_length_in_chars":4,
"category":this.fieldCategory.info
}
},
"fan_max_speed_M3mk1":{
"field_name":this.field.fan_max_speed_M3mk1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan_max_speed_M3mk1 (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"fan_speed_M3mk1":{
"field_name":this.field.fan_speed_M3mk1,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"M3mk1 CPU Fan Speed (RPM)",
"min_length_in_chars":4,
"category":this.fieldCategory.info
}
},
"fan_speed_M3mk1_valid_bit":{
"field_name":this.field.fan_speed_M3mk1_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed M3mk1 Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_A":{
"field_name":this.field.fan_speed_A,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed A (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_B":{
"field_name":this.field.fan_speed_B,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed B (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_C":{
"field_name":this.field.fan_speed_C,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed C (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_D":{
"field_name":this.field.fan_speed_D,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed D (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_E":{
"field_name":this.field.fan_speed_E,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed E (RPM)",
"min_length_in_chars":10,
"category":this.fieldCategory.network
}
},
"fan_speed_A_valid_bit":{
"field_name":this.field.fan_speed_A_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed A Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_B_valid_bit":{
"field_name":this.field.fan_speed_B_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed B Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_C_valid_bit":{
"field_name":this.field.fan_speed_C_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed C Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_D_valid_bit":{
"field_name":this.field.fan_speed_D_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed D Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"fan_speed_E_valid_bit":{
"field_name":this.field.fan_speed_E_valid_bit,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"fan speed E Valid Bit",
"min_length_in_chars":2,
"category":this.fieldCategory.info
}
},
"controller_name":{
"field_name":this.field.controller_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Name",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"controller_model_no":{
"field_name":this.field.controller_model_no,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Model",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"country":{
"field_name":this.field.country,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Country",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"serial_number":{
"field_name":this.field.serial_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Serial #",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"mac_address_start":{
"field_name":this.field.mac_address_start,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"MAC ADDRESS START",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"mac_address_end":{
"field_name":this.field.mac_address_end,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"MAC ADDRESS END",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"boottime_timestamp":{
"field_name":this.field.boottime_timestamp,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"UPTIME",
"min_length_in_chars":21,
"category":this.fieldCategory.network
}
},
"software_version":{
"field_name":this.field.software_version,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"SOFTWARE VERSION",
"min_length_in_chars":256,
"category":this.fieldCategory.info
}
},
"rom_version":{
"field_name":this.field.rom_version,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"ROM VERSION",
"min_length_in_chars":256,
"category":this.fieldCategory.info
}
},
"ucc_sample_ts":{
"field_name":this.field.ucc_sample_ts,
"data_type":this.dataType.timestamp,
"is_a_statistic":true,
"display_props":{
"display_string":"Timestamp",
"min_length_in_chars":21,
"category":this.fieldCategory.info
}
},
"mos":{
"field_name":this.field.mos,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"MOS",
"min_length_in_chars":5,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":1,
"num_buckets":5
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":300,
"color_code":"ucc_bad",
"display_string":"Poor"
},
"300":{
"start_range":300,
"end_range":400,
"color_code":"ucc_fair",
"display_string":"Fair"
},
"400":{
"start_range":400,
"end_range":500,
"color_code":"ucc_good",
"display_string":"Good"
}
}
}
}
},
"final_mos":{
"field_name":this.field.final_mos,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"MOS",
"min_length_in_chars":5,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":1,
"num_buckets":5
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":300,
"color_code":"ucc_bad",
"display_string":"Poor"
},
"300":{
"start_range":300,
"end_range":400,
"color_code":"ucc_fair",
"display_string":"Fair"
},
"400":{
"start_range":400,
"end_range":500,
"color_code":"ucc_good",
"display_string":"Good"
}
}
}
}
},
"ucc_score":{
"field_name":this.field.ucc_score,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"UCC Score",
"min_length_in_chars":9,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2,
"histogram_details":{
"query_params":{
"bucket_type":this.bucketsType.equal_width_buckets,
"equal_width_buckets":{
"start_range":0,
"increments":10,
"num_buckets":10
}
},
"range_list":{
"0":{
"start_range":0,
"end_range":3000,
"color_code":"ucc_bad",
"display_string":"Poor"
},
"3000":{
"start_range":3000,
"end_range":7000,
"color_code":"ucc_fair",
"display_string":"Fair"
},
"7000":{
"start_range":7000,
"end_range":10000,
"color_code":"ucc_good",
"display_string":"Good"
}
}
}
}
},
"ucc_quality":{
"field_name":this.field.ucc_quality,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no_data",
"display_string":"Not Available",
"color_code":"ucc_unknown"
},
"1":{
"value":1,
"identifier":"poor",
"display_string":"Poor",
"color_code":"ucc_bad"
},
"2":{
"value":2,
"identifier":"fair",
"display_string":"Fair",
"color_code":"ucc_fair"
},
"3":{
"value":3,
"identifier":"good",
"display_string":"Good",
"color_code":"ucc_good"
}
},
"display_props":{
"display_string":"UCC Band",
"min_length_in_chars":12
}
},
"mos_quality":{
"field_name":this.field.mos_quality,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no_data",
"display_string":"Not Available",
"color_code":"mos_unknown"
},
"1":{
"value":1,
"identifier":"poor",
"display_string":"Poor",
"color_code":"mos_bad"
},
"2":{
"value":2,
"identifier":"fair",
"display_string":"Fair",
"color_code":"mos_fair"
},
"3":{
"value":3,
"identifier":"good",
"display_string":"Good",
"color_code":"mos_good"
}
},
"display_props":{
"display_string":"MOS Band",
"min_length_in_chars":12
}
},
"ucc_client_health":{
"field_name":this.field.ucc_client_health,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"poor",
"display_string":"Poor",
"color_code":"ucc_red"
},
"1":{
"value":1,
"identifier":"fair",
"display_string":"Fair",
"color_code":"ucc_orange"
},
"2":{
"value":2,
"identifier":"good",
"display_string":"Good",
"color_code":"ucc_green"
}
},
"display_props":{
"display_string":"UCC Client Health",
"min_length_in_chars":18
}
},
"avg_delay":{
"field_name":this.field.avg_delay,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Delay",
"min_length_in_chars":11,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"avg_jitter":{
"field_name":this.field.avg_jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Jitter",
"min_length_in_chars":12,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"avg_packet_loss":{
"field_name":this.field.avg_packet_loss,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Packet Loss(%)",
"min_length_in_chars":14,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2
}
},
"final_avg_delay":{
"field_name":this.field.final_avg_delay,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Delay",
"min_length_in_chars":11,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"final_avg_jitter":{
"field_name":this.field.final_avg_jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Jitter",
"min_length_in_chars":12,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"final_avg_packet_loss":{
"field_name":this.field.final_avg_packet_loss,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Packet Loss(%)",
"min_length_in_chars":14,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.endpoint_stats,
"formatting":this.displayFormatting.decimal2
}
},
"delay":{
"field_name":this.field.delay,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Delay",
"min_length_in_chars":11,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.wlan_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"jitter":{
"field_name":this.field.jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Jitter",
"min_length_in_chars":12,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.wlan_stats,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.msec
}
},
"packet_loss":{
"field_name":this.field.packet_loss,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Packet Loss(%)",
"min_length_in_chars":14,
"category":this.fieldCategory.info,
"column_group":this.columnGroup.wlan_stats,
"formatting":this.displayFormatting.decimal2
}
},
"tx_rate":{
"field_name":this.field.tx_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Avg Tx Rate",
"min_length_in_chars":17,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.Mbps
}
},
"tx_drop":{
"field_name":this.field.tx_drop,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Drop(%)",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2
}
},
"tx_retry":{
"field_name":this.field.tx_retry,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Tx Retry(%)",
"min_length_in_chars":11,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2
}
},
"rx_retry":{
"field_name":this.field.rx_retry,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Rx Retry(%)",
"min_length_in_chars":11,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2
}
},
"rx_rate":{
"field_name":this.field.rx_rate,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Avg Rx Rate",
"min_length_in_chars":17,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.decimal2,
"unit":this.unit.Mbps
}
},
"sta_event":{
"field_name":this.field.sta_event,
"data_type":this.dataType.enum1,
"is_a_statistic":true,
"enum_details":{
"0":{
"value":0,
"identifier":"no_event",
"display_string":"No Event"
},
"1":{
"value":1,
"identifier":"reassoc",
"display_string":"Re-Assoc"
},
"2":{
"value":2,
"identifier":"deauth",
"display_string":"De-Auth"
},
"3":{
"value":3,
"identifier":"disassoc",
"display_string":"Dis-Assoc"
},
"4":{
"value":4,
"identifier":"l2_roam",
"display_string":"L2 Roam"
},
"5":{
"value":5,
"identifier":"l3_roam_away",
"display_string":"L3 Roam(Away)"
},
"6":{
"value":6,
"identifier":"l3_roam_back_home",
"display_string":"L3 Roam(Back-Home)"
}
},
"display_props":{
"display_string":"Event",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"mos_score_vs_ch":{
"field_name":this.field.mos_score_vs_ch,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"not_present",
"display_string":"Not Available",
"color_code":"gray"
},
"1":{
"value":1,
"identifier":"present",
"display_string":"Known",
"color_code":"mos_green"
}
},
"display_props":{
"display_string":"MOS Score vs. Client Health",
"min_length_in_chars":14
}
},
"ucc_score_vs_ch":{
"field_name":this.field.ucc_score_vs_ch,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"not_present",
"display_string":"Not Available",
"color_code":"gray"
},
"1":{
"value":1,
"identifier":"present",
"display_string":"Known",
"color_code":"ucc_green"
}
},
"display_props":{
"display_string":"UCC Score vs. Client Health",
"min_length_in_chars":14
}
},
"sta_roaming":{
"field_name":this.field.sta_roaming,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No",
"color_code":"ucc_green"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes",
"color_code":"ucc_orange"
}
},
"display_props":{
"display_string":"In Call Roam",
"min_length_in_chars":12
}
},
"ho_delay":{
"field_name":this.field.ho_delay,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":true,
"display_props":{
"display_string":"Handoff Delay",
"min_length_in_chars":19,
"category":this.fieldCategory.info,
"unit":this.unit.msec
}
},
"cdr_id":{
"field_name":this.field.cdr_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"CDR ID",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"ucc_call_id":{
"field_name":this.field.ucc_call_id,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"UCC Call ID",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"dest_ip":{
"field_name":this.field.dest_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination IP",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"bw_required":{
"field_name":this.field.bw_required,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Required BW",
"min_length_in_chars":17,
"category":this.fieldCategory.info,
"unit":this.unit.kbps
}
},
"start_time":{
"field_name":this.field.start_time,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Start Time",
"min_length_in_chars":20,
"category":this.fieldCategory.info
}
},
"call_duration":{
"field_name":this.field.call_duration,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Duration",
"min_length_in_chars":12,
"category":this.fieldCategory.info,
"unit":this.unit.sec
}
},
"cac_status":{
"field_name":this.field.cac_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"Deny",
"display_string":"Deny"
},
"1":{
"value":1,
"identifier":"Permit",
"display_string":"Permit"
}
},
"display_props":{
"display_string":"CAC Status",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"call_state":{
"field_name":this.field.call_state,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"100":{
"value":100,
"identifier":"success",
"display_string":"Success"
},
"101":{
"value":101,
"identifier":"fail",
"display_string":"Failed"
},
"102":{
"value":102,
"identifier":"aborted",
"display_string":"Aborted"
},
"103":{
"value":103,
"identifier":"blocked",
"display_string":"Blocked"
},
"104":{
"value":104,
"identifier":"forwarded",
"display_string":"Forwarded"
},
"105":{
"value":105,
"identifier":"alerting",
"display_string":"Alerting"
},
"106":{
"value":106,
"identifier":"hold",
"display_string":"Hold"
},
"107":{
"value":107,
"identifier":"active",
"display_string":"Active"
}
},
"display_props":{
"display_string":"State",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"term_reason":{
"field_name":this.field.term_reason,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"not_applicable",
"display_string":"NA"
},
"1":{
"value":1,
"identifier":"capacity_reached",
"display_string":"Capacity reached"
},
"2":{
"value":2,
"identifier":"401_unauthorized",
"display_string":"401 unauthorized"
},
"3":{
"value":3,
"identifier":"487_req_timeout",
"display_string":"487 request timeout"
},
"4":{
"value":4,
"identifier":"req_timeout",
"display_string":"Request timeout"
},
"5":{
"value":5,
"identifier":"req_cancelled",
"display_string":"Request canceled"
},
"6":{
"value":6,
"identifier":"req_terminated",
"display_string":"Request terminated"
},
"7":{
"value":7,
"identifier":"sess_timeout",
"display_string":"Session timeout"
},
"8":{
"value":8,
"identifier":"sess_timer_expired",
"display_string":"Session timer expired"
},
"9":{
"value":9,
"identifier":"sess_exp_req_timeout",
"display_string":"Session expired - request timeout"
},
"10":{
"value":10,
"identifier":"aborted",
"display_string":"Aborted"
},
"11":{
"value":11,
"identifier":"terminated",
"display_string":"Terminated"
},
"12":{
"value":12,
"identifier":"forwarded",
"display_string":"Forwarded"
},
"13":{
"value":13,
"identifier":"transferred",
"display_string":"Transferred"
},
"14":{
"value":14,
"identifier":"inactivity",
"display_string":"Inactivity"
},
"15":{
"value":15,
"identifier":"wrong_number",
"display_string":"Wrong number"
},
"16":{
"value":16,
"identifier":"peer_reset",
"display_string":"Peer reset"
},
"17":{
"value":17,
"identifier":"client_reset",
"display_string":"Client reset"
},
"18":{
"value":18,
"identifier":"no_answer",
"display_string":"No answer"
},
"19":{
"value":19,
"identifier":"missed",
"display_string":"Missed"
},
"20":{
"value":20,
"identifier":"parked",
"display_string":"Parked"
},
"21":{
"value":21,
"identifier":"invalid_no",
"display_string":"Invalid number"
},
"22":{
"value":22,
"identifier":"tunnel_down",
"display_string":"Tunnel down"
},
"23":{
"value":23,
"identifier":"moved_temporarily",
"display_string":"Moved temporarily"
},
"24":{
"value":24,
"identifier":"4xx_error",
"display_string":"4xx error"
},
"25":{
"value":25,
"identifier":"5xx_error",
"display_string":"5xx error"
},
"26":{
"value":26,
"identifier":"call_leg_doesnot_exist",
"display_string":"Call leg does not exist"
},
"27":{
"value":27,
"identifier":"delts_req",
"display_string":"DELTS request"
},
"28":{
"value":28,
"identifier":"tclas_flow_deleted",
"display_string":"TCLAS flow deleted"
},
"29":{
"value":29,
"identifier":"no_reason",
"display_string":"No reason"
}
},
"display_props":{
"display_string":"Termination Reason",
"min_length_in_chars":18,
"category":this.fieldCategory.info
}
},
"alg":{
"field_name":this.field.alg,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"sip",
"display_string":"SIP"
},
"1":{
"value":1,
"identifier":"sips",
"display_string":"Skype4B"
},
"2":{
"value":2,
"identifier":"sccp",
"display_string":"SCCP"
},
"3":{
"value":3,
"identifier":"h323",
"display_string":"H323"
},
"4":{
"value":4,
"identifier":"ua",
"display_string":"NOE"
},
"5":{
"value":5,
"identifier":"svp",
"display_string":"SVP"
},
"6":{
"value":6,
"identifier":"vocera",
"display_string":"Vocera"
},
"7":{
"value":7,
"identifier":"facetime",
"display_string":"FaceTime"
},
"8":{
"value":8,
"identifier":"wificalling",
"display_string":"WiFi-Calling"
}
},
"display_props":{
"display_string":"ALG",
"min_length_in_chars":6,
"category":this.fieldCategory.info
}
},
"codec":{
"field_name":this.field.codec,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"not_available",
"display_string":"NA"
},
"1":{
"value":1,
"identifier":"g711",
"display_string":"G711"
},
"2":{
"value":2,
"identifier":"g726",
"display_string":"G726"
},
"3":{
"value":3,
"identifier":"gsm",
"display_string":"GSM"
},
"4":{
"value":4,
"identifier":"g723",
"display_string":"G723"
},
"5":{
"value":5,
"identifier":"g722",
"display_string":"G722"
},
"6":{
"value":6,
"identifier":"g728",
"display_string":"G728"
},
"7":{
"value":7,
"identifier":"g729",
"display_string":"G729"
},
"8":{
"value":8,
"identifier":"amr",
"display_string":"AMR"
},
"9":{
"value":9,
"identifier":"ilbc",
"display_string":"ILBC"
},
"10":{
"value":10,
"identifier":"cn",
"display_string":"CN"
},
"11":{
"value":11,
"identifier":"h261",
"display_string":"H261"
},
"12":{
"value":12,
"identifier":"h263",
"display_string":"H263"
},
"13":{
"value":13,
"identifier":"x_msrta",
"display_string":"X-MSRTA"
},
"14":{
"value":14,
"identifier":"x_rtvc1",
"display_string":"X-RTVC1"
},
"15":{
"value":15,
"identifier":"x_h264uc",
"display_string":"X-H264UC"
},
"16":{
"value":16,
"identifier":"x_data",
"display_string":"X-Data"
},
"17":{
"value":17,
"identifier":"siren",
"display_string":"SIREN"
},
"18":{
"value":18,
"identifier":"h264",
"display_string":"H264"
},
"19":{
"value":19,
"identifier":"g7221",
"display_string":"G7221"
},
"20":{
"value":20,
"identifier":"pcmu",
"display_string":"PCMU"
},
"21":{
"value":21,
"identifier":"pcma",
"display_string":"PCMA"
},
"22":{
"value":22,
"identifier":"silk",
"display_string":"SILK"
},
"23":{
"value":23,
"identifier":"red",
"display_string":"RED"
},
"24":{
"value":24,
"identifier":"x_h264fec",
"display_string":"X-H264FEC"
},
"25":{
"value":25,
"identifier":"opus",
"display_string":"OPUS"
},
"26":{
"value":26,
"identifier":"unknown",
"display_string":"Unknown"
}
},
"display_props":{
"display_string":"Codec",
"min_length_in_chars":7,
"category":this.fieldCategory.info
}
},
"media_type":{
"field_name":this.field.media_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"unknown",
"display_string":"Not Available"
},
"1":{
"value":1,
"identifier":"voice",
"display_string":"Voice"
},
"2":{
"value":2,
"identifier":"video",
"display_string":"Video"
},
"3":{
"value":3,
"identifier":"desktop_sharing",
"display_string":"Desktop Sharing"
},
"4":{
"value":4,
"identifier":"file_transfer",
"display_string":"File Transfer"
},
"5":{
"value":5,
"identifier":"voice_conf_call",
"display_string":"Voice/Conf_Call"
},
"6":{
"value":6,
"identifier":"video_conf_call",
"display_string":"Video/Conf_Call"
},
"7":{
"value":7,
"identifier":"desktop_sharing_conf_call",
"display_string":"Desktop-Sharing/Conf_Call"
},
"8":{
"value":8,
"identifier":"file_transfer_conf_call",
"display_string":"File-Transfer/Conf_Call"
}
},
"display_props":{
"display_string":"Application",
"min_length_in_chars":15,
"category":this.fieldCategory.info
}
},
"direction":{
"field_name":this.field.direction,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"outgoing",
"display_string":"OG"
},
"1":{
"value":1,
"identifier":"incoming",
"display_string":"IC"
},
"2":{
"value":2,
"identifier":"unknown",
"display_string":"NA"
}
},
"display_props":{
"display_string":"Direction",
"min_length_in_chars":9,
"category":this.fieldCategory.info
}
},
"unsteerable_reason":{
"field_name":this.field.unsteerable_reason,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"client_ok",
"display_string":"NA"
},
"1":{
"value":1,
"identifier":"sticky_client",
"display_string":"Sticky Client"
},
"2":{
"value":2,
"identifier":"load_balance",
"display_string":"Load Balance"
},
"3":{
"value":3,
"identifier":"band_steer",
"display_string":"Band Steer"
},
"4":{
"value":4,
"identifier":"band_balance",
"display_string":"Band Balance"
},
"5":{
"value":5,
"identifier":"ios_unst",
"display_string":"IOS UNST"
},
"6":{
"value":6,
"identifier":"no_steer",
"display_string":"No Steer"
},
"7":{
"value":7,
"identifier":"vht_steer",
"display_string":"VHT Steer"
}
},
"display_props":{
"display_string":"Roaming state",
"min_length_in_chars":14,
"category":this.fieldCategory.info
}
},
"client_name":{
"field_name":this.field.client_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Client Name",
"min_length_in_chars":15,
"category":this.fieldCategory.info
}
},
"dialled_number":{
"field_name":this.field.dialled_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Called Party",
"min_length_in_chars":12,
"category":this.fieldCategory.info
}
},
"client_wmm":{
"field_name":this.field.client_wmm,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Client WMM AC",
"min_length_in_chars":14,
"category":this.fieldCategory.info
}
},
"modified_wmm":{
"field_name":this.field.modified_wmm,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Modified WMM AC",
"min_length_in_chars":16,
"category":this.fieldCategory.info
}
},
"client_dscp":{
"field_name":this.field.client_dscp,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Client DSCP",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"modified_dscp":{
"field_name":this.field.modified_dscp,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Modified DSCP",
"min_length_in_chars":12,
"category":this.fieldCategory.info
}
},
"qos_correction":{
"field_name":this.field.qos_correction,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No",
"color_code":"ucc_green"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes",
"color_code":"ucc_red"
},
"2":{
"value":2,
"identifier":"no_data",
"display_string":"Not Available",
"color_code":"gray"
}
},
"display_props":{
"display_string":"QoS Correction",
"min_length_in_chars":14
}
},
"ucc_ch_interference":{
"field_name":this.field.ucc_ch_interference,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":true,
"display_props":{
"display_string":"Channel Interference",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"call_over_threshold":{
"field_name":this.field.call_over_threshold,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Call Over Threshold",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"call_denied":{
"field_name":this.field.call_denied,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Call Denied",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"max_concurrent_calls":{
"field_name":this.field.max_concurrent_calls,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Max Concurrent Calls",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"total_calls":{
"field_name":this.field.total_calls,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Total Calls",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"total_bad_calls":{
"field_name":this.field.total_bad_calls,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Total Bad Calls",
"min_length_in_chars":13,
"category":this.fieldCategory.info
}
},
"total_unknown_calls":{
"field_name":this.field.total_unknown_calls,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Unknown Call Legs",
"min_length_in_chars":5,
"category":this.fieldCategory.info
}
},
"is_ch_util_threshold_reached":{
"field_name":this.field.is_ch_util_threshold_reached,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no",
"display_string":"No"
},
"1":{
"value":1,
"identifier":"yes",
"display_string":"Yes"
}
},
"display_props":{
"display_string":"Channel Utilization Threshold Reached",
"min_length_in_chars":30
}
},
"ch_util_threshold_time":{
"field_name":this.field.ch_util_threshold_time,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"Timestamp",
"min_length_in_chars":21,
"category":this.fieldCategory.info
}
},
"mos_connection_type":{
"field_name":this.field.mos_connection_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no_data",
"display_string":"Not Available"
},
"1":{
"value":1,
"identifier":"wireless",
"display_string":"Wireless"
},
"2":{
"value":2,
"identifier":"wired",
"display_string":"Wired"
},
"3":{
"value":3,
"identifier":"external",
"display_string":"External"
}
},
"display_props":{
"display_string":"Connection Type",
"min_length_in_chars":15
}
},
"ucc_connection_type":{
"field_name":this.field.ucc_connection_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"no_data",
"display_string":"Not Available"
},
"1":{
"value":1,
"identifier":"wireless",
"display_string":"Wireless"
},
"2":{
"value":2,
"identifier":"wired",
"display_string":"Wired"
},
"3":{
"value":3,
"identifier":"external",
"display_string":"External"
}
},
"display_props":{
"display_string":"Connection Type",
"min_length_in_chars":15
}
},
"flow_inport":{
"field_name":this.field.flow_inport,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Inport",
"min_length_in_chars":15
}
},
"flow_eth_type":{
"field_name":this.field.flow_eth_type,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Eth Type",
"min_length_in_chars":15
}
},
"flow_vlan":{
"field_name":this.field.flow_vlan,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"VlanID",
"min_length_in_chars":15
}
},
"flow_src_mac":{
"field_name":this.field.flow_src_mac,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Source Mac",
"min_length_in_chars":15
}
},
"flow_dst_mac":{
"field_name":this.field.flow_dst_mac,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Destination Mac",
"min_length_in_chars":15
}
},
"flow_src_ip":{
"field_name":this.field.flow_src_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Source IP",
"min_length_in_chars":15
}
},
"flow_key":{
"field_name":this.field.flow_key,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flows",
"min_length_in_chars":15
}
},
"flow_dst_ip":{
"field_name":this.field.flow_dst_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Dest IP",
"min_length_in_chars":15
}
},
"flow_protocol":{
"field_name":this.field.flow_protocol,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Protocol",
"min_length_in_chars":4
}
},
"flow_src_port":{
"field_name":this.field.flow_src_port,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Source Port",
"min_length_in_chars":15
}
},
"flow_dst_port":{
"field_name":this.field.flow_dst_port,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Dest Port",
"min_length_in_chars":15
}
},
"flow_actions":{
"field_name":this.field.flow_actions,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Actions",
"min_length_in_chars":15
}
},
"flow_sessions":{
"field_name":this.field.flow_sessions,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"count_of_device":this.deviceType.openflow_session_record,
"display_props":{
"display_string":"Sessions",
"min_length_in_chars":15
}
},
"flow_packets":{
"field_name":this.field.flow_packets,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Packets",
"min_length_in_chars":15
}
},
"session_key":{
"field_name":this.field.session_key,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flows",
"min_length_in_chars":15
}
},
"session_user_role":{
"field_name":this.field.session_user_role,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"User",
"min_length_in_chars":15
}
},
"session_user_client":{
"field_name":this.field.session_user_client,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"User",
"min_length_in_chars":15
}
},
"session_ap":{
"field_name":this.field.session_ap,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"AP",
"min_length_in_chars":15
}
},
"session_src_ip":{
"field_name":this.field.session_src_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Source IP",
"min_length_in_chars":15
}
},
"session_dst_ip":{
"field_name":this.field.session_dst_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Dest IP",
"min_length_in_chars":15
}
},
"session_protocol":{
"field_name":this.field.session_protocol,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Protocol",
"min_length_in_chars":15
}
},
"session_src_port":{
"field_name":this.field.session_src_port,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Source Port",
"min_length_in_chars":15
}
},
"session_dst_port":{
"field_name":this.field.session_dst_port,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Dest Port",
"min_length_in_chars":15
}
},
"session_packets":{
"field_name":this.field.session_packets,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Packets",
"min_length_in_chars":15
}
},
"slot_no":{
"field_name":this.field.slot_no,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Max Ports"
}
},
"max_ports":{
"field_name":this.field.max_ports,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Max Ports"
}
},
"ports_admin_state":{
"field_name":this.field.ports_admin_state,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Ports Admin State"
}
},
"ports_oper_state":{
"field_name":this.field.ports_oper_state,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Ports Oper State"
}
},
"controller_ip_ipv4":{
"field_name":this.field.controller_ip_ipv4,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller IPV4 Address",
"min_length_in_chars":15
}
},
"controller_ip_ipv6":{
"field_name":this.field.controller_ip_ipv6,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller IPV6 Address",
"min_length_in_chars":30
}
},
"uplink_priority":{
"field_name":this.field.uplink_priority,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Uplink Priority",
"min_length_in_chars":15
}
},
"uplink_port":{
"field_name":this.field.uplink_port,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Uplink Port",
"min_length_in_chars":11
}
},
"vlan_desc":{
"field_name":this.field.vlan_desc,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Vlan Description",
"min_length_in_chars":16
}
},
"uplink_status":{
"field_name":this.field.uplink_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"uplink_down",
"display_string":"uplink down",
"image":"/images/down.png"
},
"1":{
"value":1,
"identifier":"uplink_up",
"display_string":"uplink up",
"image":"/images/up.png"
}
},
"display_props":{
"display_string":"Uplink Status",
"min_length_in_chars":13
}
},
"wan_status":{
"field_name":this.field.wan_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"wan_unreachable",
"display_string":"wan unreachable",
"image":"/images/down.png"
},
"1":{
"value":1,
"identifier":"wan_reachable",
"display_string":"wan reachable",
"image":"/images/up.png"
},
"2":{
"value":2,
"identifier":"wan_reachability_disabled",
"display_string":"wan reachability disabled",
"image":"/images/disabled.png"
}
},
"display_props":{
"display_string":"Wan Status",
"min_length_in_chars":10
}
},
"uplink_tx_pkts":{
"field_name":this.field.uplink_tx_pkts,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Tx Pkts",
"min_length_in_chars":14
}
},
"uplink_rx_pkts":{
"field_name":this.field.uplink_rx_pkts,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Rx Pkts",
"min_length_in_chars":14
}
},
"uplink_tx_bytes":{
"field_name":this.field.uplink_tx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Tx Bytes",
"min_length_in_chars":15,
"formatting":this.displayFormatting.kmg_rate
}
},
"uplink_rx_bytes":{
"field_name":this.field.uplink_rx_bytes,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Rx Bytes",
"min_length_in_chars":15,
"formatting":this.displayFormatting.kmg_rate
}
},
"master_l3redundancy_key":{
"field_name":this.field.master_l3redundancy_key,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Key for Master L3-Redundancy",
"min_length_in_chars":20
}
},
"master_l3redundancy_role":{
"field_name":this.field.master_l3redundancy_role,
"data_type":this.dataType.enum1,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"enum_details":{
"1":{
"value":1,
"identifier":"master",
"display_string":"master"
},
"2":{
"value":2,
"identifier":"secondary_master",
"display_string":"secondary master"
}
},
"display_props":{
"display_string":"Master L3-Redundancy Role",
"min_length_in_chars":25,
"category":this.fieldCategory.network
}
},
"master_l3redundancy_ip":{
"field_name":this.field.master_l3redundancy_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"IP Adress",
"min_length_in_chars":15,
"category":this.fieldCategory.network
}
},
"master_l3redundancy_status":{
"field_name":this.field.master_l3redundancy_status,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"down",
"display_string":"Down",
"image":"/images/down.png"
},
"1":{
"value":1,
"identifier":"up",
"display_string":"Up",
"image":"/images/up.png"
}
},
"display_props":{
"display_string":"Master L3-redundancy Status",
"min_length_in_chars":27
}
},
"temp_sensor_index":{
"field_name":this.field.temp_sensor_index,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Temperature sensor index"
}
},
"temp_sensor_name":{
"field_name":this.field.temp_sensor_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Temperature sensor Name",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"fan_sensor_index":{
"field_name":this.field.fan_sensor_index,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Fan sensor index"
}
},
"fan_sensor_name":{
"field_name":this.field.fan_sensor_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Fan sensor Name",
"min_length_in_chars":32,
"category":this.fieldCategory.info
}
},
"main_temp_sensor_index":{
"field_name":this.field.main_temp_sensor_index,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Main temperature sensor index"
}
},
"max_temp_sensors":{
"field_name":this.field.max_temp_sensors,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Max temperature sensors"
}
},
"max_fan_sensors":{
"field_name":this.field.max_fan_sensors,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Max fan sensors"
}
},
"temp_low_thrs":{
"field_name":this.field.temp_low_thrs,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Temperature Sensor Low Thresholds"
}
},
"temp_medium_thrs":{
"field_name":this.field.temp_medium_thrs,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Temperature Sensor Medium Thresholds"
}
},
"temp_high_thrs":{
"field_name":this.field.temp_high_thrs,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"display_props":{
"display_string":"Temperature Sensor High Thresholds"
}
},
"fan_low_thrs":{
"field_name":this.field.fan_low_thrs,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"array_details":{
"flt_type1":{
"identifier":"flt_type1",
"display_string":"fan sensor1 thrs",
"color_code":""
},
"flt_type2":{
"identifier":"flt_type2",
"display_string":"fan sensor2 thrs",
"color_code":""
},
"flt_type3":{
"identifier":"flt_type3",
"display_string":"fan sensor3 thrs",
"color_code":""
},
"flt_type4":{
"identifier":"flt_type4",
"display_string":"fan sensor4 thrs",
"color_code":""
},
"flt_type5":{
"identifier":"flt_type5",
"display_string":"fan sensor5 thrs",
"color_code":""
},
"flt_type6":{
"identifier":"flt_type6",
"display_string":"fan sensor6 thrs",
"color_code":""
},
"flt_type7":{
"identifier":"flt_type7",
"display_string":"fan sensor7 thrs",
"color_code":""
},
"flt_type8":{
"identifier":"flt_type8",
"display_string":"fan sensor8 thrs",
"color_code":""
}
},
"display_props":{
"display_string":"Fan low threshold",
"min_length_in_chars":32
}
},
"fan_medium_thrs":{
"field_name":this.field.fan_medium_thrs,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"array_details":{
"fmt_type1":{
"identifier":"fmt_type1",
"display_string":"fan sensor1 thrs",
"color_code":""
},
"fmt_type2":{
"identifier":"fmt_type2",
"display_string":"fan sensor2 thrs",
"color_code":""
},
"fmt_type3":{
"identifier":"fmt_type3",
"display_string":"fan sensor3 thrs",
"color_code":""
},
"fmt_type4":{
"identifier":"fmt_type4",
"display_string":"fan sensor4 thrs",
"color_code":""
},
"fmt_type5":{
"identifier":"fmt_type5",
"display_string":"fan sensor5 thrs",
"color_code":""
},
"fmt_type6":{
"identifier":"fmt_type6",
"display_string":"fan sensor6 thrs",
"color_code":""
},
"fmt_type7":{
"identifier":"fmt_type7",
"display_string":"fan sensor7 thrs",
"color_code":""
},
"fmt_type8":{
"identifier":"fmt_type8",
"display_string":"fan sensor8 thrs",
"color_code":""
}
},
"display_props":{
"display_string":"Fan medimum threshold",
"min_length_in_chars":32
}
},
"fan_high_thrs":{
"field_name":this.field.fan_high_thrs,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"array_details":{
"fht_type1":{
"identifier":"fht_type1",
"display_string":"fan sensor1 thrs",
"color_code":""
},
"fht_type2":{
"identifier":"fht_type2",
"display_string":"fan sensor2 thrs",
"color_code":""
},
"fht_type3":{
"identifier":"fht_type3",
"display_string":"fan sensor3 thrs",
"color_code":""
},
"fht_type4":{
"identifier":"fht_type4",
"display_string":"fan sensor4 thrs",
"color_code":""
},
"fht_type5":{
"identifier":"fht_type5",
"display_string":"fan sensor5 thrs",
"color_code":""
},
"fht_type6":{
"identifier":"fht_type6",
"display_string":"fan sensor6 thrs",
"color_code":""
},
"fht_type7":{
"identifier":"fht_type7",
"display_string":"fan sensor7 thrs",
"color_code":""
},
"fht_type8":{
"identifier":"fht_type8",
"display_string":"fan sensor8 thrs",
"color_code":""
}
},
"display_props":{
"display_string":"Fan high threshold",
"min_length_in_chars":32
}
},
"sys_total_mem":{
"field_name":this.field.sys_total_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Total Memory in Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"sys_avail_mem":{
"field_name":this.field.sys_avail_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Available Memory in Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"sys_cache_mem":{
"field_name":this.field.sys_cache_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"Total Cache Memory in Bytes",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"sys_load":{
"field_name":this.field.sys_load,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"System (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"sys_user_load":{
"field_name":this.field.sys_user_load,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"User (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"sys_idle_load":{
"field_name":this.field.sys_idle_load,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Idle (in percentage)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"sys_flash_total_mem":{
"field_name":this.field.sys_flash_total_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flash Total (Bytes)",
"min_length_in_chars":10,
"category":this.fieldCategory.info,
"formatting":this.displayFormatting.kmg
}
},
"sys_flash_used_mem":{
"field_name":this.field.sys_flash_used_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flash used (Bytes)",
"min_length_in_chars":10,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.kmg
}
},
"sys_flash_free_mem":{
"field_name":this.field.sys_flash_free_mem,
"data_type":this.dataType.unsigned_int_64,
"is_a_statistic":false,
"display_props":{
"display_string":"flash remaining (in Bytes)",
"min_length_in_chars":5,
"category":this.fieldCategory.network,
"formatting":this.displayFormatting.decimal2
}
},
"sys_name":{
"field_name":this.field.sys_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Name",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"sys_model_name":{
"field_name":this.field.sys_model_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Model",
"min_length_in_chars":8,
"category":this.fieldCategory.info
}
},
"sys_serial":{
"field_name":this.field.sys_serial,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Serial #",
"min_length_in_chars":10,
"category":this.fieldCategory.info
}
},
"sys_mac_start":{
"field_name":this.field.sys_mac_start,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"MAC ADDRESS START",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"sys_mac_end":{
"field_name":this.field.sys_mac_end,
"data_type":this.dataType.mac_address,
"is_a_statistic":false,
"display_props":{
"display_string":"MAC ADDRESS END",
"min_length_in_chars":17,
"category":this.fieldCategory.info
}
},
"sys_boot_time":{
"field_name":this.field.sys_boot_time,
"data_type":this.dataType.time,
"is_a_statistic":false,
"display_props":{
"display_string":"UPTIME",
"min_length_in_chars":21,
"category":this.fieldCategory.network
}
},
"sys_sw_ver":{
"field_name":this.field.sys_sw_ver,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"SOFTWARE VERSION",
"min_length_in_chars":256,
"category":this.fieldCategory.info
}
},
"sys_rom_ver":{
"field_name":this.field.sys_rom_ver,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"ROM VERSION",
"min_length_in_chars":256,
"category":this.fieldCategory.info
}
},
"sys_default_part":{
"field_name":this.field.sys_default_part,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"sys_boot_partiton_0",
"display_string":"boot partition 0"
},
"1":{
"value":1,
"identifier":"sys_boot_partiton_1",
"display_string":"boot partition 1"
}
},
"display_props":{
"display_string":"Default Boot Partition",
"min_length_in_chars":30
}
},
"sys_sw_ver_part0":{
"field_name":this.field.sys_sw_ver_part0,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0 Software Version",
"min_length_in_chars":30
}
},
"sys_sw_buildno_part0":{
"field_name":this.field.sys_sw_buildno_part0,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0 Build Number",
"min_length_in_chars":30
}
},
"sys_sw_label_part0":{
"field_name":this.field.sys_sw_label_part0,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0 Label",
"min_length_in_chars":30
}
},
"sys_sw_build_date_part0":{
"field_name":this.field.sys_sw_build_date_part0,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0 Built On",
"min_length_in_chars":30
}
},
"sys_sw_ver_part1":{
"field_name":this.field.sys_sw_ver_part1,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1 Software Version",
"min_length_in_chars":30
}
},
"sys_sw_buildno_part1":{
"field_name":this.field.sys_sw_buildno_part1,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1 Build Number",
"min_length_in_chars":30
}
},
"sys_sw_label_part1":{
"field_name":this.field.sys_sw_label_part1,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1 Label",
"min_length_in_chars":30
}
},
"sys_sw_build_date_part1":{
"field_name":this.field.sys_sw_build_date_part1,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1 Built On",
"min_length_in_chars":30
}
},
"sys_reboot_time":{
"field_name":this.field.sys_reboot_time,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"System Last Reboot Time",
"min_length_in_chars":30
}
},
"sys_reboot_reason":{
"field_name":this.field.sys_reboot_reason,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"System Reboot Reason",
"min_length_in_chars":30
}
},
"temp_sensors_val":{
"field_name":this.field.temp_sensors_val,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_8,
"is_a_statistic":false,
"array_details":{
"tsv_type1":{
"identifier":"tsv_type1",
"display_string":"Temperature sensor1 val",
"color_code":""
},
"tsv_type2":{
"identifier":"tsv_type2",
"display_string":"Temperature sensor2 val",
"color_code":""
},
"tsv_type3":{
"identifier":"tsv_type3",
"display_string":"Temperature sensor3 val",
"color_code":""
},
"tsv_type4":{
"identifier":"tsv_type4",
"display_string":"Temperature sensor4 val",
"color_code":""
},
"tsv_type5":{
"identifier":"tsv_type5",
"display_string":"Temperature sensor5 val",
"color_code":""
},
"tsv_type6":{
"identifier":"tsv_type6",
"display_string":"Temperature sensor6 val",
"color_code":""
},
"tsv_type7":{
"identifier":"tsv_type7",
"display_string":"Temperature sensor7 val",
"color_code":""
},
"tsv_type8":{
"identifier":"tsv_type8",
"display_string":"Temperature sensor8 val",
"color_code":""
},
"tsv_type9":{
"identifier":"tsv_type9",
"display_string":"Temperature sensor9 val",
"color_code":""
},
"tsv_type10":{
"identifier":"tsv_type10",
"display_string":"Temperature sensor10 val",
"color_code":""
},
"tsv_type11":{
"identifier":"tsv_type11",
"display_string":"Temperature sensor11 val",
"color_code":""
},
"tsv_type12":{
"identifier":"tsv_type12",
"display_string":"Temperature sensor12 val",
"color_code":""
},
"tsv_type13":{
"identifier":"tsv_type13",
"display_string":"Temperature sensor13 val",
"color_code":""
},
"tsv_type14":{
"identifier":"tsv_type14",
"display_string":"Temperature sensor14 val",
"color_code":""
},
"tsv_type15":{
"identifier":"tsv_type15",
"display_string":"Temperature sensor15 val",
"color_code":""
},
"tsv_type16":{
"identifier":"tsv_type16",
"display_string":"Temperature sensor16 val",
"color_code":""
},
"tsv_type17":{
"identifier":"tsv_type17",
"display_string":"Temperature sensor17 val",
"color_code":""
},
"tsv_type18":{
"identifier":"tsv_type18",
"display_string":"Temperature sensor18 val",
"color_code":""
},
"tsv_type19":{
"identifier":"tsv_type19",
"display_string":"Temperature sensor19 val",
"color_code":""
},
"tsv_type20":{
"identifier":"tsv_type20",
"display_string":"Temperature sensor20 val",
"color_code":""
},
"tsv_type21":{
"identifier":"tsv_type21",
"display_string":"Temperature sensor21 val",
"color_code":""
},
"tsv_type22":{
"identifier":"tsv_type22",
"display_string":"Temperature sensor22 val",
"color_code":""
},
"tsv_type23":{
"identifier":"tsv_type23",
"display_string":"Temperature sensor23 val",
"color_code":""
},
"tsv_type24":{
"identifier":"tsv_type24",
"display_string":"Temperature sensor24 val",
"color_code":""
}
},
"display_props":{
"display_string":"Temperature Sensor value",
"min_length_in_chars":32
}
},
"fan_sensors_val":{
"field_name":this.field.fan_sensors_val,
"data_type":this.dataType.fixed_size_array,
"base_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"array_details":{
"fsv_type1":{
"identifier":"fsv_type1",
"display_string":"fan sensor1 val",
"color_code":""
},
"fsv_type2":{
"identifier":"fsv_type2",
"display_string":"fan sensor2 val",
"color_code":""
},
"fsv_type3":{
"identifier":"fsv_type3",
"display_string":"fan sensor3 val",
"color_code":""
},
"fsv_type4":{
"identifier":"fsv_type4",
"display_string":"fan sensor4 val",
"color_code":""
},
"fsv_type5":{
"identifier":"fsv_type5",
"display_string":"fan sensor5 val",
"color_code":""
},
"fsv_type6":{
"identifier":"fsv_type6",
"display_string":"fan sensor6 val",
"color_code":""
},
"fsv_type7":{
"identifier":"fsv_type7",
"display_string":"fan sensor7 val",
"color_code":""
},
"fsv_type8":{
"identifier":"fsv_type8",
"display_string":"fan sensor8 val",
"color_code":""
}
},
"display_props":{
"display_string":"Fan Sensor value",
"min_length_in_chars":32
}
},
"partition_0_software_version":{
"field_name":this.field.partition_0_software_version,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0  Software Version",
"min_length_in_chars":30
}
},
"partition_0_build_number":{
"field_name":this.field.partition_0_build_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0  Build Number",
"min_length_in_chars":30
}
},
"partition_0_label":{
"field_name":this.field.partition_0_label,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0  Label",
"min_length_in_chars":30
}
},
"partition_0_builton":{
"field_name":this.field.partition_0_builton,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 0  Built On",
"min_length_in_chars":30
}
},
"partition_1_software_version":{
"field_name":this.field.partition_1_software_version,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1  Software Version",
"min_length_in_chars":30
}
},
"partition_1_build_number":{
"field_name":this.field.partition_1_build_number,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1  Build Number",
"min_length_in_chars":30
}
},
"partition_1_label":{
"field_name":this.field.partition_1_label,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1  Label",
"min_length_in_chars":30
}
},
"partition_1_builton":{
"field_name":this.field.partition_1_builton,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Partition 1  Built On",
"min_length_in_chars":30
}
},
"deployment_mode":{
"field_name":this.field.deployment_mode,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"MSWITCH_ROLE_INVALID",
"display_string":"Mswitch Role Invalid"
},
"1":{
"value":1,
"identifier":"MSWITCH_ROLE_SLMMS",
"display_string":"Mswitch Role SLMMS"
},
"2":{
"value":2,
"identifier":"MSWITCH_ROLE_MMS",
"display_string":"Master"
},
"3":{
"value":3,
"identifier":"MSWITCH_ROLE_LMS",
"display_string":"Local"
},
"4":{
"value":4,
"identifier":"MSWITCH_ROLE_SMMS",
"display_string":"Standby"
},
"5":{
"value":5,
"identifier":"MSWITCH_ROLE_BOC",
"display_string":"Branch"
}
},
"display_props":{
"display_string":"Switch Role {Master | Local } etc",
"min_length_in_chars":30
}
},
"default_boot_partition":{
"field_name":this.field.default_boot_partition,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"boot_partiton_0",
"display_string":"boot partition 0"
},
"1":{
"value":1,
"identifier":"boot_partiton_1",
"display_string":"boot partition 1"
}
},
"display_props":{
"display_string":"Default Boot Partition",
"min_length_in_chars":30
}
},
"event_date":{
"field_name":this.field.event_date,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"TrapQ Event Date",
"min_length_in_chars":30
}
},
"event_time":{
"field_name":this.field.event_time,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"TrapQ Event Time",
"min_length_in_chars":30
}
},
"event_timestamp":{
"field_name":this.field.event_timestamp,
"data_type":this.dataType.timestamp,
"is_a_statistic":false,
"display_props":{
"display_string":"TrapQ Event Timestamp",
"min_length_in_chars":25
}
},
"event":{
"field_name":this.field.event,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"TrapQ Event",
"min_length_in_chars":75
}
},
"trapq_event_index":{
"field_name":this.field.trapq_event_index,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"TrapQ event index number",
"min_length_in_chars":15
}
},
"cbl_total_count":{
"field_name":this.field.cbl_total_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Based License Total Count",
"min_length_in_chars":40
}
},
"cbl_enabled_count":{
"field_name":this.field.cbl_enabled_count,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Controller Based License Enabled Count",
"min_length_in_chars":40
}
},
"cbl_license":{
"field_name":this.field.cbl_license,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"License",
"min_length_in_chars":40
}
},
"cbl_license_status":{
"field_name":this.field.cbl_license_status,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Status",
"min_length_in_chars":10
}
},
"cbl_license_key":{
"field_name":this.field.cbl_license_key,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"License Key",
"min_length_in_chars":40
}
},
"license_role":{
"field_name":this.field.license_role,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"unknown",
"display_string":"Unknown"
},
"1":{
"value":1,
"identifier":"license_client",
"display_string":"License Client"
},
"2":{
"value":2,
"identifier":"license_server",
"display_string":"License Server"
},
"3":{
"value":3,
"identifier":"standby_license_server",
"display_string":"Standby License Server"
}
},
"display_props":{
"display_string":"License Role",
"min_length_in_chars":30
}
},
"license_server_ip":{
"field_name":this.field.license_server_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"License Server IP Address",
"min_length_in_chars":30
}
},
"licenses_expiry_date":{
"field_name":this.field.licenses_expiry_date,
"data_type":this.dataType.time,
"is_a_statistic":false,
"display_props":{
"display_string":"Licenses Expiry Dates",
"min_length_in_chars":30
}
},
"last_contacted_date":{
"field_name":this.field.last_contacted_date,
"data_type":this.dataType.time,
"is_a_statistic":false,
"display_props":{
"display_string":"Date License Server last contacted",
"min_length_in_chars":30
}
},
"centralized_licensing_availability":{
"field_name":this.field.centralized_licensing_availability,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Percentage centralized licensing availability",
"min_length_in_chars":30
}
},
"cl_license_type":{
"field_name":this.field.cl_license_type,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"License",
"min_length_in_chars":30
}
},
"cl_license_total":{
"field_name":this.field.cl_license_total,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Total",
"min_length_in_chars":7
}
},
"cl_license_used":{
"field_name":this.field.cl_license_used,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Used",
"min_length_in_chars":7
}
},
"cl_license_remaining":{
"field_name":this.field.cl_license_remaining,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Remaining",
"min_length_in_chars":10
}
},
"cl_hostname":{
"field_name":this.field.cl_hostname,
"data_type":this.dataType.case_sensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Hostname",
"min_length_in_chars":30
}
},
"cl_ip_address":{
"field_name":this.field.cl_ip_address,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"IP address",
"min_length_in_chars":30
}
},
"cl_access_points":{
"field_name":this.field.cl_access_points,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Access Point",
"min_length_in_chars":30
}
},
"cl_rf_protect":{
"field_name":this.field.cl_rf_protect,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"RF Protect",
"min_length_in_chars":30
}
},
"cl_next_gen_pef":{
"field_name":this.field.cl_next_gen_pef,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"NEXT GEN PEF",
"min_length_in_chars":30
}
},
"cl_webcc":{
"field_name":this.field.cl_webcc,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"WEBCC",
"min_length_in_chars":30
}
},
"cl_last_updated":{
"field_name":this.field.cl_last_updated,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":false,
"display_props":{
"display_string":"Last Update (secs. ago)",
"min_length_in_chars":30
}
},
"ip_probe_key":{
"field_name":this.field.ip_probe_key,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"IP probe key",
"min_length_in_chars":64
}
},
"probe_ip":{
"field_name":this.field.probe_ip,
"data_type":this.dataType.ip_address,
"is_a_statistic":false,
"display_props":{
"display_string":"Probe IP Address",
"min_length_in_chars":16
}
},
"src_intf":{
"field_name":this.field.src_intf,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Probe Interface",
"min_length_in_chars":5
}
},
"avg_rtt":{
"field_name":this.field.avg_rtt,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Average Round Trip Time(in milliseconds)",
"min_length_in_chars":14
}
},
"max_rtt":{
"field_name":this.field.max_rtt,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Maximum Round Trip Time(in milliseconds)",
"min_length_in_chars":14
}
},
"min_rtt":{
"field_name":this.field.min_rtt,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Minimum Round Trip Time(in milliseconds)",
"min_length_in_chars":14
}
},
"uplink_avg_jitter":{
"field_name":this.field.uplink_avg_jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Average Jitter(in milliseconds)",
"min_length_in_chars":14
}
},
"uplink_max_jitter":{
"field_name":this.field.uplink_max_jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Maximum Jitter(in milliseconds)",
"min_length_in_chars":14
}
},
"uplink_min_jitter":{
"field_name":this.field.uplink_min_jitter,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Minimum Jitter(in milliseconds)",
"min_length_in_chars":14
}
},
"uplink_mos_quality":{
"field_name":this.field.uplink_mos_quality,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Uplink Mean Opinion Score(1 to 5)",
"min_length_in_chars":14
}
},
"comp_link":{
"field_name":this.field.comp_link,
"data_type":this.dataType.unsigned_int_16,
"is_a_statistic":false,
"display_props":{
"display_string":"Compression Link",
"min_length_in_chars":8
}
},
"tot_bytes_uncomp":{
"field_name":this.field.tot_bytes_uncomp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Total Bytes Uncompressed",
"min_length_in_chars":16
}
},
"tot_bytes_comp":{
"field_name":this.field.tot_bytes_comp,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Total Bytes Compressed",
"min_length_in_chars":16
}
},
"comp_savings":{
"field_name":this.field.comp_savings,
"data_type":this.dataType.unsigned_int_32,
"is_a_statistic":true,
"display_props":{
"display_string":"Compression Savings",
"display_only_percent_value":true,
"min_length_in_chars":16
}
},
"client_phyc_ht_type":{
"field_name":this.field.client_phyc_ht_type,
"data_type":this.dataType.enum1,
"is_a_statistic":false,
"enum_details":{
"0":{
"value":0,
"identifier":"a",
"display_string":"a",
"color_code":"bw_1"
},
"1":{
"value":1,
"identifier":"a_ht",
"display_string":"5GHz n 20 MHz",
"fd_display_string":"n20",
"breakdown_display_string":"n 20 MHz",
"color_code":"bw_2"
},
"2":{
"value":2,
"identifier":"a_ht_40",
"display_string":"5GHz n 40 MHz",
"fd_display_string":"n40",
"breakdown_display_string":"n 40 MHz",
"color_code":"bw_3"
},
"3":{
"value":3,
"identifier":"g",
"display_string":"g",
"color_code":"bw_2"
},
"4":{
"value":4,
"identifier":"g_ht",
"display_string":"2.4GHz n 20 MHz",
"fd_display_string":"n20",
"breakdown_display_string":"n 20 MHz",
"color_code":"bw_3"
},
"5":{
"value":5,
"identifier":"g_ht_40",
"display_string":"2.4GHz n 40 MHz",
"fd_display_string":"n40",
"breakdown_display_string":"n 40 MHz",
"color_code":"bw_4"
},
"6":{
"value":6,
"identifier":"b",
"display_string":"b",
"color_code":"bw_1"
},
"7":{
"value":7,
"identifier":"ac_ht",
"display_string":"ac 20 MHz",
"fd_display_string":"ac20",
"color_code":"bw_5"
},
"8":{
"value":8,
"identifier":"ac_ht_40",
"display_string":"ac 40 MHz",
"fd_display_string":"ac40",
"color_code":"bw_6"
},
"9":{
"value":9,
"identifier":"ac_ht_80",
"display_string":"ac 80 MHz",
"fd_display_string":"ac80",
"color_code":"bw_7"
},
"10":{
"value":10,
"identifier":"ac_ht_80plus80",
"display_string":"ac 80+80 MHz",
"fd_display_string":"ac80plus80",
"color_code":"bw_8"
},
"11":{
"value":11,
"identifier":"ac_ht_160",
"display_string":"ac 160 MHz",
"fd_display_string":"ac160",
"color_code":"bw_9"
}
},
"display_props":{
"display_string":"Client PHY Capability",
"min_length_in_chars":9,
"text_color_code":"default"
}
},
"client_phyc_nss":{
"field_name":this.field.client_phyc_nss,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"client_phyc_d11_supt":{
"field_name":this.field.client_phyc_d11_supt,
"data_type":this.dataType.unsigned_int_8,
"is_a_statistic":false
},
"server_name":{
"field_name":this.field.server_name,
"data_type":this.dataType.case_insensitive_string,
"is_a_statistic":false,
"display_props":{
"display_string":"Server(IP)",
"min_length_in_chars":32
}
}
},
"device_list":{
"ucc_session_record":{
"device_type":this.deviceType.ucc_session_record,
"owner":this.module.ucm,
"source":this.dataSource.memory,
"num_stat_snapshots":60,
"device_fields":{
"ucc_sample_ts":{
"field_name":this.field.ucc_sample_ts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mos":{
"field_name":this.field.mos,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"final_mos":{
"field_name":this.field.final_mos,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mos_quality":{
"field_name":this.field.mos_quality,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_health":{
"field_name":this.field.client_health,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_client_health":{
"field_name":this.field.ucc_client_health,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_score":{
"field_name":this.field.ucc_score,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_quality":{
"field_name":this.field.ucc_quality,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"avg_delay":{
"field_name":this.field.avg_delay,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"avg_jitter":{
"field_name":this.field.avg_jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"avg_packet_loss":{
"field_name":this.field.avg_packet_loss,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"final_avg_delay":{
"field_name":this.field.final_avg_delay,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"final_avg_jitter":{
"field_name":this.field.final_avg_jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"final_avg_packet_loss":{
"field_name":this.field.final_avg_packet_loss,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"delay":{
"field_name":this.field.delay,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"jitter":{
"field_name":this.field.jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"packet_loss":{
"field_name":this.field.packet_loss,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_rate":{
"field_name":this.field.tx_rate,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_drop":{
"field_name":this.field.tx_drop,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_retry":{
"field_name":this.field.tx_retry,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_retry":{
"field_name":this.field.rx_retry,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_rate":{
"field_name":this.field.rx_rate,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_event":{
"field_name":this.field.sta_event,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mos_score_vs_ch":{
"field_name":this.field.mos_score_vs_ch,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_score_vs_ch":{
"field_name":this.field.ucc_score_vs_ch,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_roaming":{
"field_name":this.field.sta_roaming,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ho_delay":{
"field_name":this.field.ho_delay,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cdr_id":{
"field_name":this.field.cdr_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_call_id":{
"field_name":this.field.ucc_call_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"dest_ip":{
"field_name":this.field.dest_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"bw_required":{
"field_name":this.field.bw_required,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"start_time":{
"field_name":this.field.start_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"call_duration":{
"field_name":this.field.call_duration,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cac_status":{
"field_name":this.field.cac_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"call_state":{
"field_name":this.field.call_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"term_reason":{
"field_name":this.field.term_reason,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"alg":{
"field_name":this.field.alg,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"codec":{
"field_name":this.field.codec,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"media_type":{
"field_name":this.field.media_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"direction":{
"field_name":this.field.direction,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"unsteerable_reason":{
"field_name":this.field.unsteerable_reason,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_name":{
"field_name":this.field.client_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"dialled_number":{
"field_name":this.field.dialled_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_wmm":{
"field_name":this.field.client_wmm,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"modified_wmm":{
"field_name":this.field.modified_wmm,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_dscp":{
"field_name":this.field.client_dscp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"modified_dscp":{
"field_name":this.field.modified_dscp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"qos_correction":{
"field_name":this.field.qos_correction,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"bssid":{
"field_name":this.field.bssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"snr":{
"field_name":this.field.snr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"noise_floor":{
"field_name":this.field.noise_floor,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"channel_busy":{
"field_name":this.field.channel_busy,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"channel":{
"field_name":this.field.channel,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_ch_interference":{
"field_name":this.field.ucc_ch_interference,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mos_connection_type":{
"field_name":this.field.mos_connection_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_connection_type":{
"field_name":this.field.ucc_connection_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"call_over_threshold":{
"field_name":this.field.call_over_threshold,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"call_denied":{
"field_name":this.field.call_denied,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"server_name":{
"field_name":this.field.server_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.cdr_id],
"key_field":this.field.cdr_id,
"group_by":{
"group_by_fields":[this.field.sta_mac_address],
"group_by_field_info_list":{
"sta_mac_address":{
"group_by_field":this.field.sta_mac_address,
"fields":[this.field.sta_mac_address,this.field.cdr_id,this.field.ucc_score,this.field.final_mos,this.field.jitter,this.field.final_avg_jitter,this.field.delay,this.field.final_avg_delay,this.field.packet_loss,this.field.final_avg_packet_loss,this.field.call_duration,this.field.tx_rate,this.field.rx_rate,this.field.bw_required,this.field.cac_status],
"group_by_aggregates":[this.aggregate.none,this.aggregate.count,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.average,this.aggregate.count]
}
}
},
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.ucc_call_id,this.field.client_ip_address,this.field.sta_mac_address,this.field.client_name,this.field.dest_ip,this.field.dialled_number,this.field.alg,this.field.client_health,this.field.call_state,this.field.media_type,this.field.ucc_score,this.field.ucc_quality,this.field.delay,this.field.jitter,this.field.packet_loss,this.field.final_mos,this.field.mos_quality,this.field.final_avg_delay,this.field.final_avg_jitter,this.field.final_avg_packet_loss,this.field.client_wmm,this.field.modified_wmm,this.field.client_dscp,this.field.modified_dscp,this.field.bw_required,this.field.direction,this.field.call_duration,this.field.start_time,this.field.term_reason,this.field.codec,this.field.cac_status,this.field.client_dev_type,this.field.sta_roaming,this.field.qos_correction,this.field.bssid,this.field.ap_name,this.field.server_name]
},
"details":{
"name":this.fieldCategory.details,
"is_default":false,
"fields":[this.field.ucc_call_id,this.field.client_ip_address,this.field.sta_mac_address,this.field.client_name,this.field.dialled_number,this.field.media_type,this.field.client_health,this.field.ucc_quality,this.field.mos_quality,this.field.start_time,this.field.call_duration,this.field.call_state,this.field.term_reason,this.field.sta_roaming,this.field.qos_correction,this.field.alg,this.field.codec,this.field.direction,this.field.client_dev_type,this.field.bssid,this.field.ap_name]
},
"quality":{
"name":this.fieldCategory.quality,
"is_default":false,
"fields":[this.field.ucc_call_id,this.field.client_ip_address,this.field.sta_mac_address,this.field.client_name,this.field.dialled_number,this.field.media_type,this.field.client_health,this.field.ucc_score,this.field.ucc_quality,this.field.delay,this.field.jitter,this.field.packet_loss,this.field.final_mos,this.field.mos_quality,this.field.final_avg_delay,this.field.final_avg_jitter,this.field.final_avg_packet_loss,this.field.bw_required,this.field.start_time,this.field.call_duration,this.field.call_state,this.field.sta_roaming,this.field.qos_correction,this.field.client_dev_type,this.field.bssid,this.field.ap_name]
},
"prioritization":{
"name":this.fieldCategory.prioritization,
"is_default":false,
"fields":[this.field.ucc_call_id,this.field.client_ip_address,this.field.sta_mac_address,this.field.client_name,this.field.dialled_number,this.field.media_type,this.field.qos_correction,this.field.client_wmm,this.field.modified_wmm,this.field.client_dscp,this.field.modified_dscp,this.field.cac_status,this.field.ucc_quality,this.field.client_health,this.field.start_time,this.field.call_duration,this.field.call_state,this.field.sta_roaming,this.field.client_dev_type]
}
}
},
"ucc_ap":{
"device_type":this.deviceType.ucc_ap,
"owner":this.module.ucm,
"source":this.dataSource.memory,
"num_stat_snapshots":60,
"device_fields":{
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_concurrent_calls":{
"field_name":this.field.max_concurrent_calls,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_calls":{
"field_name":this.field.total_calls,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_bad_calls":{
"field_name":this.field.total_bad_calls,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_unknown_calls":{
"field_name":this.field.total_unknown_calls,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"is_ch_util_threshold_reached":{
"field_name":this.field.is_ch_util_threshold_reached,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ch_util_threshold_time":{
"field_name":this.field.ch_util_threshold_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.ap_name],
"key_field":this.field.ap_name,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.ap_name,this.field.max_concurrent_calls,this.field.total_calls,this.field.total_bad_calls]
}
}
},
"ap":{
"device_type":this.deviceType.ap,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_eth_mac_address":{
"field_name":this.field.ap_eth_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_group":{
"field_name":this.field.ap_group,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_deployment_mode":{
"field_name":this.field.ap_deployment_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_model":{
"field_name":this.field.ap_model,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_ip_address":{
"field_name":this.field.ap_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_standby_ip":{
"field_name":this.field.ap_standby_ip,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_standby":{
"field_name":this.field.ap_standby,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_a_ant_gain":{
"field_name":this.field.ap_a_ant_gain,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_g_ant_gain":{
"field_name":this.field.ap_g_ant_gain,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_status":{
"field_name":this.field.ap_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_provisioned":{
"field_name":this.field.ap_provisioned,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_boot_time":{
"field_name":this.field.ap_boot_time,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_uptime":{
"field_name":this.field.ap_uptime,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"master_ip":{
"field_name":this.field.master_ip,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lms_ip":{
"field_name":this.field.lms_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_count":{
"field_name":this.field.radio_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count
}
}
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
}
},
"vap_count":{
"field_name":this.field.vap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.count
}
}
},
"sta_count":{
"field_name":this.field.sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count
}
}
},
"ssid_count":{
"field_name":this.field.ssid_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ssid,
"agg":this.aggregate.count
}
}
}
},
"name_fields":[this.field.ap_name],
"key_field":this.field.ap_eth_mac_address,
"field_category_list":{
"list_tab_cols":{
"name":this.fieldCategory.list_tab_cols,
"is_default":false,
"is_list_tab_fields":true,
"fields":[this.field.ap_status,this.field.sta_count,this.field.ap_ip_address]
},
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.ap_status,this.field.ap_provisioned,this.field.ap_uptime,this.field.sta_count,this.field.ap_deployment_mode,this.field.ap_model,this.field.ap_group,this.field.ap_ip_address,this.field.ap_eth_mac_address]
}
}
},
"radio":{
"device_type":this.deviceType.radio,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"ap_eth_mac_address":{
"field_name":this.field.ap_eth_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.mapped
}
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.mapped
}
}
},
"radio_band":{
"field_name":this.field.radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_bssid":{
"field_name":this.field.radio_bssid,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_phy_type":{
"field_name":this.field.radio_phy_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_ht_phy_type":{
"field_name":this.field.radio_ht_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"channel":{
"field_name":this.field.channel,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"channel_str":{
"field_name":this.field.channel_str,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_mode":{
"field_name":this.field.radio_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"eirp_10x":{
"field_name":this.field.eirp_10x,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_eirp":{
"field_name":this.field.max_eirp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"noise_floor":{
"field_name":this.field.noise_floor,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"arm_ch_qual":{
"field_name":this.field.arm_ch_qual,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_moves":{
"field_name":this.field.total_moves,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"successful_moves":{
"field_name":this.field.successful_moves,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_count":{
"field_name":this.field.sta_count,
"qualitative_field":this.field.sta_count_qualitative,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count
}
}
},
"sta_count_qualitative":{
"field_name":this.field.sta_count_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"current_channel_utilization":{
"field_name":this.field.current_channel_utilization,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_time":{
"field_name":this.field.rx_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time":{
"field_name":this.field.tx_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"channel_interference":{
"field_name":this.field.channel_interference,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"channel_free":{
"field_name":this.field.channel_free,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"channel_busy":{
"field_name":this.field.channel_busy,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_phy_events":{
"field_name":this.field.rx_phy_events,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_me_time":{
"field_name":this.field.rx_me_time,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_other_time":{
"field_name":this.field.rx_other_time,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_frames_received_for_transmit":{
"field_name":this.field.tx_frames_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_frames_transmitted":{
"field_name":this.field.tx_frames_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_frames_dropped":{
"field_name":this.field.tx_frames_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_bytes_received":{
"field_name":this.field.tx_bytes_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_bytes_transmitted":{
"field_name":this.field.tx_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_bytes_dropped":{
"field_name":this.field.tx_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_time_received":{
"field_name":this.field.tx_time_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_transmitted":{
"field_name":this.field.tx_time_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_time_dropped":{
"field_name":this.field.tx_time_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_retried":{
"field_name":this.field.tx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_transmitted_retried":{
"field_name":this.field.tx_data_transmitted_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_bytes_received_for_transmit":{
"field_name":this.field.tx_data_bytes_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_data_bytes_dropped":{
"field_name":this.field.tx_data_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_bcast_data":{
"field_name":this.field.tx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_mcast_data":{
"field_name":this.field.tx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_ucast_data":{
"field_name":this.field.tx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_data_transmitted":{
"field_name":this.field.tx_time_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_time_data_dropped":{
"field_name":this.field.tx_time_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"tx_mgmt":{
"field_name":this.field.tx_mgmt,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_promisc_total":{
"field_name":this.field.rx_promisc_total,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_promisc_good":{
"field_name":this.field.rx_promisc_good,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_promisc_bad":{
"field_name":this.field.rx_promisc_bad,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_frames":{
"field_name":this.field.rx_frames,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_frames_others":{
"field_name":this.field.rx_frames_others,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_promisc_bytes":{
"field_name":this.field.rx_promisc_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_bytes":{
"field_name":this.field.rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_bytes_others":{
"field_name":this.field.rx_bytes_others,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_promisc_data":{
"field_name":this.field.rx_promisc_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data":{
"field_name":this.field.rx_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_data_others":{
"field_name":this.field.rx_data_others,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_promisc_data_bytes":{
"field_name":this.field.rx_promisc_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_data_bytes_others":{
"field_name":this.field.rx_data_bytes_others,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"rx_bcast_data":{
"field_name":this.field.rx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_mcast_data":{
"field_name":this.field.rx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_ucast_data":{
"field_name":this.field.rx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_rate_dist":{
"field_name":this.field.tx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_bytes_rate_dist":{
"field_name":this.field.rx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"total_bcast_data":{
"field_name":this.field.total_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_mcast_data":{
"field_name":this.field.total_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_ucast_data":{
"field_name":this.field.total_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_frames":{
"field_name":this.field.total_data_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap,this.deviceType.sta]
},
"total_data_type_dist":{
"field_name":this.field.total_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_type_dist":{
"field_name":this.field.tx_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_type_dist":{
"field_name":this.field.rx_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"spectrum_channel_utilization":{
"field_name":this.field.spectrum_channel_utilization,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vap_count":{
"field_name":this.field.vap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.count
}
}
},
"ap_quality":{
"field_name":this.field.ap_quality,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
}
},
"name_fields":[this.field.ap_name,this.field.radio_band],
"key_field":this.field.radio_bssid,
"field_category_list":{
"list_tab_cols":{
"name":this.fieldCategory.list_tab_cols,
"is_default":false,
"is_list_tab_fields":true,
"fields":[this.field.radio_mode,this.field.arm_ch_qual,this.field.current_channel_utilization,this.field.total_data_throughput]
},
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.radio_mode,this.field.ap_quality,this.field.sta_count,this.field.channel_str,this.field.eirp_10x,this.field.noise_floor,this.field.arm_ch_qual,this.field.current_channel_utilization,this.field.channel_busy,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.rx_data,this.field.rx_data_retried,this.field.total_moves,this.field.successful_moves]
},
"air_quality":{
"name":this.fieldCategory.air_quality,
"is_default":false,
"fields":[this.field.channel_str,this.field.eirp_10x,this.field.noise_floor,this.field.arm_ch_qual,this.field.current_channel_utilization,this.field.channel_busy,this.field.channel_interference,this.field.channel_free,this.field.tx_time,this.field.rx_time]
},
"to_from_client_stats":{
"name":this.fieldCategory.to_from_client_stats,
"is_default":false,
"fields":[this.field.sta_count,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_bytes,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.tx_data_frame_rate_dist,this.field.tx_avg_data_rate,this.field.rx_data,this.field.rx_data_retried,this.field.rx_data_frame_rate_dist,this.field.rx_avg_data_rate]
}
}
},
"hwmon_sys_info":{
"device_type":this.deviceType.hwmon_sys_info,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"sys_total_mem":{
"field_name":this.field.sys_total_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_avail_mem":{
"field_name":this.field.sys_avail_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_cache_mem":{
"field_name":this.field.sys_cache_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_load":{
"field_name":this.field.sys_load,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_user_load":{
"field_name":this.field.sys_user_load,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_idle_load":{
"field_name":this.field.sys_idle_load,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_flash_total_mem":{
"field_name":this.field.sys_flash_total_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_flash_used_mem":{
"field_name":this.field.sys_flash_used_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_flash_free_mem":{
"field_name":this.field.sys_flash_free_mem,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_name":{
"field_name":this.field.sys_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_model_name":{
"field_name":this.field.sys_model_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_serial":{
"field_name":this.field.sys_serial,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_mac_start":{
"field_name":this.field.sys_mac_start,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_mac_end":{
"field_name":this.field.sys_mac_end,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_boot_time":{
"field_name":this.field.sys_boot_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_ver":{
"field_name":this.field.sys_sw_ver,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_rom_ver":{
"field_name":this.field.sys_rom_ver,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_default_part":{
"field_name":this.field.sys_default_part,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_ver_part0":{
"field_name":this.field.sys_sw_ver_part0,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_buildno_part0":{
"field_name":this.field.sys_sw_buildno_part0,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_label_part0":{
"field_name":this.field.sys_sw_label_part0,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_build_date_part0":{
"field_name":this.field.sys_sw_build_date_part0,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_ver_part1":{
"field_name":this.field.sys_sw_ver_part1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_buildno_part1":{
"field_name":this.field.sys_sw_buildno_part1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_label_part1":{
"field_name":this.field.sys_sw_label_part1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_sw_build_date_part1":{
"field_name":this.field.sys_sw_build_date_part1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_reboot_time":{
"field_name":this.field.sys_reboot_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_reboot_reason":{
"field_name":this.field.sys_reboot_reason,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"hwmon_temp_sensor_descs":{
"device_type":this.deviceType.hwmon_temp_sensor_descs,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"temp_sensor_index":{
"field_name":this.field.temp_sensor_index,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"temp_sensor_name":{
"field_name":this.field.temp_sensor_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.temp_sensor_index],
"key_field":this.field.temp_sensor_index
},
"hwmon_fan_sensor_descs":{
"device_type":this.deviceType.hwmon_fan_sensor_descs,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"fan_sensor_index":{
"field_name":this.field.fan_sensor_index,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_sensor_name":{
"field_name":this.field.fan_sensor_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fan_sensor_index],
"key_field":this.field.fan_sensor_index
},
"hwmon_sensor_descs":{
"device_type":this.deviceType.hwmon_sensor_descs,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"main_temp_sensor_index":{
"field_name":this.field.main_temp_sensor_index,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_temp_sensors":{
"field_name":this.field.max_temp_sensors,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"temp_low_thrs":{
"field_name":this.field.temp_low_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"temp_medium_thrs":{
"field_name":this.field.temp_medium_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"temp_high_thrs":{
"field_name":this.field.temp_high_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_fan_sensors":{
"field_name":this.field.max_fan_sensors,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_low_thrs":{
"field_name":this.field.fan_low_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_medium_thrs":{
"field_name":this.field.fan_medium_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_high_thrs":{
"field_name":this.field.fan_high_thrs,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"hwmon_sensor_stats":{
"device_type":this.deviceType.hwmon_sensor_stats,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"temp_sensors_val":{
"field_name":this.field.temp_sensors_val,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_sensors_val":{
"field_name":this.field.fan_sensors_val,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"hwmon_stats":{
"device_type":this.deviceType.hwmon_stats,
"owner":this.module.hwmon,
"source":this.dataSource.memory,
"device_fields":{
"system_total_memory":{
"field_name":this.field.system_total_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"system_available_memory":{
"field_name":this.field.system_available_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"system_cached_memory":{
"field_name":this.field.system_cached_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cpuload_system":{
"field_name":this.field.cpuload_system,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cpuload_user":{
"field_name":this.field.cpuload_user,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cpuload_idle":{
"field_name":this.field.cpuload_idle,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"internal_flash_total_memory":{
"field_name":this.field.internal_flash_total_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"internal_flash_used_memory":{
"field_name":this.field.internal_flash_used_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"internal_flash_free_memory":{
"field_name":this.field.internal_flash_free_memory,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cpu_temperature":{
"field_name":this.field.cpu_temperature,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"card_temperature":{
"field_name":this.field.card_temperature,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q3_remote2_temp":{
"field_name":this.field.q3_remote2_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q4_remote1_temp":{
"field_name":this.field.q4_remote1_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u21_local_temp":{
"field_name":this.field.u21_local_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"port_1_temp":{
"field_name":this.field.port_1_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"port_0_temp":{
"field_name":this.field.port_0_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j3_ddrD_temp":{
"field_name":this.field.j3_ddrD_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j1_ddrC_temp":{
"field_name":this.field.j1_ddrC_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j4_ddrB_temp":{
"field_name":this.field.j4_ddrB_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j2_ddrA_temp":{
"field_name":this.field.j2_ddrA_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q36_remote2_temp":{
"field_name":this.field.q36_remote2_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u29_remote1_temp":{
"field_name":this.field.u29_remote1_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u44_local_temp":{
"field_name":this.field.u44_local_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q1_remote1_temp":{
"field_name":this.field.q1_remote1_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q2_remote2_temp":{
"field_name":this.field.q2_remote2_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u24_local_temp":{
"field_name":this.field.u24_local_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"amp_processor_card_temp":{
"field_name":this.field.amp_processor_card_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"amp_mobility_processor_temp":{
"field_name":this.field.amp_mobility_processor_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"amp_processor_card_temp_valid_bit":{
"field_name":this.field.amp_processor_card_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"amp_mobility_processor_temp_valid_bit":{
"field_name":this.field.amp_mobility_processor_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q3_remote2_temp_valid_bit":{
"field_name":this.field.q3_remote2_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q4_remote1_temp_valid_bit":{
"field_name":this.field.q4_remote1_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u21_local_temp_valid_bit":{
"field_name":this.field.u21_local_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"port_1_temp_valid_bit":{
"field_name":this.field.port_1_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"port_0_temp_valid_bit":{
"field_name":this.field.port_0_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j3_ddrD_temp_valid_bit":{
"field_name":this.field.j3_ddrD_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j1_ddrC_temp_valid_bit":{
"field_name":this.field.j1_ddrC_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j4_ddrB_temp_valid_bit":{
"field_name":this.field.j4_ddrB_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"j2_ddrA_temp_valid_bit":{
"field_name":this.field.j2_ddrA_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q36_remote2_temp_valid_bit":{
"field_name":this.field.q36_remote2_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u29_remote1_temp_valid_bit":{
"field_name":this.field.u29_remote1_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u44_local_temp_valid_bit":{
"field_name":this.field.u44_local_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q1_remote1_temp_valid_bit":{
"field_name":this.field.q1_remote1_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"q2_remote2_temp_valid_bit":{
"field_name":this.field.q2_remote2_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"u24_local_temp_valid_bit":{
"field_name":this.field.u24_local_temp_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cpu_temperature_valid_bit":{
"field_name":this.field.cpu_temperature_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"card_temperature_valid_bit":{
"field_name":this.field.card_temperature_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_A":{
"field_name":this.field.fan_speed_A,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_B":{
"field_name":this.field.fan_speed_B,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_C":{
"field_name":this.field.fan_speed_C,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_D":{
"field_name":this.field.fan_speed_D,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_E":{
"field_name":this.field.fan_speed_E,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_M3mk1":{
"field_name":this.field.fan_speed_M3mk1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_M3mk1_valid_bit":{
"field_name":this.field.fan_speed_M3mk1_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_M3mk1":{
"field_name":this.field.fan_speed_low_mark_M3mk1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_M3mk1":{
"field_name":this.field.fan_speed_medium_mark_M3mk1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_M3mk1":{
"field_name":this.field.fan_speed_high_mark_M3mk1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_M3mk1":{
"field_name":this.field.fan_max_speed_M3mk1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_A":{
"field_name":this.field.fan_speed_low_mark_A,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_B":{
"field_name":this.field.fan_speed_low_mark_B,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_C":{
"field_name":this.field.fan_speed_low_mark_C,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_D":{
"field_name":this.field.fan_speed_low_mark_D,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_low_mark_E":{
"field_name":this.field.fan_speed_low_mark_E,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_A":{
"field_name":this.field.fan_speed_medium_mark_A,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_B":{
"field_name":this.field.fan_speed_medium_mark_B,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_C":{
"field_name":this.field.fan_speed_medium_mark_C,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_D":{
"field_name":this.field.fan_speed_medium_mark_D,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_medium_mark_E":{
"field_name":this.field.fan_speed_medium_mark_E,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_A":{
"field_name":this.field.fan_speed_high_mark_A,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_B":{
"field_name":this.field.fan_speed_high_mark_B,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_C":{
"field_name":this.field.fan_speed_high_mark_C,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_D":{
"field_name":this.field.fan_speed_high_mark_D,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_high_mark_E":{
"field_name":this.field.fan_speed_high_mark_E,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_A":{
"field_name":this.field.fan_max_speed_A,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_B":{
"field_name":this.field.fan_max_speed_B,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_C":{
"field_name":this.field.fan_max_speed_C,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_D":{
"field_name":this.field.fan_max_speed_D,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_max_speed_E":{
"field_name":this.field.fan_max_speed_E,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_A_valid_bit":{
"field_name":this.field.fan_speed_A_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_B_valid_bit":{
"field_name":this.field.fan_speed_B_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_C_valid_bit":{
"field_name":this.field.fan_speed_C_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_D_valid_bit":{
"field_name":this.field.fan_speed_D_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fan_speed_E_valid_bit":{
"field_name":this.field.fan_speed_E_valid_bit,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"controller_name":{
"field_name":this.field.controller_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"controller_model_no":{
"field_name":this.field.controller_model_no,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"country":{
"field_name":this.field.country,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"serial_number":{
"field_name":this.field.serial_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mac_address_start":{
"field_name":this.field.mac_address_start,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mac_address_end":{
"field_name":this.field.mac_address_end,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"boottime_timestamp":{
"field_name":this.field.boottime_timestamp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"software_version":{
"field_name":this.field.software_version,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rom_version":{
"field_name":this.field.rom_version,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"default_boot_partition":{
"field_name":this.field.default_boot_partition,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_0_software_version":{
"field_name":this.field.partition_0_software_version,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_0_build_number":{
"field_name":this.field.partition_0_build_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_0_label":{
"field_name":this.field.partition_0_label,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_0_builton":{
"field_name":this.field.partition_0_builton,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_1_software_version":{
"field_name":this.field.partition_1_software_version,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_1_build_number":{
"field_name":this.field.partition_1_build_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_1_label":{
"field_name":this.field.partition_1_label,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"partition_1_builton":{
"field_name":this.field.partition_1_builton,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"user":{
"device_type":this.deviceType.user,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"user_uuid":{
"field_name":this.field.user_uuid,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_auth_type":{
"field_name":this.field.client_auth_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_auth_subtype":{
"field_name":this.field.client_auth_subtype,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_encrypt_type":{
"field_name":this.field.client_encrypt_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_conn_type":{
"field_name":this.field.client_conn_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_conn_port":{
"field_name":this.field.client_conn_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_fwd_mode":{
"field_name":this.field.client_fwd_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.client_user_name],
"key_field":this.field.user_uuid,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_user_name,this.field.client_dev_type,this.field.client_role_name,this.field.client_ip_address,this.field.client_conn_type,this.field.client_conn_port]
}
}
},
"sta":{
"device_type":this.deviceType.sta,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name_ref":{
"field_name":this.field.client_user_name_ref,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped,
"field_name":this.field.client_user_name
}
}
},
"client_phy_type":{
"field_name":this.field.client_phy_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ht_phy_type":{
"field_name":this.field.client_ht_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"openflow_state":{
"field_name":this.field.openflow_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"user_uuid":{
"field_name":this.field.user_uuid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"client_user_name_addr":{
"field_name":this.field.client_user_name_addr,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_health":{
"field_name":this.field.client_health,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_moves":{
"field_name":this.field.total_moves,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"successful_moves":{
"field_name":this.field.successful_moves,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"steer_capability":{
"field_name":this.field.steer_capability,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vlan_id":{
"field_name":this.field.vlan_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_status":{
"field_name":this.field.airgroup_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ucc_status":{
"field_name":this.field.ucc_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ssid":{
"field_name":this.field.ssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.mapped
}
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.mapped
}
}
},
"channel":{
"field_name":this.field.channel,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"channel_str":{
"field_name":this.field.channel_str,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"channel_busy":{
"field_name":this.field.channel_busy,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"tx_time":{
"field_name":this.field.tx_time,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"rx_time":{
"field_name":this.field.rx_time,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"channel_free":{
"field_name":this.field.channel_free,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"channel_interference":{
"field_name":this.field.channel_interference,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"rx_data_others":{
"field_name":this.field.rx_data_others,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"rx_promisc_data":{
"field_name":this.field.rx_promisc_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"current_channel_utilization":{
"field_name":this.field.current_channel_utilization,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"rx_phy_events":{
"field_name":this.field.rx_phy_events,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"radio_band":{
"field_name":this.field.radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"bssid":{
"field_name":this.field.bssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.mapped
}
}
},
"speed":{
"field_name":this.field.speed,
"qualitative_field":this.field.speed_qualitative,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_negotiated_rate":{
"field_name":this.field.max_negotiated_rate,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"speed_qualitative":{
"field_name":this.field.speed_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"noise_floor":{
"field_name":this.field.noise_floor,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"display_related_device_in_ui":true,
"agg":this.aggregate.mapped
}
}
},
"radio_phy_type":{
"field_name":this.field.radio_phy_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"radio_ht_phy_type":{
"field_name":this.field.radio_ht_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"snr":{
"field_name":this.field.snr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"snr_qualitative":{
"field_name":this.field.snr_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_frames":{
"field_name":this.field.total_data_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"qualitative_field":this.field.avg_data_rate_qualitative,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"avg_data_rate_qualitative":{
"field_name":this.field.avg_data_rate_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_frames_received_for_transmit":{
"field_name":this.field.tx_frames_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_frames_transmitted":{
"field_name":this.field.tx_frames_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_frames_dropped":{
"field_name":this.field.tx_frames_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_bytes_received":{
"field_name":this.field.tx_bytes_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_bytes_transmitted":{
"field_name":this.field.tx_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_bytes_dropped":{
"field_name":this.field.tx_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_received":{
"field_name":this.field.tx_time_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_transmitted":{
"field_name":this.field.tx_time_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_dropped":{
"field_name":this.field.tx_time_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"qualitative_field":this.field.tx_data_dropped_qualitative,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_dropped_qualitative":{
"field_name":this.field.tx_data_dropped_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_retried":{
"field_name":this.field.tx_data_retried,
"qualitative_field":this.field.tx_data_retried_qualitative,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_retried_qualitative":{
"field_name":this.field.tx_data_retried_qualitative,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_transmitted_retried":{
"field_name":this.field.tx_data_transmitted_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_received_for_transmit":{
"field_name":this.field.tx_data_bytes_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_dropped":{
"field_name":this.field.tx_data_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_data_transmitted":{
"field_name":this.field.tx_time_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_data_dropped":{
"field_name":this.field.tx_time_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_mgmt":{
"field_name":this.field.tx_mgmt,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_frames":{
"field_name":this.field.rx_frames,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_bytes":{
"field_name":this.field.rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data":{
"field_name":this.field.rx_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[]
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_rate_dist":{
"field_name":this.field.tx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_bytes_rate_dist":{
"field_name":this.field.rx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"connection_type_classification":{
"field_name":this.field.connection_type_classification,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"client_auth_type":{
"field_name":this.field.client_auth_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_auth_subtype":{
"field_name":this.field.client_auth_subtype,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_encrypt_type":{
"field_name":this.field.client_encrypt_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_fwd_mode":{
"field_name":this.field.client_fwd_mode,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.user,
"agg":this.aggregate.mapped
}
}
},
"client_phyc_ht_type":{
"field_name":this.field.client_phyc_ht_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_phyc_nss":{
"field_name":this.field.client_phyc_nss,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_phyc_d11_supt":{
"field_name":this.field.client_phyc_d11_supt,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.client_user_name],
"key_field":this.field.sta_mac_address,
"field_category_list":{
"list_tab_cols":{
"name":this.fieldCategory.list_tab_cols,
"is_default":false,
"is_list_tab_fields":true,
"fields":[this.field.client_health,this.field.client_dev_type,this.field.client_role_name]
},
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_health,this.field.client_ip_address,this.field.radio_band,this.field.radio_ht_phy_type,this.field.client_ht_phy_type,this.field.client_dev_type,this.field.client_role_name,this.field.client_fwd_mode,this.field.snr,this.field.speed,this.field.max_negotiated_rate,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.rx_data,this.field.rx_data_retried,this.field.ssid,this.field.ap_name,this.field.channel_str,this.field.total_moves,this.field.successful_moves,this.field.steer_capability,this.field.ucc_status,this.field.airgroup_status]
},
"air_quality":{
"name":this.fieldCategory.air_quality,
"is_default":false,
"fields":[this.field.client_ip_address,this.field.snr,this.field.speed,this.field.max_negotiated_rate,this.field.ap_name,this.field.channel_str,this.field.noise_floor,this.field.current_channel_utilization,this.field.channel_busy,this.field.channel_free,this.field.channel_interference]
},
"to_from_client_stats":{
"name":this.fieldCategory.to_from_client_stats,
"is_default":false,
"fields":[this.field.client_ip_address,this.field.speed,this.field.max_negotiated_rate,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_bytes,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.tx_data_frame_rate_dist,this.field.tx_avg_data_rate,this.field.rx_data,this.field.rx_data_retried,this.field.rx_data_frame_rate_dist,this.field.rx_avg_data_rate,this.field.ssid,this.field.ap_name]
}
}
},
"vap":{
"device_type":this.deviceType.vap,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.mapped
}
}
},
"radio_bssid":{
"field_name":this.field.radio_bssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"radio_band":{
"field_name":this.field.radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.mapped
}
}
},
"bssid":{
"field_name":this.field.bssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ssid":{
"field_name":this.field.ssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_frames_received_for_transmit":{
"field_name":this.field.tx_frames_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_frames_transmitted":{
"field_name":this.field.tx_frames_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_frames_dropped":{
"field_name":this.field.tx_frames_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_bytes_received":{
"field_name":this.field.tx_bytes_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_bytes_transmitted":{
"field_name":this.field.tx_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_bytes_dropped":{
"field_name":this.field.tx_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_time_received":{
"field_name":this.field.tx_time_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_transmitted":{
"field_name":this.field.tx_time_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_time_dropped":{
"field_name":this.field.tx_time_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"total_data_frames":{
"field_name":this.field.total_data_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_retried":{
"field_name":this.field.tx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_transmitted_retried":{
"field_name":this.field.tx_data_transmitted_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_bytes_received_for_transmit":{
"field_name":this.field.tx_data_bytes_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_data_bytes_dropped":{
"field_name":this.field.tx_data_bytes_dropped,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_time_data_transmitted":{
"field_name":this.field.tx_time_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_time_data_dropped":{
"field_name":this.field.tx_time_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_mgmt":{
"field_name":this.field.tx_mgmt,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"tx_bcast_data":{
"field_name":this.field.tx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_mcast_data":{
"field_name":this.field.tx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_ucast_data":{
"field_name":this.field.tx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_frames":{
"field_name":this.field.rx_frames,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_bytes":{
"field_name":this.field.rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_data":{
"field_name":this.field.rx_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
},
"drilldown_dist_by_device_list":[this.deviceType.sta]
},
"rx_bcast_data":{
"field_name":this.field.rx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_mcast_data":{
"field_name":this.field.rx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_ucast_data":{
"field_name":this.field.rx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_bcast_data":{
"field_name":this.field.total_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_mcast_data":{
"field_name":this.field.total_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_ucast_data":{
"field_name":this.field.total_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_type_dist":{
"field_name":this.field.total_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_bytes_rate_dist":{
"field_name":this.field.tx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_bytes_rate_dist":{
"field_name":this.field.rx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_count":{
"field_name":this.field.sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count
}
}
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
}
},
"name_fields":[this.field.ssid,this.field.ap_name,this.field.radio_band],
"key_field":this.field.bssid,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.sta_count,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.rx_data,this.field.rx_data_retried]
},
"to_from_client_stats":{
"name":this.fieldCategory.to_from_client_stats,
"is_default":false,
"fields":[this.field.sta_count,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_bytes,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.tx_data_frame_rate_dist,this.field.tx_avg_data_rate,this.field.rx_data,this.field.rx_data_retried,this.field.rx_data_frame_rate_dist,this.field.rx_avg_data_rate]
}
}
},
"ssid":{
"device_type":this.deviceType.ssid,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"ssid":{
"field_name":this.field.ssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_count":{
"field_name":this.field.sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count
}
}
},
"vap_count":{
"field_name":this.field.vap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.count
}
}
},
"ap_count":{
"field_name":this.field.ap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count
}
}
},
"radio_count":{
"field_name":this.field.radio_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count
}
}
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_retried":{
"field_name":this.field.tx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_transmitted_retried":{
"field_name":this.field.tx_data_transmitted_retried,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
}
},
"rx_data":{
"field_name":this.field.rx_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.sum
}
}
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_frames":{
"field_name":this.field.total_data_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
},
"drilldown_dist_by_device_list":[this.deviceType.vap]
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
}
},
"name_fields":[this.field.ssid],
"key_field":this.field.ssid,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.sta_count,this.field.ap_count,this.field.radio_count,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.rx_data,this.field.rx_data_retried]
},
"to_from_client_stats":{
"name":this.fieldCategory.to_from_client_stats,
"is_default":false,
"fields":[this.field.sta_count,this.field.avg_data_rate,this.field.total_data_throughput,this.field.total_data_bytes,this.field.total_data_frames,this.field.tx_data_transmitted,this.field.tx_data_retried,this.field.tx_data_dropped,this.field.tx_data_frame_rate_dist,this.field.tx_avg_data_rate,this.field.rx_data,this.field.rx_data_retried,this.field.rx_data_frame_rate_dist,this.field.rx_avg_data_rate]
}
}
},
"airgroup_user":{
"device_type":this.deviceType.airgroup_user,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_host_name":{
"field_name":this.field.client_host_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vlan_id":{
"field_name":this.field.vlan_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_device_type":{
"field_name":this.field.airgroup_device_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_user_group":{
"field_name":this.field.airgroup_user_group,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_conn_type":{
"field_name":this.field.airgroup_server_conn_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.sta_mac_address],
"key_field":this.field.sta_mac_address,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_user_name,this.field.client_ip_address,this.field.client_role_name,this.field.ap_name,this.field.vlan_id,this.field.airgroup_user_group,this.field.airgroup_device_type,this.field.airgroup_server_conn_type]
}
}
},
"airgroup_server":{
"device_type":this.deviceType.airgroup_server,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_ip_address":{
"field_name":this.field.airgroup_server_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_host_name":{
"field_name":this.field.airgroup_server_host_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vlan_id":{
"field_name":this.field.vlan_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_role_name":{
"field_name":this.field.airgroup_server_role_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_service_name":{
"field_name":this.field.airgroup_service_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_conn_type":{
"field_name":this.field.airgroup_server_conn_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_device_type":{
"field_name":this.field.airgroup_device_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_user_group":{
"field_name":this.field.airgroup_user_group,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_key":{
"field_name":this.field.airgroup_server_key,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.sta_mac_address,this.field.airgroup_server_host_name],
"key_field":this.field.airgroup_server_key,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.airgroup_service_name,this.field.airgroup_server_ip_address,this.field.airgroup_server_role_name,this.field.airgroup_server_conn_type,this.field.ap_name,this.field.vlan_id,this.field.airgroup_user_group,this.field.airgroup_device_type]
}
}
},
"airgroup_cppm":{
"device_type":this.deviceType.airgroup_cppm,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_cppm_device_type":{
"field_name":this.field.airgroup_cppm_device_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_shared_user_list":{
"field_name":this.field.airgroup_shared_user_list,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_shared_group_list":{
"field_name":this.field.airgroup_shared_group_list,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_shared_role_list":{
"field_name":this.field.airgroup_shared_role_list,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_shared_location":{
"field_name":this.field.airgroup_shared_location,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.client_ip_address],
"key_field":this.field.sta_mac_address,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_ip_address,this.field.sta_mac_address,this.field.airgroup_cppm_device_type,this.field.airgroup_shared_user_list,this.field.airgroup_shared_group_list,this.field.airgroup_shared_role_list,this.field.airgroup_shared_location]
}
}
},
"fw_web_cc_info":{
"device_type":this.deviceType.fw_web_cc_info,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"ignore_in_xc":true,
"source":this.dataSource.memory,
"device_fields":{
"fw_web_cc_md5_0":{
"field_name":this.field.fw_web_cc_md5_0,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_md5_1":{
"field_name":this.field.fw_web_cc_md5_1,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_cat_id":{
"field_name":this.field.fw_web_cc_cat_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_rep":{
"field_name":this.field.fw_web_cc_rep,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_url_prefix":{
"field_name":this.field.fw_web_cc_url_prefix,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_web_cc_cat_id],
"key_field":this.field.fw_web_cc_cat_id,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.fw_web_cc_cat_id,this.field.web_cc_cat]
}
}
},
"fw_web_cc_category_names":{
"device_type":this.deviceType.fw_web_cc_category_names,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"ignore_in_xc":true,
"source":this.dataSource.memory,
"device_fields":{
"fw_web_cc_cat_id":{
"field_name":this.field.fw_web_cc_cat_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"web_cc_cat":{
"field_name":this.field.web_cc_cat,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_web_cc_cat_id],
"key_field":this.field.fw_web_cc_cat_id,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.fw_web_cc_cat_id,this.field.web_cc_cat]
}
}
},
"fw_user":{
"device_type":this.deviceType.fw_user,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"ignore_in_xc":true,
"source":this.dataSource.memory,
"device_fields":{
"client_ip_address":{
"field_name":this.field.client_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.client_ip_address],
"key_field":this.field.client_ip_address,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_ip_address,this.field.client_user_name,this.field.client_dev_type,this.field.client_role_name,this.field.sta_mac_address]
}
}
},
"fw_application":{
"device_type":this.deviceType.fw_application,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"app_id":{
"field_name":this.field.app_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_name":{
"field_name":this.field.app_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.app_name],
"key_field":this.field.app_id
},
"fw_application_category":{
"device_type":this.deviceType.fw_application_category,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"app_category_id":{
"field_name":this.field.app_category_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_category_name":{
"field_name":this.field.app_category_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.app_category_name],
"key_field":this.field.app_category_id
},
"fw_destination":{
"device_type":this.deviceType.fw_destination,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"fw_dest_id":{
"field_name":this.field.fw_dest_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_dest_name":{
"field_name":this.field.fw_dest_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_dest_name],
"key_field":this.field.fw_dest_id
},
"fw_destination_alias":{
"device_type":this.deviceType.fw_destination_alias,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"fw_dest_alias_id":{
"field_name":this.field.fw_dest_alias_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_dest_alias_name":{
"field_name":this.field.fw_dest_alias_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_dest_alias_name],
"key_field":this.field.fw_dest_alias_id
},
"fw_ingress":{
"device_type":this.deviceType.fw_ingress,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"fw_ingress_id":{
"field_name":this.field.fw_ingress_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ingress_name":{
"field_name":this.field.fw_ingress_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_ingress_name],
"key_field":this.field.fw_ingress_id
},
"fw_visibility_rec":{
"device_type":this.deviceType.fw_visibility_rec,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"instance_data_structure":this.instanceDataStructure.fixed_size_array,
"device_fields":{
"fw_session_id":{
"field_name":this.field.fw_session_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_cat_id":{
"field_name":this.field.fw_web_cc_cat_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"web_cc_cat":{
"field_name":this.field.web_cc_cat,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_web_cc_category_names,
"agg":this.aggregate.mapped
}
}
},
"fw_web_cc_rep":{
"field_name":this.field.fw_web_cc_rep,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_url_prefix":{
"field_name":this.field.fw_web_cc_url_prefix,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_session_direction":{
"field_name":this.field.fw_session_direction,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_src_ip":{
"field_name":this.field.fw_src_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_client_ip":{
"field_name":this.field.fw_client_ip,
"display_field":this.field.fw_client_display_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_user,
"agg":this.aggregate.mapped
}
}
},
"fw_client_display_name":{
"field_name":this.field.fw_client_display_name,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_user,
"agg":this.aggregate.mapped
}
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_user,
"agg":this.aggregate.mapped
}
}
},
"sta_mac_address":{
"field_name":this.field.sta_mac_address,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_user,
"agg":this.aggregate.mapped
}
}
},
"fw_ingress_id":{
"field_name":this.field.fw_ingress_id,
"is_hidden_from_user":true,
"display_field":this.field.fw_ingress_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ingress_name":{
"field_name":this.field.fw_ingress_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_ingress,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_protocol":{
"field_name":this.field.fw_ip_protocol,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_id":{
"field_name":this.field.app_id,
"display_field":this.field.app_display_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_name":{
"field_name":this.field.app_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_application,
"agg":this.aggregate.mapped
}
}
},
"app_category_id":{
"field_name":this.field.app_category_id,
"display_field":this.field.app_category_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_category_name":{
"field_name":this.field.app_category_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_application_category,
"agg":this.aggregate.mapped
}
}
},
"app_display_name":{
"field_name":this.field.app_display_name,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"fw_dest_id":{
"field_name":this.field.fw_dest_id,
"display_field":this.field.fw_dest_display_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_dest_name":{
"field_name":this.field.fw_dest_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_destination,
"agg":this.aggregate.mapped
}
}
},
"fw_dest_display_name":{
"field_name":this.field.fw_dest_display_name,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"fw_dest_alias_id":{
"field_name":this.field.fw_dest_alias_id,
"display_field":this.field.fw_dest_alias_display_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_dest_alias_name":{
"field_name":this.field.fw_dest_alias_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_destination_alias,
"agg":this.aggregate.mapped
}
}
},
"fw_dest_alias_display_name":{
"field_name":this.field.fw_dest_alias_display_name,
"value_derivation":{
"type_of_value":this.valueType.conditionally_computed_from_other_fields,
}
},
"fw_uplink_vlan":{
"field_name":this.field.fw_uplink_vlan,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_tx_pkts":{
"field_name":this.field.fw_tx_pkts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_tx_bytes":{
"field_name":this.field.fw_tx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_rx_pkts":{
"field_name":this.field.fw_rx_pkts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_rx_bytes":{
"field_name":this.field.fw_rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_session_count":{
"field_name":this.field.fw_session_count,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_total_pkts":{
"field_name":this.field.fw_total_pkts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_total_bytes":{
"field_name":this.field.fw_total_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_denied_session":{
"field_name":this.field.fw_denied_session,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_country_code_threat_mask":{
"field_name":this.field.fw_country_code_threat_mask,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_rep_thrt_msk":{
"field_name":this.field.fw_ip_rep_thrt_msk,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_geo_ctry_code":{
"field_name":this.field.fw_ip_geo_ctry_code,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_rep_thrt_desc":{
"field_name":this.field.fw_ip_rep_thrt_desc,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_ip_reputation_table,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_code_alpha_2":{
"field_name":this.field.fw_ip_geo_ctry_code_alpha_2,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_desc":{
"field_name":this.field.fw_ip_geo_ctry_desc,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
},
"fw_country_code_app_category":{
"field_name":this.field.fw_country_code_app_category,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_session_id],
"key_field":this.field.fw_session_id,
"group_by":{
"group_by_fields":[this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.app_category_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.client_role_name],
"group_by_field_info_list":{
"fw_client_ip":{
"group_by_field":this.field.fw_client_ip,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.client_role_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.mapped,this.aggregate.mapped,this.aggregate.mapped,this.aggregate.sum,this.aggregate.sum]
},
"fw_dest_alias_id":{
"group_by_field":this.field.fw_dest_alias_id,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.client_role_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum]
},
"app_id":{
"group_by_field":this.field.app_id,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.client_role_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum]
},
"app_category_id":{
"group_by_field":this.field.app_category_id,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.app_id,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.client_role_name],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct]
},
"fw_ingress_id":{
"group_by_field":this.field.fw_ingress_id,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.client_dev_type,this.field.client_role_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum]
},
"client_dev_type":{
"group_by_field":this.field.client_dev_type,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_role_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum]
},
"client_role_name":{
"group_by_field":this.field.client_role_name,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum]
},
"web_cc_cat":{
"group_by_field":this.field.web_cc_cat,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_web_cc_url_prefix],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct]
},
"fw_web_cc_rep":{
"group_by_field":this.field.fw_web_cc_rep,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.web_cc_cat,this.field.fw_web_cc_url_prefix],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct]
},
"fw_web_cc_url_prefix":{
"group_by_field":this.field.fw_web_cc_url_prefix,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.web_cc_cat,this.field.fw_web_cc_rep],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.mapped,this.aggregate.mapped]
},
"fw_ip_rep_thrt_desc":{
"group_by_field":this.field.fw_ip_rep_thrt_desc,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_ip_geo_ctry_desc],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct]
},
"fw_ip_geo_ctry_desc":{
"group_by_field":this.field.fw_ip_geo_ctry_desc,
"fields":[this.field.fw_total_bytes,this.field.fw_total_pkts,this.field.fw_client_ip,this.field.fw_dest_alias_id,this.field.app_id,this.field.fw_ingress_id,this.field.client_dev_type,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_ip_rep_thrt_desc],
"group_by_aggregates":[this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.count_distinct]
}
}
},
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.fw_session_direction,this.field.fw_src_ip,this.field.fw_dest_display_name,this.field.fw_ip_protocol,this.field.app_display_name,this.field.app_category_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_client_display_name,this.field.client_dev_type,this.field.client_role_name,this.field.fw_ingress_name,this.field.fw_dest_alias_name]
},
"threats":{
"name":this.fieldCategory.threats,
"is_default":false,
"fields":[this.field.fw_session_direction,this.field.fw_ip_geo_ctry_desc,this.field.fw_ip_rep_thrt_desc,this.field.fw_src_ip,this.field.fw_dest_display_name,this.field.fw_ip_protocol,this.field.app_display_name,this.field.app_category_name,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_client_display_name,this.field.client_dev_type,this.field.client_role_name,this.field.fw_ingress_name,this.field.fw_dest_alias_name]
}
}
},
"fw_web_cc_agg_denied_session_log":{
"device_type":this.deviceType.fw_web_cc_agg_denied_session_log,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"fw_session_id":{
"field_name":this.field.fw_session_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_session_type":{
"field_name":this.field.fw_session_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_user_name":{
"field_name":this.field.client_user_name,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_role_name":{
"field_name":this.field.client_role_name,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ssid":{
"field_name":this.field.ssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"bssid":{
"field_name":this.field.bssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"client_dev_type":{
"field_name":this.field.client_dev_type,
"ignore_in_xc":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"blk_event_name":{
"field_name":this.field.blk_event_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"web_cc_cat":{
"field_name":this.field.web_cc_cat,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_blk_web_cc_rep":{
"field_name":this.field.fw_blk_web_cc_rep,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_web_cc_url_prefix":{
"field_name":this.field.fw_web_cc_url_prefix,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_id":{
"field_name":this.field.app_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_name":{
"field_name":this.field.app_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_category_id":{
"field_name":this.field.app_category_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_category_name":{
"field_name":this.field.app_category_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_session_id],
"key_field":this.field.fw_session_id,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.client_user_name,this.field.blk_event_name,this.field.fw_web_cc_url_prefix,this.field.client_role_name,this.field.ssid,this.field.ap_name,this.field.bssid,this.field.client_dev_type,this.field.web_cc_cat,this.field.fw_blk_web_cc_rep,this.field.app_name,this.field.app_category_name]
}
}
},
"fw_ip_reputation_geo_location":{
"device_type":this.deviceType.fw_ip_reputation_geo_location,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"fw_country_code_threat_mask":{
"field_name":this.field.fw_country_code_threat_mask,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_geo_ctry_code":{
"field_name":this.field.fw_ip_geo_ctry_code,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_rep_thrt_msk":{
"field_name":this.field.fw_ip_rep_thrt_msk,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_tx_bytes":{
"field_name":this.field.fw_tx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_rx_bytes":{
"field_name":this.field.fw_rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_session_count":{
"field_name":this.field.fw_session_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.count
}
}
},
"fw_ip_rep_thrt_desc":{
"field_name":this.field.fw_ip_rep_thrt_desc,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_ip_reputation_table,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_code_alpha_2":{
"field_name":this.field.fw_ip_geo_ctry_code_alpha_2,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_desc":{
"field_name":this.field.fw_ip_geo_ctry_desc,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
}
},
"name_fields":[this.field.fw_country_code_threat_mask],
"key_field":this.field.fw_country_code_threat_mask,
"group_by":{
"group_by_fields":[this.field.fw_ip_geo_ctry_code,this.field.fw_ip_rep_thrt_msk],
"group_by_field_info_list":{
"fw_ip_geo_ctry_code":{
"group_by_field":this.field.fw_ip_geo_ctry_code,
"fields":[this.field.fw_ip_rep_thrt_msk,this.field.fw_ip_rep_thrt_desc,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_session_count],
"group_by_aggregates":[this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.sum]
},
"fw_ip_rep_thrt_msk":{
"group_by_field":this.field.fw_ip_rep_thrt_msk,
"fields":[this.field.fw_ip_geo_ctry_code,this.field.fw_ip_geo_ctry_code_alpha_2,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_session_count],
"group_by_aggregates":[this.aggregate.count_distinct,this.aggregate.count_distinct,this.aggregate.sum,this.aggregate.sum,this.aggregate.sum]
}
}
},
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.fw_country_code_threat_mask,this.field.fw_ip_geo_ctry_code,this.field.fw_ip_geo_ctry_code_alpha_2,this.field.fw_ip_rep_thrt_msk,this.field.fw_ip_rep_thrt_desc,this.field.fw_tx_bytes,this.field.fw_rx_bytes,this.field.fw_session_count]
}
}
},
"fw_traffic_by_country_and_application":{
"device_type":this.deviceType.fw_traffic_by_country_and_application,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"fw_country_code_app_category":{
"field_name":this.field.fw_country_code_app_category,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_geo_ctry_code":{
"field_name":this.field.fw_ip_geo_ctry_code,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"app_category_id":{
"field_name":this.field.app_category_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_tx_bytes":{
"field_name":this.field.fw_tx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_rx_bytes":{
"field_name":this.field.fw_rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_session_count":{
"field_name":this.field.fw_session_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.count
}
}
},
"app_category_name":{
"field_name":this.field.app_category_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_application_category,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_code_alpha_2":{
"field_name":this.field.fw_ip_geo_ctry_code_alpha_2,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
},
"fw_ip_geo_ctry_desc":{
"field_name":this.field.fw_ip_geo_ctry_desc,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_geo_location_table,
"agg":this.aggregate.mapped
}
}
}
},
"name_fields":[this.field.fw_country_code_app_category],
"key_field":this.field.fw_country_code_app_category
},
"fw_ip_reputation_table":{
"device_type":this.deviceType.fw_ip_reputation_table,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"fw_ip_rep_thrt_msk":{
"field_name":this.field.fw_ip_rep_thrt_msk,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_rep_thrt_desc":{
"field_name":this.field.fw_ip_rep_thrt_desc,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_ip_rep_thrt_desc],
"key_field":this.field.fw_ip_rep_thrt_msk
},
"fw_geo_location_table":{
"device_type":this.deviceType.fw_geo_location_table,
"owner":this.module.fw_visibility,
"source":this.dataSource.memory,
"device_fields":{
"fw_ip_geo_ctry_code":{
"field_name":this.field.fw_ip_geo_ctry_code,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_geo_ctry_code_alpha_2":{
"field_name":this.field.fw_ip_geo_ctry_code_alpha_2,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fw_ip_geo_ctry_desc":{
"field_name":this.field.fw_ip_geo_ctry_desc,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.fw_ip_geo_ctry_code_alpha_2],
"key_field":this.field.fw_ip_geo_ctry_code
},
"stack_node":{
"device_type":this.deviceType.stack_node,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.stack_node,
"device_fields":{
"stack_node_mac_address":{
"field_name":this.field.stack_node_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_slot_num":{
"field_name":this.field.stack_node_slot_num,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_state":{
"field_name":this.field.stack_node_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_role":{
"field_name":this.field.stack_node_role,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_serial":{
"field_name":this.field.stack_node_serial,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_firmware_ver":{
"field_name":this.field.stack_node_firmware_ver,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_node_name":{
"field_name":this.field.stack_node_name,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
}
},
"name_fields":[this.field.stack_node_name],
"key_field":this.field.stack_node_mac_address,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.stack_node_name,this.field.stack_node_mac_address,this.field.stack_node_state,this.field.stack_node_serial]
}
}
},
"stack_topo_neighbor":{
"device_type":this.deviceType.stack_topo_neighbor,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.stack_topo,
"device_fields":{
"stack_topo_root_mac":{
"field_name":this.field.stack_topo_root_mac,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_topo_root_ifname":{
"field_name":this.field.stack_topo_root_ifname,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_topo_nbr_mac":{
"field_name":this.field.stack_topo_nbr_mac,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_topo_nbr_ifname":{
"field_name":this.field.stack_topo_nbr_ifname,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"stack_topo_key":{
"field_name":this.field.stack_topo_key,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
}
},
"key_field":this.field.stack_topo_key,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.stack_topo_root_mac,this.field.stack_topo_root_ifname,this.field.stack_topo_nbr_mac,this.field.stack_topo_nbr_ifname]
}
}
},
"linecard":{
"device_type":this.deviceType.linecard,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.lco,
"device_fields":{
"slot_number":{
"field_name":this.field.slot_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_lc_power_budget_watts":{
"field_name":this.field.poe_lc_power_budget_watts,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_lc_power_budget":{
"field_name":this.field.poe_lc_power_budget,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"poe_lc_power_management_mode":{
"field_name":this.field.poe_lc_power_management_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_lc_power_guard_band":{
"field_name":this.field.poe_lc_power_guard_band,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_lc_power_consumed":{
"field_name":this.field.poe_lc_power_consumed,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum,
"field_name":this.field.poe_port_ps_pd_pwr
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"system_power_consumed":{
"field_name":this.field.system_power_consumed,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_power_consumed":{
"field_name":this.field.total_power_consumed,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"sys_power_perct":{
"field_name":this.field.sys_power_perct,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"system_mac":{
"field_name":this.field.system_mac,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"platform_model":{
"field_name":this.field.platform_model,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_avg_temp":{
"field_name":this.field.sys_avg_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_max_temp":{
"field_name":this.field.sys_max_temp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_temp_perct":{
"field_name":this.field.sys_temp_perct,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"sys_psu_0_cat":{
"field_name":this.field.sys_psu_0_cat,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_psu_1_cat":{
"field_name":this.field.sys_psu_1_cat,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_avg_fan_speed":{
"field_name":this.field.sys_avg_fan_speed,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"sys_fan_speed_perct":{
"field_name":this.field.sys_fan_speed_perct,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"sys_fan_status":{
"field_name":this.field.sys_fan_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_usage":{
"field_name":this.field.ifstat_tx_usage,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"ifstat_rx_usage":{
"field_name":this.field.ifstat_rx_usage,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"ifstat_tx_collisions":{
"field_name":this.field.ifstat_tx_collisions,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"ifstat_rx_crc_errors":{
"field_name":this.field.ifstat_rx_crc_errors,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"ifstat_rx_align_errors":{
"field_name":this.field.ifstat_rx_align_errors,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.port,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.port]
},
"ifstat_error_dist":{
"field_name":this.field.ifstat_error_dist,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.slot_number],
"key_field":this.field.slot_number,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.slot_number,this.field.system_mac]
},
"hardware":{
"name":this.fieldCategory.hardware,
"is_default":false,
"fields":[this.field.platform_model,this.field.sys_psu_0_cat,this.field.sys_psu_1_cat,this.field.sys_fan_status,this.field.sys_avg_temp,this.field.sys_max_temp]
},
"poe_details":{
"name":this.fieldCategory.poe_details,
"is_default":false,
"fields":[this.field.poe_lc_power_management_mode,this.field.poe_lc_power_budget,this.field.poe_lc_power_consumed]
},
"tx_rx_stats":{
"name":this.fieldCategory.tx_rx_stats,
"is_default":false,
"fields":[this.field.ifstat_tx_usage,this.field.ifstat_rx_usage,this.field.ifstat_error_dist,this.field.ifstat_tx_collisions,this.field.ifstat_rx_crc_errors,this.field.ifstat_rx_align_errors]
}
}
},
"system":{
"device_type":this.deviceType.system,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.sysinfo,
"device_fields":{
"switch_ip":{
"field_name":this.field.switch_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"switch_ip_mask":{
"field_name":this.field.switch_ip_mask,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"switch_default_gw":{
"field_name":this.field.switch_default_gw,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_usage":{
"field_name":this.field.ifstat_tx_usage,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.linecard,
"agg":this.aggregate.sum
}
}
},
"ifstat_rx_usage":{
"field_name":this.field.ifstat_rx_usage,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.linecard,
"agg":this.aggregate.sum
}
}
},
"ifstat_tx_collisions":{
"field_name":this.field.ifstat_tx_collisions,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.linecard,
"agg":this.aggregate.sum
}
}
},
"ifstat_rx_crc_errors":{
"field_name":this.field.ifstat_rx_crc_errors,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.linecard,
"agg":this.aggregate.sum
}
}
},
"ifstat_rx_align_errors":{
"field_name":this.field.ifstat_rx_align_errors,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.linecard,
"agg":this.aggregate.sum
}
}
},
"ifstat_error_dist":{
"field_name":this.field.ifstat_error_dist,
"owner":this.module.mon_ssm,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.switch_ip,this.field.switch_default_gw,this.field.sys_up_time]
},
"tx_rx_stats":{
"name":this.fieldCategory.tx_rx_stats,
"is_default":false,
"fields":[this.field.ifstat_tx_usage,this.field.ifstat_rx_usage,this.field.ifstat_error_dist,this.field.ifstat_tx_collisions,this.field.ifstat_rx_crc_errors,this.field.ifstat_rx_align_errors]
}
}
},
"vlan":{
"device_type":this.deviceType.vlan,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.vlan,
"device_fields":{
"vlan_id":{
"field_name":this.field.vlan_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vlan_flags":{
"field_name":this.field.vlan_flags,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.vlan_id],
"key_field":this.field.vlan_id
},
"tunnel":{
"device_type":this.deviceType.tunnel,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.lif,
"ssm_object_qualification":"lif_type == #ARUBA_LIF_TYPE_TUNNEL",
"device_fields":{
"lif_name":{
"field_name":this.field.lif_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tunnel_dest_ip":{
"field_name":this.field.tunnel_dest_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.lif_name],
"key_field":this.field.lif_name
},
"port":{
"device_type":this.deviceType.port,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory,
"ssm_object_id":this.ssmPrimaryObject.lif,
"ssm_object_qualification":"lif_type == #ARUBA_LIF_TYPE_ETHERNET",
"device_fields":{
"lif_name":{
"field_name":this.field.lif_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_sub_type":{
"field_name":this.field.lif_sub_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_oper_state":{
"field_name":this.field.lif_oper_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_link_state":{
"field_name":this.field.lif_link_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_admin_state":{
"field_name":this.field.lif_admin_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_status":{
"field_name":this.field.lif_status,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"lif_eth_slot":{
"field_name":this.field.lif_eth_slot,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_eth_module":{
"field_name":this.field.lif_eth_module,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_eth_port":{
"field_name":this.field.lif_eth_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_port_id":{
"field_name":this.field.lif_port_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ssm_lif_eth_speed":{
"field_name":this.field.ssm_lif_eth_speed,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ssm_lif_eth_duplexity":{
"field_name":this.field.ssm_lif_eth_duplexity,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_eth_speed":{
"field_name":this.field.lif_eth_speed,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"lif_eth_duplexity":{
"field_name":this.field.lif_eth_duplexity,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"lif_mtu":{
"field_name":this.field.lif_mtu,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_eth_media":{
"field_name":this.field.lif_eth_media,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lif_eth_capability":{
"field_name":this.field.lif_eth_capability,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"is_mux_port":{
"field_name":this.field.is_mux_port,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"lif_poe_capable":{
"field_name":this.field.lif_poe_capable,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ssm_poe_port_enable":{
"field_name":this.field.ssm_poe_port_enable,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_port_enable":{
"field_name":this.field.poe_port_enable,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ssm_poe_port_ppl":{
"field_name":this.field.ssm_poe_port_ppl,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_port_ppl":{
"field_name":this.field.poe_port_ppl,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ssm_poe_port_priority":{
"field_name":this.field.ssm_poe_port_priority,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_port_priority":{
"field_name":this.field.poe_port_priority,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"poe_port_ps_pd_status_code":{
"field_name":this.field.poe_port_ps_pd_status_code,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_port_ps_pd_status":{
"field_name":this.field.poe_port_ps_pd_status,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"poe_status":{
"field_name":this.field.poe_status,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"poe_port_ps_pd_class":{
"field_name":this.field.poe_port_ps_pd_class,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"poe_port_ps_pd_pwr":{
"field_name":this.field.poe_port_ps_pd_pwr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_bytes":{
"field_name":this.field.ifstat_rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_bytes":{
"field_name":this.field.ifstat_tx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_usage":{
"field_name":this.field.ifstat_tx_usage,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_rx_usage":{
"field_name":this.field.ifstat_rx_usage,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_total_bcast":{
"field_name":this.field.ifstat_total_bcast,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_total_mcast":{
"field_name":this.field.ifstat_total_mcast,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_total_ucast":{
"field_name":this.field.ifstat_total_ucast,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_rx_ucast":{
"field_name":this.field.ifstat_rx_ucast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_bcast":{
"field_name":this.field.ifstat_rx_bcast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_mcast":{
"field_name":this.field.ifstat_rx_mcast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_frames":{
"field_name":this.field.ifstat_rx_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_tx_ucast":{
"field_name":this.field.ifstat_tx_ucast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_bcast":{
"field_name":this.field.ifstat_tx_bcast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_mcast":{
"field_name":this.field.ifstat_tx_mcast,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_tx_frames":{
"field_name":this.field.ifstat_tx_frames,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_rx_align_errors":{
"field_name":this.field.ifstat_rx_align_errors,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_crc_errors":{
"field_name":this.field.ifstat_rx_crc_errors,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_rx_errors":{
"field_name":this.field.ifstat_rx_errors,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_tx_collisions":{
"field_name":this.field.ifstat_tx_collisions,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_total_errors":{
"field_name":this.field.ifstat_total_errors,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"ifstat_error_dist":{
"field_name":this.field.ifstat_error_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ifstat_data_type_dist":{
"field_name":this.field.ifstat_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.lif_name],
"key_field":this.field.lif_name,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.lif_status,this.field.poe_status,this.field.is_mux_port,this.field.lif_eth_speed,this.field.lif_eth_duplexity,this.field.ifstat_tx_usage,this.field.ifstat_tx_frames,this.field.ifstat_rx_usage,this.field.ifstat_rx_frames,this.field.ifstat_total_errors,this.field.ifstat_error_dist]
},
"tx_rx_stats":{
"name":this.fieldCategory.tx_rx_stats,
"is_default":false,
"fields":[this.field.lif_status,this.field.lif_eth_speed,this.field.lif_mtu,this.field.ifstat_data_type_dist,this.field.ifstat_tx_usage,this.field.ifstat_tx_frames,this.field.ifstat_tx_bytes,this.field.ifstat_rx_usage,this.field.ifstat_rx_frames,this.field.ifstat_rx_bytes,this.field.ifstat_total_errors,this.field.ifstat_error_dist]
},
"poe_details":{
"name":this.fieldCategory.poe_details,
"is_default":false,
"fields":[this.field.poe_status,this.field.poe_port_ps_pd_class,this.field.poe_port_priority,this.field.poe_port_ppl,this.field.poe_port_ps_pd_pwr]
}
}
},
"network":{
"device_type":this.deviceType.network,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory,
"device_fields":{
"cpu_temperature":{
"field_name":this.field.cpu_temperature,
"owner":this.module.hwmon,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.hwmon_stats,
"agg":this.aggregate.count
}
}
},
"airgroup_server_count":{
"field_name":this.field.airgroup_server_count,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.airgroup_server,
"agg":this.aggregate.count
}
}
},
"ap_count":{
"field_name":this.field.ap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count
}
}
},
"ap_count_down":{
"field_name":this.field.ap_count_down,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ap_status":{
"field_name":this.field.ap_status,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
}
},
"ap_count_up":{
"field_name":this.field.ap_count_up,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ap_status":{
"field_name":this.field.ap_status,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"ap_count_low_usage":{
"field_name":this.field.ap_count_low_usage,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"comp_operator":this.comparativeOperator.less_than,
"value":"5000000"
},
"ap_status":{
"field_name":this.field.ap_status,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"ucc_quality_good":{
"field_name":this.field.ucc_quality_good,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ucc_quality":{
"field_name":this.field.ucc_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"3"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"ucc_quality_fair":{
"field_name":this.field.ucc_quality_fair,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ucc_quality":{
"field_name":this.field.ucc_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"2"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"ucc_quality_poor":{
"field_name":this.field.ucc_quality_poor,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ucc_quality":{
"field_name":this.field.ucc_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"ucc_quality_no_data":{
"field_name":this.field.ucc_quality_no_data,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ucc_quality":{
"field_name":this.field.ucc_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"mos_quality_good":{
"field_name":this.field.mos_quality_good,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"mos_quality":{
"field_name":this.field.mos_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"3"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"mos_quality_fair":{
"field_name":this.field.mos_quality_fair,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"mos_quality":{
"field_name":this.field.mos_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"2"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"mos_quality_poor":{
"field_name":this.field.mos_quality_poor,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"mos_quality":{
"field_name":this.field.mos_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"mos_quality_no_data":{
"field_name":this.field.mos_quality_no_data,
"owner":this.module.ucm,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ucc_session_record,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"mos_quality":{
"field_name":this.field.mos_quality,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"call_state":{
"field_name":this.field.call_state,
"comp_operator":this.comparativeOperator.equals,
"value":"107"
}
}
}
}
}
},
"ap_provisioned":{
"field_name":this.field.ap_provisioned,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ap_provisioned":{
"field_name":this.field.ap_provisioned,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"ap_un_provisioned":{
"field_name":this.field.ap_un_provisioned,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ap,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"ap_provisioned":{
"field_name":this.field.ap_provisioned,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
}
},
"radio_count":{
"field_name":this.field.radio_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count
}
}
},
"radio_count_2_4_ghz":{
"field_name":this.field.radio_count_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
}
},
"radio_count_5_ghz":{
"field_name":this.field.radio_count_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"vap_count":{
"field_name":this.field.vap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.vap,
"agg":this.aggregate.count
}
}
},
"sta_count":{
"field_name":this.field.sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count
}
}
},
"sta_count_2_4_ghz":{
"field_name":this.field.sta_count_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
}
},
"sta_count_5_ghz":{
"field_name":this.field.sta_count_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"ssid_count":{
"field_name":this.field.ssid_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.ssid,
"agg":this.aggregate.count
}
}
},
"mon_ap_count":{
"field_name":this.field.mon_ap_count,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.count
}
}
},
"mon_sta_count":{
"field_name":this.field.mon_sta_count,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_sta,
"agg":this.aggregate.count
}
}
},
"total_data_throughput":{
"field_name":this.field.total_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_data_throughput_2_4_ghz":{
"field_name":this.field.total_data_throughput_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_data_throughput_5_ghz":{
"field_name":this.field.total_data_throughput_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_throughput":{
"field_name":this.field.tx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_throughput":{
"field_name":this.field.rx_data_throughput,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_throughput_2_4_ghz":{
"field_name":this.field.tx_data_throughput_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_throughput_2_4_ghz":{
"field_name":this.field.rx_data_throughput_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_throughput_5_ghz":{
"field_name":this.field.tx_data_throughput_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_throughput_5_ghz":{
"field_name":this.field.rx_data_throughput_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_throughput,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_bcast_data":{
"field_name":this.field.total_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_mcast_data":{
"field_name":this.field.total_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_ucast_data":{
"field_name":this.field.total_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_bcast_data":{
"field_name":this.field.tx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_mcast_data":{
"field_name":this.field.tx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_ucast_data":{
"field_name":this.field.tx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_bcast_data":{
"field_name":this.field.rx_bcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_mcast_data":{
"field_name":this.field.rx_mcast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_ucast_data":{
"field_name":this.field.rx_ucast_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_bcast_data_2_4_ghz":{
"field_name":this.field.total_bcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_mcast_data_2_4_ghz":{
"field_name":this.field.total_mcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_ucast_data_2_4_ghz":{
"field_name":this.field.total_ucast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_bcast_data_2_4_ghz":{
"field_name":this.field.tx_bcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_mcast_data_2_4_ghz":{
"field_name":this.field.tx_mcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_ucast_data_2_4_ghz":{
"field_name":this.field.tx_ucast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_bcast_data_2_4_ghz":{
"field_name":this.field.rx_bcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_mcast_data_2_4_ghz":{
"field_name":this.field.rx_mcast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_ucast_data_2_4_ghz":{
"field_name":this.field.rx_ucast_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_bcast_data_5_ghz":{
"field_name":this.field.total_bcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_mcast_data_5_ghz":{
"field_name":this.field.total_mcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"total_ucast_data_5_ghz":{
"field_name":this.field.total_ucast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.total_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_bcast_data_5_ghz":{
"field_name":this.field.tx_bcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_mcast_data_5_ghz":{
"field_name":this.field.tx_mcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_ucast_data_5_ghz":{
"field_name":this.field.tx_ucast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_bcast_data_5_ghz":{
"field_name":this.field.rx_bcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_bcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_mcast_data_5_ghz":{
"field_name":this.field.rx_mcast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_mcast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_ucast_data_5_ghz":{
"field_name":this.field.rx_ucast_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_ucast_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_dropped":{
"field_name":this.field.tx_data_dropped,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_received_for_transmit":{
"field_name":this.field.tx_data_received_for_transmit,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_transmitted":{
"field_name":this.field.tx_data_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_bytes_transmitted":{
"field_name":this.field.tx_data_bytes_transmitted,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_time_data_received":{
"field_name":this.field.tx_time_data_received,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data":{
"field_name":this.field.rx_data,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_bytes":{
"field_name":this.field.rx_data_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_time_data":{
"field_name":this.field.rx_time_data,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_retried":{
"field_name":this.field.rx_data_retried,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_avg_data_rate":{
"field_name":this.field.tx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_avg_data_rate":{
"field_name":this.field.rx_avg_data_rate,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_dropped_2_4_ghz":{
"field_name":this.field.tx_data_dropped_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_dropped,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_received_for_transmit_2_4_ghz":{
"field_name":this.field.tx_data_received_for_transmit_2_4_ghz,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_received_for_transmit,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_transmitted_2_4_ghz":{
"field_name":this.field.tx_data_transmitted_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_transmitted,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_bytes_transmitted_2_4_ghz":{
"field_name":this.field.tx_data_bytes_transmitted_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_bytes_transmitted,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_time_data_received_2_4_ghz":{
"field_name":this.field.tx_time_data_received_2_4_ghz,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_time_data_received,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_2_4_ghz":{
"field_name":this.field.rx_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_bytes_2_4_ghz":{
"field_name":this.field.rx_data_bytes_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_bytes,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_time_data_2_4_ghz":{
"field_name":this.field.rx_time_data_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_time_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_retried_2_4_ghz":{
"field_name":this.field.rx_data_retried_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_retried,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"avg_data_rate_2_4_ghz":{
"field_name":this.field.avg_data_rate_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_avg_data_rate_2_4_ghz":{
"field_name":this.field.tx_avg_data_rate_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_avg_data_rate_2_4_ghz":{
"field_name":this.field.rx_avg_data_rate_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_data_dropped_5_ghz":{
"field_name":this.field.tx_data_dropped_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_dropped,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_received_for_transmit_5_ghz":{
"field_name":this.field.tx_data_received_for_transmit_5_ghz,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_received_for_transmit,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_transmitted_5_ghz":{
"field_name":this.field.tx_data_transmitted_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_transmitted,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_bytes_transmitted_5_ghz":{
"field_name":this.field.tx_data_bytes_transmitted_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_bytes_transmitted,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_time_data_received_5_ghz":{
"field_name":this.field.tx_time_data_received_5_ghz,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_time_data_received,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_5_ghz":{
"field_name":this.field.rx_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_bytes_5_ghz":{
"field_name":this.field.rx_data_bytes_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_bytes,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_time_data_5_ghz":{
"field_name":this.field.rx_time_data_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_time_data,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_retried_5_ghz":{
"field_name":this.field.rx_data_retried_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_retried,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"avg_data_rate_5_ghz":{
"field_name":this.field.avg_data_rate_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"tx_avg_data_rate_5_ghz":{
"field_name":this.field.tx_avg_data_rate_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"rx_avg_data_rate_5_ghz":{
"field_name":this.field.rx_avg_data_rate_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.computed_from_other_fields,
}
},
"total_data_type_dist":{
"field_name":this.field.total_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_type_dist":{
"field_name":this.field.tx_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_type_dist":{
"field_name":this.field.rx_data_type_dist,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_data_type_dist_2_4_ghz":{
"field_name":this.field.total_data_type_dist_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_type_dist_2_4_ghz":{
"field_name":this.field.tx_data_type_dist_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_type_dist_2_4_ghz":{
"field_name":this.field.rx_data_type_dist_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"total_data_type_dist_5_ghz":{
"field_name":this.field.total_data_type_dist_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_type_dist_5_ghz":{
"field_name":this.field.tx_data_type_dist_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"rx_data_type_dist_5_ghz":{
"field_name":this.field.rx_data_type_dist_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tx_data_frame_rate_dist":{
"field_name":this.field.tx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_frame_rate_dist":{
"field_name":this.field.rx_data_frame_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_frame_rate_dist_2_4_ghz":{
"field_name":this.field.tx_data_frame_rate_dist_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_frame_rate_dist,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_frame_rate_dist_2_4_ghz":{
"field_name":this.field.rx_data_frame_rate_dist_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_frame_rate_dist,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_frame_rate_dist_5_ghz":{
"field_name":this.field.tx_data_frame_rate_dist_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.tx_data_frame_rate_dist,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_frame_rate_dist_5_ghz":{
"field_name":this.field.rx_data_frame_rate_dist_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum,
"field_name":this.field.rx_data_frame_rate_dist,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"tx_data_bytes_rate_dist":{
"field_name":this.field.tx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"rx_data_bytes_rate_dist":{
"field_name":this.field.rx_data_bytes_rate_dist,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.sum
}
},
"drilldown_dist_by_device_list":[this.deviceType.radio,this.deviceType.sta]
},
"radio_count_potential_issues":{
"field_name":this.field.radio_count_potential_issues,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.or,
"filter_list":{
"noise_floor":{
"field_name":this.field.noise_floor,
"comp_operator":this.comparativeOperator.range,
"value":"-85",
"value2":"-40"
},
"channel_busy":{
"field_name":this.field.channel_busy,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"80"
},
"channel_interference":{
"field_name":this.field.channel_interference,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"20"
},
"sta_count_qualitative":{
"field_name":this.field.sta_count_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"radio_count_high_noise_floor_2_4_ghz":{
"field_name":this.field.radio_count_high_noise_floor_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"noise_floor":{
"field_name":this.field.noise_floor,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"-85"
}
}
}
}
}
},
"radio_count_high_noise_floor_5_ghz":{
"field_name":this.field.radio_count_high_noise_floor_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"noise_floor":{
"field_name":this.field.noise_floor,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"-85"
}
}
}
}
}
},
"radio_count_busy_channel_2_4_ghz":{
"field_name":this.field.radio_count_busy_channel_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"channel_busy":{
"field_name":this.field.channel_busy,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"80"
}
}
}
}
}
},
"radio_count_busy_channel_5_ghz":{
"field_name":this.field.radio_count_busy_channel_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"channel_busy":{
"field_name":this.field.channel_busy,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"80"
}
}
}
}
}
},
"radio_count_high_interfernce_2_4_ghz":{
"field_name":this.field.radio_count_high_interfernce_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"channel_interference":{
"field_name":this.field.channel_interference,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"20"
}
}
}
}
}
},
"radio_count_high_interference_5_ghz":{
"field_name":this.field.radio_count_high_interference_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"channel_interference":{
"field_name":this.field.channel_interference,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"20"
}
}
}
}
}
},
"radio_count_low_data_rate_2_4_ghz":{
"field_name":this.field.radio_count_low_data_rate_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"comp_operator":this.comparativeOperator.less_than,
"value":"24000000"
}
}
}
}
}
},
"radio_count_low_data_rate_5_ghz":{
"field_name":this.field.radio_count_low_data_rate_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"avg_data_rate":{
"field_name":this.field.avg_data_rate,
"comp_operator":this.comparativeOperator.less_than,
"value":"24000000"
}
}
}
}
}
},
"radio_count_high_client_density_2_4_ghz":{
"field_name":this.field.radio_count_high_client_density_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"sta_count":{
"field_name":this.field.sta_count,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"30"
}
}
}
}
}
},
"radio_count_high_client_density_5_ghz":{
"field_name":this.field.radio_count_high_client_density_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"sta_count":{
"field_name":this.field.sta_count,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"40"
}
}
}
}
}
},
"radio_count_low_usage":{
"field_name":this.field.radio_count_low_usage,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.radio,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_generic_mode":{
"field_name":this.field.radio_generic_mode,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"comp_operator":this.comparativeOperator.less_than,
"value":"5000000"
}
}
}
}
}
},
"sta_count_potential_issues":{
"field_name":this.field.sta_count_potential_issues,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.or,
"filter_list":{
"snr_qualitative":{
"field_name":this.field.snr_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"avg_data_rate_qualitative":{
"field_name":this.field.avg_data_rate_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"speed_qualitative":{
"field_name":this.field.speed_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_snr_2_4_ghz":{
"field_name":this.field.sta_count_low_snr_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"snr_qualitative":{
"field_name":this.field.snr_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_snr_5_ghz":{
"field_name":this.field.sta_count_low_snr_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"snr_qualitative":{
"field_name":this.field.snr_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_data_rate_2_4_ghz":{
"field_name":this.field.sta_count_low_data_rate_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"avg_data_rate_qualitative":{
"field_name":this.field.avg_data_rate_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_data_rate_5_ghz":{
"field_name":this.field.sta_count_low_data_rate_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"avg_data_rate_qualitative":{
"field_name":this.field.avg_data_rate_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_speed_2_4_ghz":{
"field_name":this.field.sta_count_low_speed_2_4_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"0"
},
"speed_qualitative":{
"field_name":this.field.speed_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_speed_5_ghz":{
"field_name":this.field.sta_count_low_speed_5_ghz,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"radio_band":{
"field_name":this.field.radio_band,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
},
"speed_qualitative":{
"field_name":this.field.speed_qualitative,
"comp_operator":this.comparativeOperator.equals,
"value":"1"
}
}
}
}
}
},
"sta_count_low_usage":{
"field_name":this.field.sta_count_low_usage,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"comp_operator":this.comparativeOperator.less_than,
"value":"1000000"
}
}
}
}
}
},
"sta_count_active":{
"field_name":this.field.sta_count_active,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.sta,
"agg":this.aggregate.count,
"filter":{
"global_operator":this.globalFilterOperator.and,
"filter_list":{
"total_data_bytes":{
"field_name":this.field.total_data_bytes,
"comp_operator":this.comparativeOperator.greater_than_or_equal,
"value":"1000000"
}
}
}
}
}
},
"fw_session_count":{
"field_name":this.field.fw_session_count,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_total_pkts":{
"field_name":this.field.fw_total_pkts,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
},
"fw_total_bytes":{
"field_name":this.field.fw_total_bytes,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.fw_visibility_rec,
"agg":this.aggregate.sum
}
}
}
}
},
"mon_bssid":{
"device_type":this.deviceType.mon_bssid,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"wms.ap_table",
"table_canonical_name":"map"
},
"device_fields":{
"mon_ap":{
"field_name":this.field.mon_ap,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_bssid":{
"field_name":this.field.mon_bssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_radio_phy_type":{
"field_name":this.field.mon_radio_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ssid":{
"field_name":this.field.mon_ssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_radio_band":{
"field_name":this.field.mon_radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_current_channel":{
"field_name":this.field.mon_ap_current_channel,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ht_sec_channel":{
"field_name":this.field.mon_ht_sec_channel,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_sta_count":{
"field_name":this.field.mon_sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_sta,
"agg":this.aggregate.count_distinct,
"field_name":this.field.mon_sta_mac_address
}
}
},
"mon_ap_classification":{
"field_name":this.field.mon_ap_classification,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_match_conf_level":{
"field_name":this.field.mon_ap_match_conf_level,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_encr":{
"field_name":this.field.mon_ap_encr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_encr_auth":{
"field_name":this.field.mon_ap_encr_auth,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_encr_cipher":{
"field_name":this.field.mon_ap_encr_cipher,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_is_dos":{
"field_name":this.field.mon_ap_is_dos,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_type":{
"field_name":this.field.mon_ap_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_status":{
"field_name":this.field.mon_ap_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_is_ibss":{
"field_name":this.field.mon_is_ibss,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_create_time":{
"field_name":this.field.mon_ap_create_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_match_type":{
"field_name":this.field.mon_ap_match_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_match_method":{
"field_name":this.field.mon_ap_match_method,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_match_name":{
"field_name":this.field.mon_ap_match_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_match_time":{
"field_name":this.field.mon_ap_match_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_count":{
"field_name":this.field.wms_event_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event,
"agg":this.aggregate.count
}
}
}
},
"name_fields":[this.field.mon_bssid,this.field.mon_radio_band],
"key_field":this.field.mon_ap,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.mon_radio_phy_type,this.field.mon_ssid,this.field.mon_ap_current_channel,this.field.mon_sta_count,this.field.mon_ap_classification,this.field.mon_ap_encr,this.field.mon_ap_is_dos]
}
}
},
"mon_sta":{
"device_type":this.deviceType.mon_sta,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"wms.sta_table",
"table_canonical_name":"msta"
},
"device_fields":{
"mon_sta":{
"field_name":this.field.mon_sta,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_sta_mac_address":{
"field_name":this.field.mon_sta_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_sta_phy_type":{
"field_name":this.field.mon_sta_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_bssid":{
"field_name":this.field.mon_bssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.mapped
}
}
},
"mon_ssid":{
"field_name":this.field.mon_ssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.mapped
}
}
},
"mon_sta_classification":{
"field_name":this.field.mon_sta_classification,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_classification":{
"field_name":this.field.mon_ap_classification,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.mapped
}
}
},
"mon_ap_match_conf_level":{
"field_name":this.field.mon_ap_match_conf_level,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.mapped
}
}
},
"mon_ap_current_channel":{
"field_name":this.field.mon_ap_current_channel,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.mapped
}
}
},
"mon_radio_band":{
"field_name":this.field.mon_radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_sta_is_ap":{
"field_name":this.field.mon_sta_is_ap,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_sta_status":{
"field_name":this.field.mon_sta_status,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_count":{
"field_name":this.field.wms_event_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event,
"agg":this.aggregate.count
}
}
},
"mon_sta_create_time":{
"field_name":this.field.mon_sta_create_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.mon_sta_mac_address,this.field.mon_radio_band],
"key_field":this.field.mon_sta,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.mon_sta_phy_type,this.field.mon_bssid,this.field.mon_ssid,this.field.mon_sta_classification,this.field.mon_ap_classification,this.field.wms_event_count,this.field.mon_ap_current_channel]
}
}
},
"probe":{
"device_type":this.deviceType.probe,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"wms.probe_table",
"table_canonical_name":"p"
},
"device_fields":{
"probe":{
"field_name":this.field.probe,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"probe_bssid":{
"field_name":this.field.probe_bssid,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"probe_ap_name":{
"field_name":this.field.probe_ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_eth_mac_address":{
"field_name":this.field.ap_eth_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"probe_ip_address":{
"field_name":this.field.probe_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"lms_ip":{
"field_name":this.field.lms_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"probe_radio_phy_type":{
"field_name":this.field.probe_radio_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"radio_band":{
"field_name":this.field.radio_band,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_status":{
"field_name":this.field.ap_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_model":{
"field_name":this.field.ap_model,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_serial_number":{
"field_name":this.field.ap_serial_number,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"eirp":{
"field_name":this.field.eirp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"mon_ap_count":{
"field_name":this.field.mon_ap_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_bssid,
"agg":this.aggregate.count_distinct,
"field_name":this.field.mon_ap
}
}
},
"mon_sta_count":{
"field_name":this.field.mon_sta_count,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.mon_sta,
"agg":this.aggregate.count_distinct,
"field_name":this.field.mon_sta_mac_address
}
}
}
},
"name_fields":[this.field.ap_name,this.field.radio_band],
"key_field":this.field.probe
},
"wms_event":{
"device_type":this.deviceType.wms_event,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"wms.event_table",
"table_canonical_name":"e"
},
"device_fields":{
"wms_event_db_id":{
"field_name":this.field.wms_event_db_id,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_threat_level":{
"field_name":this.field.wms_event_threat_level,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_timestamp":{
"field_name":this.field.wms_event_timestamp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_name":{
"field_name":this.field.wms_event_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_type":{
"field_name":this.field.wms_event_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_target":{
"field_name":this.field.wms_event_target,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_feature_type":{
"field_name":this.field.wms_event_feature_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_occurences":{
"field_name":this.field.wms_event_occurences,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_details":{
"field_name":this.field.wms_event_details,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_feature_action":{
"field_name":this.field.wms_event_feature_action,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_target_type":{
"field_name":this.field.wms_event_target_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_setting":{
"field_name":this.field.wms_event_setting,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"wms_event_wve":{
"field_name":this.field.wms_event_wve,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.wms_event_type_info,
"agg":this.aggregate.mapped
}
}
},
"probe_ap_name":{
"field_name":this.field.probe_ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.probe,
"agg":this.aggregate.mapped
}
}
},
"probe_bssid":{
"field_name":this.field.probe_bssid,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.probe,
"agg":this.aggregate.mapped
}
}
},
"probe_radio_phy_type":{
"field_name":this.field.probe_radio_phy_type,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.probe,
"agg":this.aggregate.mapped
}
}
},
"probe_ip_address":{
"field_name":this.field.probe_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.probe,
"agg":this.aggregate.mapped
}
}
}
},
"name_fields":[this.field.wms_event_threat_level,this.field.wms_event_timestamp],
"key_field":this.field.wms_event_db_id,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.wms_event_name,this.field.wms_event_target,this.field.wms_event_feature_type,this.field.wms_event_occurences,this.field.wms_event_details]
}
}
},
"wms_event_type_info":{
"device_type":this.deviceType.wms_event_type_info,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"wms.event_type_table",
"table_canonical_name":"evt"
},
"device_fields":{
"wms_event_type":{
"field_name":this.field.wms_event_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_name":{
"field_name":this.field.wms_event_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_target_type":{
"field_name":this.field.wms_event_target_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_feature_type":{
"field_name":this.field.wms_event_feature_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_threat_level":{
"field_name":this.field.wms_event_threat_level,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_feature_action":{
"field_name":this.field.wms_event_feature_action,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_setting":{
"field_name":this.field.wms_event_setting,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wms_event_wve":{
"field_name":this.field.wms_event_wve,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.wms_event_type],
"key_field":this.field.wms_event_type
},
"wms_gap":{
"device_type":this.deviceType.wms_gap,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"db_info":{
"table_name":"gapdb.global_ap_table",
"table_canonical_name":"gapt"
},
"device_fields":{
"ap_eth_mac_address":{
"field_name":this.field.ap_eth_mac_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ap_name":{
"field_name":this.field.ap_name,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fqln":{
"field_name":this.field.fqln,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fqln_campus":{
"field_name":this.field.fqln_campus,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fqln_bldg":{
"field_name":this.field.fqln_bldg,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"fqln_floor":{
"field_name":this.field.fqln_floor,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.ap_name],
"key_field":this.field.ap_eth_mac_address
},
"openflow_flow_record":{
"device_type":this.deviceType.openflow_flow_record,
"owner":this.module.mon_ofa,
"xc_owner":this.module.mon_ofa,
"source":this.dataSource.memory,
"device_fields":{
"flow_key":{
"field_name":this.field.flow_key,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_inport":{
"field_name":this.field.flow_inport,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_eth_type":{
"field_name":this.field.flow_eth_type,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_vlan":{
"field_name":this.field.flow_vlan,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_src_mac":{
"field_name":this.field.flow_src_mac,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_dst_mac":{
"field_name":this.field.flow_dst_mac,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_src_ip":{
"field_name":this.field.flow_src_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_dst_ip":{
"field_name":this.field.flow_dst_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_protocol":{
"field_name":this.field.flow_protocol,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_src_port":{
"field_name":this.field.flow_src_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_dst_port":{
"field_name":this.field.flow_dst_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_actions":{
"field_name":this.field.flow_actions,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"flow_sessions":{
"field_name":this.field.flow_sessions,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.openflow_session_record,
"agg":this.aggregate.count
}
}
},
"flow_packets":{
"field_name":this.field.flow_packets,
"value_derivation":{
"type_of_value":this.valueType.simple_value_derived_from_related_device,
"simple_value_derived_from_related_device":{
"related_device":this.deviceType.openflow_session_record,
"agg":this.aggregate.count
}
}
}
},
"name_fields":[this.field.flow_actions],
"key_field":this.field.flow_key,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.flow_inport,this.field.flow_eth_type,this.field.flow_vlan,this.field.flow_src_mac,this.field.flow_dst_mac,this.field.flow_src_ip,this.field.flow_dst_ip,this.field.flow_protocol,this.field.flow_src_port,this.field.flow_dst_port,this.field.flow_actions,this.field.flow_sessions,this.field.flow_packets]
}
}
},
"controller_info":{
"device_type":this.deviceType.controller_info,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"country":{
"field_name":this.field.country,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"deployment_mode":{
"field_name":this.field.deployment_mode,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"controller_ports":{
"device_type":this.deviceType.controller_ports,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"slot_no":{
"field_name":this.field.slot_no,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_ports":{
"field_name":this.field.max_ports,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ports_admin_state":{
"field_name":this.field.ports_admin_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"ports_oper_state":{
"field_name":this.field.ports_oper_state,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.slot_no],
"key_field":this.field.slot_no
},
"controller_ip":{
"device_type":this.deviceType.controller_ip,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"controller_ip_ipv4":{
"field_name":this.field.controller_ip_ipv4,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"controller_ip_ipv6":{
"field_name":this.field.controller_ip_ipv6,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"uplink_vlan":{
"device_type":this.deviceType.uplink_vlan,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"vlan_id":{
"field_name":this.field.vlan_id,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"vlan_desc":{
"field_name":this.field.vlan_desc,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_priority":{
"field_name":this.field.uplink_priority,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_port":{
"field_name":this.field.uplink_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_status":{
"field_name":this.field.uplink_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"wan_status":{
"field_name":this.field.wan_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_tx_pkts":{
"field_name":this.field.uplink_tx_pkts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_rx_pkts":{
"field_name":this.field.uplink_rx_pkts,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_tx_bytes":{
"field_name":this.field.uplink_tx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_rx_bytes":{
"field_name":this.field.uplink_rx_bytes,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"key_field":this.field.vlan_id
},
"master_l3redundancy_status":{
"device_type":this.deviceType.master_l3redundancy_status,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"master_l3redundancy_key":{
"field_name":this.field.master_l3redundancy_key,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"master_l3redundancy_role":{
"field_name":this.field.master_l3redundancy_role,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"master_l3redundancy_ip":{
"field_name":this.field.master_l3redundancy_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"master_l3redundancy_status":{
"field_name":this.field.master_l3redundancy_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"key_field":this.field.master_l3redundancy_key
},
"trapq_events":{
"device_type":this.deviceType.trapq_events,
"owner":this.module.trapd,
"source":this.dataSource.memory,
"device_fields":{
"event_date":{
"field_name":this.field.event_date,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"event_time":{
"field_name":this.field.event_time,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"event_timestamp":{
"field_name":this.field.event_timestamp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"event":{
"field_name":this.field.event,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"trapq_event_index":{
"field_name":this.field.trapq_event_index,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.trapq_event_index],
"key_field":this.field.trapq_event_index
},
"ip_probe":{
"device_type":this.deviceType.ip_probe,
"owner":this.module.hcm,
"source":this.dataSource.memory,
"device_fields":{
"ip_probe_key":{
"field_name":this.field.ip_probe_key,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"probe_ip":{
"field_name":this.field.probe_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"src_intf":{
"field_name":this.field.src_intf,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"avg_rtt":{
"field_name":this.field.avg_rtt,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"min_rtt":{
"field_name":this.field.min_rtt,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"max_rtt":{
"field_name":this.field.max_rtt,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_avg_jitter":{
"field_name":this.field.uplink_avg_jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_min_jitter":{
"field_name":this.field.uplink_min_jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_max_jitter":{
"field_name":this.field.uplink_max_jitter,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"uplink_mos_quality":{
"field_name":this.field.uplink_mos_quality,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"key_field":this.field.ip_probe_key
},
"licensing_info":{
"device_type":this.deviceType.licensing_info,
"owner":this.module.licensemgr,
"source":this.dataSource.memory,
"device_fields":{
"cbl_total_count":{
"field_name":this.field.cbl_total_count,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cbl_enabled_count":{
"field_name":this.field.cbl_enabled_count,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"license_role":{
"field_name":this.field.license_role,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"license_server_ip":{
"field_name":this.field.license_server_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"licenses_expiry_date":{
"field_name":this.field.licenses_expiry_date,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"last_contacted_date":{
"field_name":this.field.last_contacted_date,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"centralized_licensing_availability":{
"field_name":this.field.centralized_licensing_availability,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"cbl_licensing_info":{
"device_type":this.deviceType.cbl_licensing_info,
"owner":this.module.licensemgr,
"source":this.dataSource.memory,
"device_fields":{
"cbl_license_key":{
"field_name":this.field.cbl_license_key,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cbl_license":{
"field_name":this.field.cbl_license,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cbl_license_status":{
"field_name":this.field.cbl_license_status,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.cbl_license],
"key_field":this.field.cbl_license_key
},
"cl_licensing_details":{
"device_type":this.deviceType.cl_licensing_details,
"owner":this.module.licensemgr,
"source":this.dataSource.memory,
"device_fields":{
"cl_hostname":{
"field_name":this.field.cl_hostname,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_ip_address":{
"field_name":this.field.cl_ip_address,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_access_points":{
"field_name":this.field.cl_access_points,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_rf_protect":{
"field_name":this.field.cl_rf_protect,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_next_gen_pef":{
"field_name":this.field.cl_next_gen_pef,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_webcc":{
"field_name":this.field.cl_webcc,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_last_updated":{
"field_name":this.field.cl_last_updated,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.cl_hostname],
"key_field":this.field.cl_hostname
},
"cl_licensing_info":{
"device_type":this.deviceType.cl_licensing_info,
"owner":this.module.licensemgr,
"source":this.dataSource.memory,
"device_fields":{
"cl_license_type":{
"field_name":this.field.cl_license_type,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_license_total":{
"field_name":this.field.cl_license_total,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_license_used":{
"field_name":this.field.cl_license_used,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"cl_license_remaining":{
"field_name":this.field.cl_license_remaining,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.cl_license_type],
"key_field":this.field.cl_license_type
},
"openflow_session_record":{
"device_type":this.deviceType.openflow_session_record,
"owner":this.module.mon_ofa,
"xc_owner":this.module.mon_ofa,
"source":this.dataSource.memory,
"device_fields":{
"session_key":{
"field_name":this.field.session_key,
"is_hidden_from_user":true,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_user_role":{
"field_name":this.field.session_user_role,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_user_client":{
"field_name":this.field.session_user_client,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_ap":{
"field_name":this.field.session_ap,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_protocol":{
"field_name":this.field.session_protocol,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_src_ip":{
"field_name":this.field.session_src_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_dst_ip":{
"field_name":this.field.session_dst_ip,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_src_port":{
"field_name":this.field.session_src_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_dst_port":{
"field_name":this.field.session_dst_port,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"session_packets":{
"field_name":this.field.session_packets,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"name_fields":[this.field.session_user_client],
"key_field":this.field.session_key,
"field_category_list":{
"default_cols":{
"name":this.fieldCategory.default_cols,
"is_default":true,
"fields":[this.field.session_user_role,this.field.session_user_client,this.field.session_ap,this.field.session_protocol,this.field.session_src_ip,this.field.session_dst_ip,this.field.session_src_port,this.field.session_dst_port,this.field.session_packets]
}
}
},
"wan_compression":{
"device_type":this.deviceType.wan_compression,
"owner":this.module.fpapps,
"source":this.dataSource.memory,
"device_fields":{
"comp_link":{
"field_name":this.field.comp_link,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tot_bytes_uncomp":{
"field_name":this.field.tot_bytes_uncomp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"tot_bytes_comp":{
"field_name":this.field.tot_bytes_comp,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"comp_savings":{
"field_name":this.field.comp_savings,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
},
"key_field":this.field.comp_link
}
},
"device_relationship_list":{
"network_and_ap":{
"device_relationship_type":this.deviceType.network_and_ap,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.ap,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"ap_and_radio":{
"device_relationship_type":this.deviceType.ap_and_radio,
"device":this.deviceType.ap,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.radio,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"radio_and_vap":{
"device_relationship_type":this.deviceType.radio_and_vap,
"device":this.deviceType.radio,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.vap,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"vap_and_sta":{
"device_relationship_type":this.deviceType.vap_and_sta,
"device":this.deviceType.vap,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.sta,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"user_and_sta":{
"device_relationship_type":this.deviceType.user_and_sta,
"device":this.deviceType.user,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.sta,
"device_field":"user_uuid",
"related_to_device_field":"user_uuid",
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"ssid_and_vap":{
"device_relationship_type":this.deviceType.ssid_and_vap,
"device":this.deviceType.ssid,
"relationship":this.relationshipType.collection_of,
"related_to_device":this.deviceType.vap,
"collection_of_field":this.field.ssid,
"owner":this.module.stm,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"network_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.network_and_fw_visibility_rec,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.fw_visibility_rec,
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"fw_web_cc_category_names_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_web_cc_category_names_and_fw_visibility_rec,
"device":this.deviceType.fw_web_cc_category_names,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_web_cc_cat_id",
"related_to_device_field":"fw_web_cc_cat_id",
"owner":this.module.fw_visibility,
"ignore_in_xc":true,
"source":this.dataSource.memory
},
"fw_user_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_user_and_fw_visibility_rec,
"device":this.deviceType.fw_user,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"client_ip_address",
"related_to_device_field":"fw_client_ip",
"owner":this.module.fw_visibility,
"ignore_in_xc":true,
"source":this.dataSource.memory
},
"fw_application_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_application_and_fw_visibility_rec,
"device":this.deviceType.fw_application,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"app_id",
"related_to_device_field":"app_id",
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"fw_application_category_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_application_category_and_fw_visibility_rec,
"device":this.deviceType.fw_application_category,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"app_category_id",
"related_to_device_field":"app_category_id",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_visibility_rec_and_fw_traffic_by_country_and_application":{
"device_relationship_type":this.deviceType.fw_visibility_rec_and_fw_traffic_by_country_and_application,
"device":this.deviceType.fw_traffic_by_country_and_application,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_country_code_app_category",
"related_to_device_field":"fw_country_code_app_category",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_application_category_and_fw_traffic_by_country_and_application":{
"device_relationship_type":this.deviceType.fw_application_category_and_fw_traffic_by_country_and_application,
"device":this.deviceType.fw_application_category,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_traffic_by_country_and_application,
"device_field":"app_category_id",
"related_to_device_field":"app_category_id",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_geo_location_table_and_fw_traffic_by_country_and_application":{
"device_relationship_type":this.deviceType.fw_geo_location_table_and_fw_traffic_by_country_and_application,
"device":this.deviceType.fw_geo_location_table,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_traffic_by_country_and_application,
"device_field":"fw_ip_geo_ctry_code",
"related_to_device_field":"fw_ip_geo_ctry_code",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_destination_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_destination_and_fw_visibility_rec,
"device":this.deviceType.fw_destination,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_dest_id",
"related_to_device_field":"fw_dest_id",
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"fw_destination_alias_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_destination_alias_and_fw_visibility_rec,
"device":this.deviceType.fw_destination_alias,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_dest_alias_id",
"related_to_device_field":"fw_dest_alias_id",
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"fw_ip_reputation_table_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_ip_reputation_table_and_fw_visibility_rec,
"device":this.deviceType.fw_ip_reputation_table,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_ip_rep_thrt_msk",
"related_to_device_field":"fw_ip_rep_thrt_msk",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_ip_reputation_geo_location_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_ip_reputation_geo_location_and_fw_visibility_rec,
"device":this.deviceType.fw_ip_reputation_geo_location,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_country_code_threat_mask",
"related_to_device_field":"fw_country_code_threat_mask",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_geo_location_table_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_geo_location_table_and_fw_visibility_rec,
"device":this.deviceType.fw_geo_location_table,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_ip_geo_ctry_code",
"related_to_device_field":"fw_ip_geo_ctry_code",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_ip_reputation_table_and_fw_ip_reputation_geo_location":{
"device_relationship_type":this.deviceType.fw_ip_reputation_table_and_fw_ip_reputation_geo_location,
"device":this.deviceType.fw_ip_reputation_table,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_ip_reputation_geo_location,
"device_field":"fw_ip_rep_thrt_msk",
"related_to_device_field":"fw_ip_rep_thrt_msk",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_geo_location_table_and_fw_ip_reputation_geo_location":{
"device_relationship_type":this.deviceType.fw_geo_location_table_and_fw_ip_reputation_geo_location,
"device":this.deviceType.fw_geo_location_table,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_ip_reputation_geo_location,
"device_field":"fw_ip_geo_ctry_code",
"related_to_device_field":"fw_ip_geo_ctry_code",
"owner":this.module.fw_visibility,
"source":this.dataSource.memory
},
"fw_ingress_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_ingress_and_fw_visibility_rec,
"device":this.deviceType.fw_ingress,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_ingress_id",
"related_to_device_field":"fw_ingress_id",
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"fw_web_cc_agg_denied_session_log_and_fw_visibility_rec":{
"device_relationship_type":this.deviceType.fw_web_cc_agg_denied_session_log_and_fw_visibility_rec,
"device":this.deviceType.fw_web_cc_agg_denied_session_log,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.fw_visibility_rec,
"device_field":"fw_session_id",
"related_to_device_field":"fw_session_id",
"owner":this.module.fw_visibility,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"mon_bssid_and_mon_sta":{
"device_relationship_type":this.deviceType.mon_bssid_and_mon_sta,
"device":this.deviceType.mon_bssid,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.mon_sta,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"sql_text":"map.id = msta.ap_id and msta.is_ap = 'no'",
"sql_text_opt":"map.id = msta.ap_id and msta.is_ap = 'no'"
},
"mon_bssid_and_probe":{
"device_relationship_type":this.deviceType.mon_bssid_and_probe,
"device":this.deviceType.mon_bssid,
"relationship":this.relationshipType.associated_n_to_m,
"related_to_device":this.deviceType.probe,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"wms.probe_sta_table",
"table_canonical_name":"p_map"
},
"sql_text":"map.sta_id = p_map.sta_id and p.id = p_map.probe_id",
"sql_text_opt":"map.sta_id = p_map.sta_id and p.id = p_map.probe_id",
"device_relationship_fields":{
"snr":{
"field_name":this.field.snr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"mon_sta_and_probe":{
"device_relationship_type":this.deviceType.mon_sta_and_probe,
"device":this.deviceType.mon_sta,
"relationship":this.relationshipType.associated_n_to_m,
"related_to_device":this.deviceType.probe,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"wms.probe_sta_table",
"table_canonical_name":"p_msta"
},
"sql_text":"msta.id = p_msta.sta_id and p.id = p_msta.probe_id",
"sql_text_opt":"msta.id = p_msta.sta_id and p.id = p_msta.probe_id",
"device_relationship_fields":{
"snr":{
"field_name":this.field.snr,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"wms_event_and_mon_bssid":{
"device_relationship_type":this.deviceType.wms_event_and_mon_bssid,
"device":this.deviceType.wms_event,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.mon_bssid,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"ap_table",
"table_canonical_name":"map"
},
"sql_text":"e.mac=map.bssid",
"sql_text_opt":"e.mac=map.bssid"
},
"wms_event_and_mon_sta":{
"device_relationship_type":this.deviceType.wms_event_and_mon_sta,
"device":this.deviceType.wms_event,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.mon_sta,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"sta_table",
"table_canonical_name":"msta"
},
"sql_text":"e.mac=msta.mac",
"sql_text_opt":"e.mac=msta.mac"
},
"wms_event_and_probe":{
"device_relationship_type":this.deviceType.wms_event_and_probe,
"device":this.deviceType.wms_event,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.probe,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"probe_table",
"table_canonical_name":"p"
},
"sql_text":"e.probe_id=p.id",
"sql_text_opt":"e.probe_id=p.id"
},
"wms_event_type_info_and_wms_event":{
"device_relationship_type":this.deviceType.wms_event_type_info_and_wms_event,
"device":this.deviceType.wms_event_type_info,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.wms_event,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"event_table",
"table_canonical_name":"e"
},
"sql_text":"evt.event_type=e.event_type",
"sql_text_opt":"evt.event_type=e.event_type"
},
"wms_gap_and_probe":{
"device_relationship_type":this.deviceType.wms_gap_and_probe,
"device":this.deviceType.wms_gap,
"relationship":this.relationshipType.associated_1_to_n,
"related_to_device":this.deviceType.probe,
"owner":this.module.wms,
"xc_owner":this.module.location_server,
"source":this.dataSource.database,
"relationship_table_info":{
"table_name":"probe_table",
"table_canonical_name":"p"
},
"sql_text":"gapt.wired_mac=p.wired_mac",
"sql_text_opt":"gapt.wired_mac=p.wired_mac"
},
"network_and_system":{
"device_relationship_type":this.deviceType.network_and_system,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.system,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory
},
"system_and_linecard":{
"device_relationship_type":this.deviceType.system_and_linecard,
"device":this.deviceType.system,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.linecard,
"owner":this.module.mon_ssm,
"source":this.dataSource.memory
},
"linecard_and_port":{
"device_relationship_type":this.deviceType.linecard_and_port,
"device":this.deviceType.linecard,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.port,
"device_field":"slot_number",
"related_to_device_field":"lif_eth_slot",
"owner":this.module.mon_ssm,
"source":this.dataSource.memory
},
"network_and_airgroup_user":{
"device_relationship_type":this.deviceType.network_and_airgroup_user,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.airgroup_user,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"network_and_airgroup_server":{
"device_relationship_type":this.deviceType.network_and_airgroup_server,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.airgroup_server,
"owner":this.module.mdns,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"network_and_hwmon_stats":{
"device_relationship_type":this.deviceType.network_and_hwmon_stats,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.hwmon_stats,
"owner":this.module.hwmon,
"xc_owner":this.module.location_server,
"source":this.dataSource.memory
},
"airgroup_user_and_airgroup_server":{
"device_relationship_type":this.deviceType.airgroup_user_and_airgroup_server,
"device":this.deviceType.airgroup_user,
"relationship":this.relationshipType.associated_n_to_m,
"related_to_device":this.deviceType.airgroup_server,
"owner":this.module.mdns,
"source":this.dataSource.memory,
"device_relationship_fields":{
"airgroup_server_accessibility":{
"field_name":this.field.airgroup_server_accessibility,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
},
"airgroup_server_near_or_far":{
"field_name":this.field.airgroup_server_near_or_far,
"value_derivation":{
"type_of_value":this.valueType.simple,
}
}
}
},
"network_and_ucc_session_record":{
"device_relationship_type":this.deviceType.network_and_ucc_session_record,
"device":this.deviceType.network,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.ucc_session_record,
"owner":this.module.ucm,
"source":this.dataSource.memory
},
"openflow_flow_session_record":{
"device_relationship_type":this.deviceType.openflow_flow_session_record,
"device":this.deviceType.openflow_flow_record,
"relationship":this.relationshipType.parent,
"related_to_device":this.deviceType.openflow_session_record,
"owner":this.module.mon_ofa,
"source":this.dataSource.memory
}
},
"root_device":this.deviceType.network
}
}
}
data_model.prototype = new mon_schema();
var ArubaDataModel = new data_model();
}
function wan_page () {
this.all_throughput_uplink = {};
this.arr_all_throughput_uplink = [];
this.all_throughput_uplink_tabs ={};
this.arr_all_throughput_uplink_tabs = [];
this.arr_all_throughput_uplink_tabs_mouseover = [];
this.tab_throughput_text_label = [];
this.tab_throughput_text_label_mouseover = [];
this.all_latency_uplink = {};
this.arr_all_latency_uplink = [];
this.all_latency_uplink_tabs ={};
this.arr_all_latency_uplink_tabs = [];
this.arr_all_latency_uplink_tabs_mouseover = [];
this.tab_latency_text_label = [];
this.tab_latency_text_label_mouseover = [];
this.tab_throughput_fetched_time = 0;
this.comp_throughput_fetched_time = 0;
this.tab_latency_fetched_time = 0;
this.comp_latency_fetched_time = 0;
this.lastUplinkVlansReadTime = 0;
this.lastUplinkVlans = [];
this.comp_score_fetched_time = 0;
this.all_score_uplink = {};
this.arr_all_score_uplink = [];
}
wan_page.prototype.getWANStatusUplink = function (qname, data) {
var orig_data_request = clone(data);
orig_data_request.datasrc.query_type = "list";
return orig_data_request;
};
wan_page.prototype.mapWANStatusUplink = function(src,out_obj,selected) {
var vlan_id         = "",
vlan_desc       = "",
comp_name       = src[0].name,
row             = out_obj[comp_name].list_response.row;
for (var i=0; i<row.length; i++) {
vlan_id     = row[i][0];
vlan_desc   = row[i][1];
row[i][0] = vlan_desc || vlan_id;
row[i].splice(1, 1);
}
out_obj[comp_name].list_response.header.splice(1, 1);
var aui     = ArubaQuery.ui_svc;
var rslt    = aui.mapOutput(src,out_obj)[0];
rslt.data.selected = selected;
var rows = rslt.data.rows;
rslt.data.left_click = [];
for (var key in rows) {
var target = 'wan_uplink'+(parseInt(key)+1);
rslt.data.left_click[key] = {
ability:true,
event_type:'openPage',
target_id:target,
event_id:target,
page_level: true
};
}
return rslt;
};
wan_page.prototype.mapWANStatusUplink1 = function(src,out_obj) {
return this.mapWANStatusUplink(src, out_obj, 1);
};
wan_page.prototype.mapWANStatusUplink2 = function(src,out_obj) {
return this.mapWANStatusUplink(src, out_obj, 2);
};
wan_page.prototype.mapWANStatusUplink3 = function(src,out_obj) {
return this.mapWANStatusUplink(src, out_obj, 3);
};
wan_page.prototype.mapWANStatusUplink4 = function(src,out_obj) {
return this.mapWANStatusUplink(src, out_obj, 4);
};
wan_page.prototype.getAlerts = function (qname, data) {
var orig_data_request = clone(data);
orig_data_request.datasrc.query_type = "list";
return orig_data_request;
};
wan_page.prototype.mapAlerts = function(src,out_obj) {
var aui     = ArubaQuery.ui_svc;
var rslt    = aui.mapOutput(src,out_obj)[0];
rslt.data.item_type = 'alerts';
rslt.data.left_click = {
ability:true,
event_type:'openPopup',
target_id:'wan_alerts_popup',
centerScreen:true,
};
return rslt;
};
wan_page.prototype.getThroughputUplink = function (qname, data) {
var orig_data_request   = clone(data),
all_throughput_uplink_request   = clone(data),
rows                = [],
tab                 = 0,
fetch_flag          = false,
timeDiff                        = AQS.ai.currentUnixTime - this.comp_throughput_fetched_time;
if (timeDiff === 0) {
fetch_flag = false;
} else {
fetch_flag = true;
}
if (fetch_flag===true) {
all_throughput_uplink_request["name"]                      = "all_throughput_uplink";
all_throughput_uplink_request["type"]                      = "name_value_pair";
all_throughput_uplink_request["no_component"]              = true;
all_throughput_uplink_request["datasrc"]["field_name"]     = "vlan_id uplink_priority";
all_throughput_uplink_request["datasrc"]["sort_col_by"]    = "uplink_priority";
all_throughput_uplink_request["datasrc"]["query_type"]     = "list";
this.all_throughput_uplink          = AQS.getSyncResultSet([all_throughput_uplink_request]);
this.comp_throughput_fetched_time   = AQS.ai.currentUnixTime;
this.arr_all_throughput_uplink      = [];
rows = this.all_throughput_uplink['data']['all_throughput_uplink']['list_response']['row'];
for (var i=0; i<rows.length; i++) {
this.arr_all_throughput_uplink[i]= rows[i][0];
}
}
orig_data_request["datasrc"]["query_type"] = "trend";
if (this.arr_all_throughput_uplink.length!=0) {
tab = parseInt(qname.slice(-1)) - 1;
if (this.arr_all_throughput_uplink[tab]) {
orig_data_request["datasrc"]["instance"] = this.arr_all_throughput_uplink[tab];
} else {
return qname;
}
}
return orig_data_request;
};
wan_page.prototype.mapThroughputUplink = function (src,out_obj) {
if(!out_obj[src[0]["name"]]) {
out_obj[src[0]["name"]] = {
"qname": src[0]["name"],
"result": "success",
"trend_response": {
"data": [],
"first_inst": "",
"header": [],
"inst_fields": [],
"inst_values": [],
"timestamp": 0
},
"type": "trend"
};
}
var aui = ArubaQuery.ui_svc;
return aui.mapOutput(src,out_obj)[0];
};
wan_page.prototype.getScoreUplink = function (qname, data) {
var orig_data_request           = clone(data),
all_score_uplink_request    = clone(data),
tmp_score_uplink_request    = clone(data),
tmp_score_uplink_response   = {},
rows                        = [],
tmp_rows                    = [],
obj_vlan_instance           = {},
page                         = 0,
fetch_flag                  = false,
timeDiff                    = AQS.ai.currentUnixTime - this.comp_score_fetched_time,
vlan_id                     = "";
if (timeDiff === 0) {
fetch_flag = false;
} else {
fetch_flag = true;
}
if (fetch_flag===true) {
all_score_uplink_request.name                      = "all_score_uplink";
all_score_uplink_request.type                      = "name_value_pair";
all_score_uplink_request.no_component              = true;
all_score_uplink_request.datasrc.field_name        = "ip_probe_key";
all_score_uplink_request.datasrc.query_type        = "list";
tmp_score_uplink_request.name                      = "tmp_score_uplink";
tmp_score_uplink_request.type                      = "name_value_pair";
tmp_score_uplink_request.no_component              = true;
tmp_score_uplink_request.datasrc.device_type       = "uplink_vlan";
tmp_score_uplink_request.datasrc.field_name        = "vlan_id vlan_desc uplink_priority";
tmp_score_uplink_request.datasrc.sort_col_by       = "uplink_priority";
tmp_score_uplink_request.datasrc.query_type        = "list";
this.all_score_uplink         = AQS.getSyncResultSet([all_score_uplink_request]);
this.comp_score_fetched_time  = AQS.ai.currentUnixTime;
this.arr_all_score_uplink     = [];
tmp_score_uplink_response     = AQS.getSyncResultSet([tmp_score_uplink_request]);
rows        = this.all_score_uplink.data.all_score_uplink.list_response.row;
tmp_rows    = tmp_score_uplink_response.data.tmp_score_uplink.list_response.row;
for (var i=0; i<rows.length; i++) {
vlan_id = rows[i][0].split("-")[1];
obj_vlan_instance[vlan_id] = rows[i][0];
}
for (var i=0; i<tmp_rows.length; i++) {
vlan_id = tmp_rows[i][0];
this.arr_all_score_uplink[i]= obj_vlan_instance[vlan_id]
}
}
orig_data_request.datasrc.query_type = "trend";
if (this.arr_all_score_uplink.length!=0) {
page = parseInt(qname.slice(-1)) - 1;
if (this.arr_all_score_uplink[page]) {
orig_data_request.datasrc.instance = this.arr_all_score_uplink[page];
} else {
return qname;
}
}
return orig_data_request;
};
wan_page.prototype.mapScoreUplink = function (src,out_obj) {
if(!out_obj[src[0].name]) {
out_obj[src[0].name] = {
qname: src[0].name,
result: "success",
trend_response: {
data: [],
first_inst: "",
header: [],
inst_fields: [],
inst_values: [],
timestamp: 0
},
type: "trend"
};
}
var trend_data = out_obj[src[0].name].trend_response.data;
for (var key in trend_data) {
for (var bucket in trend_data[key]) {
for (var column in trend_data[key][bucket]) {
trend_data[key][bucket][column] = trend_data[key][bucket][column]/1000;
}
}
}
var aui = ArubaQuery.ui_svc;
var rslt = aui.mapOutput(src,out_obj)[0];
rslt.chart_prop.allow_decimals = true;
return rslt;
};
wan_page.prototype.getLatencyUplink = function (qname, data) {
var orig_data_request           = clone(data),
all_latency_uplink_request  = clone(data),
tmp_latency_uplink_request  = clone(data),
tmp_latency_uplink_response = {},
rows                        = [],
tmp_rows                    = [],
obj_vlan_instance           = {},
tab                         = 0,
fetch_flag                  = false,
timeDiff                    = AQS.ai.currentUnixTime - this.comp_latency_fetched_time,
vlan_id                     = "";
if (timeDiff === 0) {
fetch_flag = false;
} else {
fetch_flag = true;
}
if (fetch_flag===true) {
all_latency_uplink_request["name"]                      = "all_latency_uplink";
all_latency_uplink_request["type"]                      = "name_value_pair";
all_latency_uplink_request["no_component"]              = true;
all_latency_uplink_request["datasrc"]["field_name"]     = "ip_probe_key";
all_latency_uplink_request["datasrc"]["query_type"]     = "list";
tmp_latency_uplink_request["name"]                      = "tmp_latency_uplink";
tmp_latency_uplink_request["type"]                      = "name_value_pair";
tmp_latency_uplink_request["no_component"]              = true;
tmp_latency_uplink_request["datasrc"]["device_type"]    = "uplink_vlan";
tmp_latency_uplink_request["datasrc"]["field_name"]     = "vlan_id vlan_desc uplink_priority";
tmp_latency_uplink_request["datasrc"]["sort_col_by"]    = "uplink_priority";
tmp_latency_uplink_request["datasrc"]["query_type"]     = "list";
this.all_latency_uplink         = AQS.getSyncResultSet([all_latency_uplink_request]);
this.comp_latency_fetched_time  = AQS.ai.currentUnixTime;
this.arr_all_latency_uplink     = [];
tmp_latency_uplink_response     = AQS.getSyncResultSet([tmp_latency_uplink_request]);
rows        = this.all_latency_uplink['data']['all_latency_uplink']['list_response']['row'];
tmp_rows    = tmp_latency_uplink_response['data']['tmp_latency_uplink']['list_response']['row'];
for (var i=0; i<rows.length; i++) {
vlan_id = rows[i][0].split("-")[1];
obj_vlan_instance[vlan_id] = rows[i][0];
}
for (var i=0; i<tmp_rows.length; i++) {
vlan_id = tmp_rows[i][0];
this.arr_all_latency_uplink[i]= obj_vlan_instance[vlan_id]
}
}
orig_data_request["datasrc"]["query_type"] = "trend";
if (this.arr_all_latency_uplink.length!=0) {
tab = parseInt(qname.slice(-1)) - 1;
if (this.arr_all_latency_uplink[tab]) {
orig_data_request["datasrc"]["instance"] = this.arr_all_latency_uplink[tab];
} else {
return qname;
}
}
return orig_data_request;
};
wan_page.prototype.mapLatencyUplink = function (src,out_obj) {
if(!out_obj[src[0]["name"]]) {
out_obj[src[0]["name"]] = {
"qname": src[0]["name"],
"result": "success",
"trend_response": {
"data": [],
"first_inst": "",
"header": [],
"inst_fields": [],
"inst_values": [],
"timestamp": 0
},
"type": "trend"
};
}
var trend_data = out_obj[src[0].name].trend_response.data;
for (var key in trend_data) {
for (var bucket in trend_data[key]) {
for (var column in trend_data[key][bucket]) {
trend_data[key][bucket][column] = trend_data[key][bucket][column]/1000;
}
}
}
var aui = ArubaQuery.ui_svc;
var rslt = aui.mapOutput(src,out_obj)[0];
rslt.chart_prop.allow_decimals = true;
return rslt;
};
wan_page.prototype.getUplinkVlansSortedByPriority = function () {
var shouldReadUplinks = (AQS.ai.currentUnixTime - this.lastUplinkVlansReadTime) > 0;
if (shouldReadUplinks === false) {
return this.lastUplinkVlans;
}
var query_name = 'uplink_vlans_by_priority';
var query = {
name: query_name,
type: 'name_value_pair',
no_component: true,
datasrc: {
device_type: 'uplink_vlan',
field_name: 'vlan_id vlan_desc uplink_priority',
sort_col_by: 'uplink_priority',
query_type: 'list'
},
filter: {
filter_prop: {
operator: 'and'
},
filter_list: []
}
};
var response = AQS.getSyncResultSet([query]);
var vlans = [];
$.safeEach(response.data[query_name].list_response.row, function (index, row) {
vlans.push(row[0]);
});
this.lastUplinkVlans = vlans;
return vlans;
}
wan_page.prototype.getTabVlanId = function (tabNumber) {
var uplinkVlans = this.getUplinkVlansSortedByPriority();
if (uplinkVlans.length > 0) {
return uplinkVlans[tabNumber];
}
};
wan_page.prototype.getUsageAppCategories = function (qname, data) {
var originalDataRequest = clone(data);
var uplinkVlans = this.getUplinkVlansSortedByPriority();
var tabNumber = parseInt(qname.slice(-1), 10) - 1;
if (uplinkVlans.length > 0) {
var tabVlanId = uplinkVlans[tabNumber];
if (tabVlanId) {
originalDataRequest.filter.filter_list.push({
name: 'fw_uplink_vlan',
operator: 'equals',
value: tabVlanId
});
originalDataRequest.datasrc.query_type = 'list';
originalDataRequest.qname = qname;
} else {
return qname;
}
}
return originalDataRequest;
};
wan_page.prototype.mapUsageAppCategories = function (src, out_obj) {
if(!out_obj[src[0]["name"]]) {
out_obj[src[0]["name"]] = {
"qname": src[0]["name"],
"result": "success",
"trend_response": {
"data": [],
"first_inst": "",
"header": [],
"inst_fields": [],
"inst_values": [],
"timestamp": 0
},
"type": "trend"
};
}
var aui = ArubaQuery.ui_svc;
return aui.mapOutput(src,out_obj)[0];
};
wan_page.prototype.getUsageApplications = function (qname, data) {
return this.getUsageAppCategories(qname, data);
};
wan_page.prototype.mapUsageApplications = function (src, out_obj) {
return this.mapUsageAppCategories(src, out_obj);
};
wan_page.prototype.getUsageApplicationsAllLink = function (qname, data) {
return qname;
};
wan_page.prototype.mapLink = function (name, displayString, targetId, groupBy, filterValue) {
return {
name: name,
result: 'SUCCESS',
type: 'name_value_pair',
data_type: 'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: displayString,
color: 'default',
formatting: '',
left_click: {
ability: true,
event_type: 'openPage',
target_id: targetId,
group_by: groupBy,
filter_value: filterValue,
use_datasrc: true
}
}
]
}
};
wan_page.prototype.mapUsageApplicationsAllLink = function (src, out_obj) {
var tabNumber = parseInt(src[0].name.slice(-1), 10) - 1;
var tabVlanId = this.getTabVlanId(tabNumber);
return this.mapLink(src[0].name, 'All Apps', 'pefdetails', 'app_id', tabVlanId);
};
wan_page.prototype.getUsageAppCategoriesAllLink = function (qname, data) {
return this.getUsageApplicationsAllLink(qname, data);
};
wan_page.prototype.mapUsageAppCategoriesAllLink = function (src, out_obj) {
var tabNumber = parseInt(src[0].name.slice(-1), 10) - 1;
var tabVlanId = this.getTabVlanId(tabNumber);
return this.mapLink(src[0].name, 'All App Categories', 'pefdetails', 'app_category_id', tabVlanId);
};
var wanPage = new wan_page();
function health_page () {
this._tpl_src = {
"datasrc": {
"device_type": "",
"field_name": ""
},
"filter": [],
"name": "",
"type": "name_value_pair"
};
this._tmpl_system_time = {
"category": "Network",
"color": "default",
"data_type": "timestamp",
"device_type": "hwmon_sys_info",
"display": "default",
"field_name": "system_timestamp",
"formatting": "",
"help_prop": {
"content": "",
"title": ""
},
"highlight_color": "yellow",
"highlighting": true,
"label": "System time",
"left_click": {
"ability": false,
"event_type": "",
"event_id": "",
"source_id": ""
},
"right_click": {
"ability": false,
"trendable": false,
"distributable": {
"ability": false,
"dist_by": []
}
},
"value": ""
};
this._tmpl_rslt = {
"category": "",
"color": "default",
"data_type": "case_insensitive_string",
"device_type": "hwmon_sensor_stats",
"display": "default",
"field_name": "",
"formatting": "",
"help_prop": {
"content": "",
"title": ""
},
"label": "",
"left_click": {
"ability": false,
"event_id": "",
"event_type": ""
},
"right_click": {
"ability": false,
"distributable": {
"ability": false,
"dist_by": []
},
"trendable": false
},
"value": "0"
};
this.controller_info = {
'hwmon_sys_info': ['sys_name', 'sys_model_name','sys_serial','sys_mac_start','sys_mac_end','sys_boot_time','sys_sw_ver','sys_rom_ver','sys_default_part','sys_sw_ver_part0','sys_sw_ver_part1'],
'controller_info': ['country', 'deployment_mode'],
'controller_ip': ['controller_ip_ipv4', 'controller_ip_ipv6'],
'licensing_info': ['cbl_total_count', 'cbl_enabled_count', 'license_role', 'centralized_licensing_availability', 'license_server_ip']
};
this.uptime_popup_label_name = {
"sys_boot_time": "Uptime"
};
this.partition_popup_label_name = {
"sys_sw_ver_part0": "Software",
"sys_sw_buildno_part0":"Build #",
"sys_sw_label_part0":"Label",
"sys_sw_build_date_part0":"Build date",
"sys_sw_ver_part1": "Software",
"sys_sw_buildno_part1":"Build #",
"sys_sw_label_part1":"Label",
"sys_sw_build_date_part1":"Build date"
};
this.temperature_descr 		= [];
this.arr_temperature_descr 	= [];
this.fan_descr 				= {};
this.arr_fan_descr 			= [];
this.fan_count_max 			= {};
this.fan_count 				= 0;
this.fan_max 				= 0;
this.fan_thrs 				= {};
this.fan_low_thrs 			= 0;
this.fan_medium_thrs		= 0;
this.fan_high_thrs			= 0;
this.formatUptime = function (val) {
date_now = AQS.ai.currentUnixTime;
date_up 	= val;
seconds 	= Math.floor(date_up);
minutes = Math.floor(seconds/60);
hours = Math.floor(minutes/60);
days = Math.floor(hours/24);
hours = hours-(days*24);
minutes = minutes-(days*24*60)-(hours*60);
seconds = seconds-(days*24*60*60)-(hours*60*60)-(minutes*60);
return {"days": days, "hours": hours, "minutes": minutes, "seconds": seconds};
}
}
health_page.prototype.getControllerInfo = function (qname, data) {
var _ix = 0, datasrc = [];
for(var key in this.controller_info) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[_ix - 1]["datasrc"] = clone(data["datasrc"]);
datasrc[_ix - 1]["datasrc"]["query_type"] = "list";
datasrc[_ix - 1]["datasrc"]["device_type"] = key;
datasrc[_ix - 1]["datasrc"]["field_name"] = this.controller_info[key].join(" ");
datasrc[_ix - 1]["filter"] = data["filter"];
datasrc[_ix - 1]["name"] = data["name"] + "_" + _ix;
datasrc[_ix - 1]["qname"] = data["name"] + "_" + _ix;
datasrc[_ix - 1]["type"] = data["type"];
}
return datasrc;
};
health_page.prototype.mapControllerInfo = function(src, out_obj) {
this.controller_info_label_name = {
"sys_name": "Name",
"sys_mac_start": "MAC address start",
"sys_mac_end": "MAC address end",
"sys_boot_time": "Uptime",
"sys_sw_ver": "Software",
"sys_rom_ver": "ROM",
"sys_sw_ver_part0": "Partition 0",
"sys_sw_ver_part1": "Partition 1",
"country": "Country",
"deployment_mode": "Deployment",
"controller_ip_ipv4": "IP address",
"controller_ip_ipv6": "IPv6 Address",
"cbl_enabled_count": WebUtil.switchKeyword+"-based licenses",
"centralized_licensing_availability": "Centralized licensing",
"license_server_ip": "License server",
};
var out_modified = {},
src_name = src[0]["name"];
for (var key in out_obj) {
if (key.indexOf(src_name) != -1) {
if (!out_modified[src_name]) {
out_modified[src_name] = out_obj[key];
} else {
out_modified[src_name]["list_response"]["header"] = out_modified[src_name]["list_response"]["header"].concat(out_obj[key]["list_response"]["header"]);
out_modified[src_name]["list_response"]["row"][0] = out_modified[src_name]["list_response"]["row"][0].concat(out_obj[key]["list_response"]["row"][0]);
}
}
}
var aui = ArubaQuery.ui_svc;
var rslt = aui.mapOutput(src,out_modified)[0];
var sys_boot_time_pos = out_modified[src_name]["list_response"]["header"].indexOf("sys_boot_time");
var sys_boot_time = parseInt(out_modified[src_name]["list_response"]["row"][0][sys_boot_time_pos]);
var default_boot_pos = out_modified[src_name]["list_response"]["header"].indexOf("sys_default_part");
this.default_boot = parseInt(out_modified[src_name]["list_response"]["row"][0][default_boot_pos]);
var cbl_total_count_pos = out_modified[src_name]["list_response"]["header"].indexOf("cbl_total_count");
var cbl_total_count = out_modified[src_name]["list_response"]["row"][0][cbl_total_count_pos];
cbl_total_count = cbl_total_count?parseInt(cbl_total_count):0;
this._tmpl_system_time.value = AQS.ai.currentTimeString;
rslt.data.splice(6, 0, this._tmpl_system_time);
rslt.data[6].help_prop = ArubaUI.ahs.getHelp("system_timestamp", this._tmpl_system_time.device_type);
var field_name = "";
for (var n=0; n<rslt.data.length; n++) {
field_name = rslt.data[n].field_name;
if (this.controller_info_label_name[field_name]) {
rslt.data[n].label = this.controller_info_label_name[field_name];
if ( (field_name==="sys_sw_ver_part0" && this.default_boot==0) || (field_name==="sys_sw_ver_part1" && this.default_boot==1) ) {
rslt.data[n].label += " (default boot) ";
}
}
}
var value = "",
date_now,
date_up,
license_role = "";
for (var n=0; n<rslt.data.length; n++) {
field_name = rslt.data[n].field_name;
value = rslt.data[n].value;
if (field_name.match(/sys_boot_time/)) {
if (value) {
var formatted = this.formatUptime(sys_boot_time);
rslt.data[n].value = formatted.days + "d " + formatted.hours + "h " + formatted.minutes + "m " + formatted.seconds + "s";
rslt.data[n].data_type = "case_insensitive_string";
}
} else if (field_name.match(/sys_rom_ver/)){
if (value) {
if (/cpBoot (?:\d\.)*\d/gi.test(value) ) {
var cpboot_version = value.match(/cpBoot (?:\d\.)*\d/gi);
rslt.data[n].value = cpboot_version[0].replace(/cpBoot/i, "v");
}
}
} else if (field_name.match(/sys_sw_ver_part0|sys_sw_ver_part1/)) {
if (value) {
var pos = value.indexOf("(");
rslt.data[n].value = value.substring(0, pos);
}
} else if (field_name.match(/cbl_enabled_count/)) {
var cbl_enabled_count = rslt.data[n].value?parseInt(rslt.data[n].value):0;
rslt.data[n].value = cbl_enabled_count + " of " + cbl_total_count + " enabled";
} else if (field_name.match(/sys_default_part|cbl_total_count/)) {
rslt.data.splice(n, 1);
n--;
} else if (field_name.match(/license_role/)) {
license_role = rslt.data[n].value;
rslt.data.splice(n, 1);
n--;
} else if (field_name.match(/centralized_licensing_availability/)) {
if (!license_role.match(/License Server|Standby License Server/i)) {
rslt.data.splice(n,1);
n--;
}
} else if (field_name.match(/license_server_ip/)) {
if (license_role.match(/License Server|Standby License Server/i)) {
rslt.data.splice(n,1);
n--;
}
}
}
return rslt;
}
health_page.prototype.getPartitionInfo = function (qname, data) {
var datasrc = {}, _ix = 1;
datasrc = clone(this._tpl_src);
datasrc["datasrc"] = clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] = "list";
datasrc["filter"] = data["filter"];
datasrc["name"] = data["name"];
datasrc["qname"] = data["name"];
datasrc["type"] = data["type"];
return datasrc;
};
health_page.prototype.mapPartitionInfo = function(src, out_obj) {
var out_modified = {},
src_name = src[0]["name"], defaultPartitionText = parseInt(src[0].datasrc.partition) == this.default_boot;
for (var key in out_obj) {
if (key.indexOf(src_name) != -1) {
if (!out_modified[src_name]) {
out_modified[src_name] = out_obj[key];
}
}
}
var aui = ArubaQuery.ui_svc;
var rslt = aui.mapOutput(src,out_modified)[0];
var field_name = "";
for (var n=0; n<rslt.data.length; n++) {
field_name = rslt.data[n].field_name;
if (this.partition_popup_label_name[field_name]) {
rslt.data[n].label = this.partition_popup_label_name[field_name];
}
}
if(defaultPartitionText) {
rslt.container_title = "Partition "+this.default_boot+" (default boot)";
}
return rslt;
};
health_page.prototype.getUptimeInfo = function (qname, data) {
var datasrc = {}, _ix = 1;
datasrc 			= clone(this._tpl_src);
datasrc["datasrc"] 	= clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] = "list";
datasrc["filter"] 	= data["filter"];
datasrc["name"] 	= data["name"];
datasrc["type"] 	= data["type"];
return datasrc;
};
health_page.prototype.mapUptimeInfo = function(src, out_obj) {
var out_modified = {},
src_name = src[0]["name"];
for (var key in out_obj) {
if (key.indexOf(src_name) != -1) {
if (!out_modified[src_name]) {
out_modified[src_name] = out_obj[key];
}
}
}
var aui = ArubaQuery.ui_svc;
var rslt = aui.mapOutput(src,out_modified)[0];
var sys_boot_time_pos = out_modified[src_name]["list_response"]["header"].indexOf("sys_boot_time");
var sys_boot_time = parseInt(out_modified[src_name]["list_response"]["row"][0][sys_boot_time_pos]);
var field_name = "";
for (var n=0; n<rslt.data.length; n++) {
field_name = rslt.data[n].field_name;
if (this.uptime_popup_label_name[field_name]) {
rslt.data[n].label = this.uptime_popup_label_name[field_name];
}
}
var value = "",
date_now,
date_up;
for (var n=0; n<rslt.data.length; n++) {
field_name = rslt.data[n].field_name;
value = rslt.data[n].value;
if (field_name.match(/sys_boot_time/)) {
if (value) {
var formatted = this.formatUptime(sys_boot_time);
rslt.data[n].value = formatted.days + "days " + formatted.hours + "hours " + formatted.minutes + "minutes " + formatted.seconds + "seconds";
rslt.data[n].data_type = "case_insensitive_string";
}
}
}
return rslt;
};
health_page.prototype.getLicensesInfo = function (qname, data) {
var _ix = 0, datasrc = [];
datasrc 							= clone(this._tpl_src);
datasrc["datasrc"]                  = clone(data["datasrc"]);
datasrc["datasrc"]["query_type"]    = "list";
datasrc["filter"]                   = clone(data["filter"]);
datasrc["name"] 					= data["name"];
return datasrc;
};
health_page.prototype.mapLicensesInfo = function(src, out_obj) {
var name = src[0]["name"];
var last_contacted_ts         = (out_obj[name]["list_response"]["row"][0][1]==="")?0:out_obj[name]["list_response"]["row"][0][1];
var last_contacted_date       = WmsHelper.fmtIntlDate(last_contacted_ts, AQS.ai.time_t["offset_val"]);
var licenses_expiry_ts        = out_obj[name]["list_response"]["row"][0][0];
var licenses_expiry_days      = "";
var license_role			  = out_obj[name]["list_response"]["row"][0][2];
var dynamic_text			  = "";
if (licenses_expiry_ts!="") {
licenses_expiry_days = Math.round( parseInt(licenses_expiry_ts) / (60 * 60 * 24) );
}
if (license_role.match(/0|1/i)) {
if (licenses_expiry_ts) {
dynamic_text = "Licenses will expire in " + licenses_expiry_days + " days.";
}
if (last_contacted_date) {
dynamic_text += " License server last contacted " + last_contacted_date;
}
}
var result = {
name: src[0]['name'],
result: 'SUCCESS',
type: 'dynamic_text',
data_type: 'CASE_INSENSITIVE_STRING',
component_title: '',
label: '',
data: [
{
label: '',
color : "red",
value : dynamic_text,
no_wrap:true,
formatting: "",
data_css : "error_border_data",
left_click: {
ability: false,
},
}
]
};
return result;
};
health_page.prototype.getTemperatureInfo = function (qname, data) {
var datasrc 				= {},
_ix 					= 1,
all_temperature_descr 	= clone(data),
list_response			= [];
all_temperature_descr["name"]                     			= "all_temperature_descr";
all_temperature_descr["type"]                      			= "name_value_pair";
all_temperature_descr["no_component"]              			= true;
all_temperature_descr["datasrc"]["field_name"]     			= "temp_sensor_index temp_sensor_name";
all_temperature_descr["datasrc"]["device_type"]				= "hwmon_temp_sensor_descs";
all_temperature_descr["datasrc"]["query_type"]     			= "list";
this.temperature_descr 		= AQS.getSyncResultSet([all_temperature_descr]);
list_response 				= this.temperature_descr.data["all_temperature_descr"]["list_response"]["row"];
this.arr_temperature_descr	= [];
for (var i=list_response.length-1; i>=0; i--) {
this.arr_temperature_descr.push(list_response[i][1]);
}
datasrc 							= clone(this._tpl_src);
datasrc["datasrc"] 					= clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] 	= "list";
datasrc["filter"] 					= data["filter"];
datasrc["name"] 					= data["name"];
datasrc["type"] 					= data["type"];
return datasrc;
};
health_page.prototype.mapTemperatureInfo = function(src, out_obj) {
var name 				= src[0].name,
component_title 	= src[0].datasrc.disp_title_string,
temperature_data 	= [],
rslt_data 			= [];
var rslt = {
"component_title": component_title,
"data": [],
"data_type": "",
"name": name,
"result": "success",
"type": "name_value_pair",
};
temperature_data 	= (out_obj[name]["list_response"]["row"][0][0]).split(",");
for (var i=0; i<this.arr_temperature_descr.length; i++) {
rslt_data[i] 				= clone(this._tmpl_rslt);
rslt_data[i]["field_name"] 	= "field_name" + i;
rslt_data[i]["label"] 		= this.arr_temperature_descr[i];
rslt_data[i]["value"] 		= temperature_data[i];
rslt_data[i]["unit"]        = "C";
}
rslt.data = rslt_data;
return rslt;
};
health_page.prototype.getTemperatureGaugeInfo = function (qname, data) {
var datasrc 				= {},
all_temp_val 	= clone(data),
list_response			= [];
all_temp_val["name"]                     			= "all_temp_val";
all_temp_val["type"]                      			= "name_value_pair";
all_temp_val["no_component"]              			= true;
all_temp_val["datasrc"]["field_name"]     			= "temp_sensors_val";
all_temp_val["datasrc"]["device_type"]				= "hwmon_sensor_stats";
all_temp_val["datasrc"]["query_type"]     			= "list";
this.temp_val 		= AQS.getSyncResultSet([all_temp_val]);
list_response 		= this.temp_val.data["all_temp_val"]["list_response"]["row"];
this.arr_temp_val	= [];
for (var i=list_response.length-1; i>=0; i--) {
this.arr_temp_val.push(list_response[i][0].split(","));
}
datasrc 							= clone(this._tpl_src);
datasrc["datasrc"] 					= clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] 	= "list";
datasrc["filter"] 					= data["filter"];
datasrc["name"] 					= data["name"];
datasrc["type"] 					= data["type"];
return datasrc;
};
health_page.prototype.mapTemperatureGaugeInfo = function(src, out_obj) {
var aui = ArubaQuery.ui_svc;
return aui.mapOutput(src,out_obj)[0];
};
health_page.prototype.getFanInfo = function (qname, data) {
var datasrc 				= {},
_ix 					= 1,
all_fan_descr 			= clone(data),
all_count_max 			= clone(data),
list_response			= [];
all_count_max["name"]                     			= "all_fan_count_max";
all_count_max["type"]                      			= "name_value_pair";
all_count_max["no_component"]              			= true;
all_count_max["datasrc"]["field_name"]     			= "max_fan_sensors fan_high_thrs";
all_count_max["datasrc"]["device_type"]				= "hwmon_sensor_descs";
all_count_max["datasrc"]["query_type"]     			= "list";
this.fan_count_max 	= AQS.getSyncResultSet([all_count_max]);
this.fan_count 		= this.fan_count_max.data["all_fan_count_max"]["list_response"]["row"][0][0];
this.fan_max		= (this.fan_count_max.data["all_fan_count_max"]["list_response"]["row"][0][1]).split(",");
all_fan_descr["name"]                     			= "all_fan_descr";
all_fan_descr["type"]                      			= "name_value_pair";
all_fan_descr["no_component"]              			= true;
all_fan_descr["datasrc"]["field_name"]     			= "fan_sensor_index fan_sensor_name";
all_fan_descr["datasrc"]["device_type"]				= "hwmon_fan_sensor_descs";
all_fan_descr["datasrc"]["query_type"]     			= "list";
this.fan_descr 		= AQS.getSyncResultSet([all_fan_descr]);
list_response 		= this.fan_descr.data["all_fan_descr"]["list_response"]["row"];
this.arr_fan_descr	= [];
for (var i=list_response.length-1; i>=0; i--) {
this.arr_fan_descr.push(list_response[i][1]);
}
datasrc 							= clone(this._tpl_src);
datasrc["datasrc"] 					= clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] 	= "list";
datasrc["filter"] 					= data["filter"];
datasrc["name"] 					= data["name"];
datasrc["type"] 					= data["type"];
return datasrc;
};
health_page.prototype.mapFanInfo = function(src, out_obj) {
var name 				= src[0].name,
component_title 	= src[0].datasrc.disp_title_string,
fan_data 	= [],
rslt_data 			= [];
var rslt = {
"component_title": component_title,
"data": [],
"data_type": "",
"name": name,
"result": "success",
"type": "name_value_pair",
};
fan_data 	= (out_obj[name]["list_response"]["row"][0][0]).split(",");
for (var i=0; i<this.fan_count; i++) {
rslt_data[i] 				= clone(this._tmpl_rslt);
rslt_data[i]["field_name"] 	= "field_name" + i;
rslt_data[i]["label"] 		= this.arr_fan_descr[i];
rslt_data[i]["value"] 		= fan_data[i] + " rpm ("+this.fan_max[i]+"max)";
}
rslt.data = rslt_data;
return rslt;
};
health_page.prototype.getFanGuage = function (qname, data) {
var datasrc 				= {},
_ix 					= 1,
all_fan_thrs 			= clone(data);
all_fan_thrs["name"]                     			= "all_fan_thrs";
all_fan_thrs["type"]                      			= "name_value_pair";
all_fan_thrs["no_component"]              			= true;
all_fan_thrs["datasrc"]["field_name"]     			= "fan_low_thrs fan_medium_thrs fan_high_thrs";
all_fan_thrs["datasrc"]["device_type"]				= "hwmon_sensor_descs";
all_fan_thrs["datasrc"]["query_type"]     			= "list";
this.fan_thrs 			= AQS.getSyncResultSet([all_fan_thrs]);
this.fan_low_thrs 		= parseInt((this.fan_thrs.data["all_fan_thrs"]["list_response"]["row"][0][0]).split(",")[0]);
this.fan_medium_thrs	= parseInt((this.fan_thrs.data["all_fan_thrs"]["list_response"]["row"][0][1]).split(",")[0]);
this.fan_high_thrs		= parseInt((this.fan_thrs.data["all_fan_thrs"]["list_response"]["row"][0][2]).split(",")[0]);
datasrc 							= clone(this._tpl_src);
datasrc["datasrc"] 					= clone(data["datasrc"]);
datasrc["datasrc"]["query_type"] 	= "list";
datasrc["filter"] 					= data["filter"];
datasrc["name"] 					= data["name"];
datasrc["type"] 					= data["type"];
return datasrc;
};
health_page.prototype.mapFanGuage = function(src, out_obj) {
var name = src[0].name;
var aui = ArubaQuery.ui_svc;
var arr_fan_speed 	= (out_obj[name].list_response.row[0][0]).split(","),
fan_speed 		= parseInt(arr_fan_speed[0]);
fan_speed = ((fan_speed/this.fan_high_thrs)*100).toFixed(2);
out_obj[name].list_response.row[0][0] = fan_speed;
var rslt = aui.mapOutput(src,out_obj)[0];
var low 	= Math.floor((this.fan_low_thrs/this.fan_high_thrs) * 100),
medium 	= Math.floor((this.fan_medium_thrs/this.fan_high_thrs) * 100),
high 	= 100,
polt_bands = [{from: 0,to: low,color: 'green'},  {from: (low+1),to: medium,color: 'orange'}, {from: (medium+1),to: high,color: 'red'}];
rslt.chart_prop.y_axis.plotBands = polt_bands;
return rslt;
};
function web_content() {
this._tpl_src = {
"datasrc":{
"device_type":"",
"field_name":""
},
"filter":[],
"name":"",
"type":"link_table"
};
this._tmpl = {
"category":"",
"colid":0,
"color" : "default",
"data_type":"case_insensitive_string",
"display":"default",
"formatting":"",
"field_name":"",
"label":"",
"min_width":"",
"max_width":"",
"left_click":{
"ability":false,
"event_type":"",
"event_id":"",
"source_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
};
this._rslt = {
"name":"",
"result":"SUCCESS",
"type":"link_table",
"data_type":"",
"component_title":"",
"data":{
"columns":[],
"rows":[],
"total": false
}
};
this.wc_pc = 5;
this._dtmpl = {
"color" : "default",
"display" : "default",
"value":0,
"data_type":"unsigned_number",
"formatting":"",
"unit":"",
"category":"",
"left_click" : {
"ability": false,
"event_type":"",
"source_id":"",
"event_id": "",
"target_id": "",
},
"right_click" : {
"ability":false,
"trendable":false,
"distributable" : {
"ability" : false,
"dist_by" :[]
}
}
};
this._wc_fl = [];
this._wc_fl_agg = [];
this._wc_fl_0filter = [];
this._wc_fl_agg_0filter = [];
this._wc_fl_obj = [];
this._wc_fl_0filter_obj = [];
this.all_traffic_list = {};
this.all_traffic_total = 0;
this.hide_others = false;
}
web_content.prototype.getWebContPageTab = function(qname, data) {
data["filter"] = {"filter_list":[], "filter_prop":{"operator":"and"}};
var orig_data_request = clone(data),
all_traffic_request = clone(data);
all_traffic_request["name"] = qname;
all_traffic_request["datasrc"]["query_type"] = "list";
all_traffic_request["no_component"] = true;
delete all_traffic_request["datasrc"]["filters"];
this._all_traffic_list = AQS.getSyncResultSet([all_traffic_request]);
var header = this._all_traffic_list['data'][qname]['list_response']['header'];
var index = header.indexOf("fw_total_bytes");
this.all_traffic_total = parseInt(this._all_traffic_list['data'][qname]['list_response']['filtered_rows_aggregate'][index]);
orig_data_request["datasrc"]["query_type"] = "list";
AQS.setDataSrcFilters(orig_data_request, orig_data_request);
return orig_data_request;
}
web_content.prototype.mapWebContPageTab = function(src,out_obj) {
var header = out_obj['web_content_tab']['list_response']['header'];
var index = header.indexOf("fw_total_bytes");
var web_content_traffic = parseInt(out_obj['web_content_tab']['list_response']['filtered_rows_aggregate'][index]);
var other_traffic = this.all_traffic_total - web_content_traffic;
var web_traffic_percent = Math.round((100 * web_content_traffic) / this.all_traffic_total);
if (this.all_traffic_total==0) {
web_traffic_percent = 0;
}
var data_map = [
{
name: "apprf_tab",
value: this.all_traffic_total==0 ? 100 : this.all_traffic_total,
color: "wc_gray",
x: "AppRF"
},
{
name: "web_content_tab",
value: web_content_traffic,
color: "wc_blue",
x: "Web Content"
},
{
name: "web_content_tab",
value: other_traffic==0 ? 100 : other_traffic,
color: "wc_gray",
x: "Other Traffic"
},
{
name: "fw_traffic_map_tab",
value: 100,
color: "wc_gray",
x: "Traffic Map"
},
{
name: "fw_threats_tab",
value: 100,
color: "wc_gray",
x: "Threats"
}
];
var result =
{
name:'tab_traffic',
result:'SUCCESS',
type:'pageTabs',
data_type:'',
component_title:'',
data: [
{
"name":data_map[0]["name"],
"result":"success",
"type":"2d_pie_simple",
"data_type":"",
"component_title":"",
"data" : {
"dataset":[
{
"value":data_map[0]["value"],
"color":data_map[0]["color"],
"x":data_map[0]["x"]
}
],
tab_label : "AppRF"
},
chart_prop:{}
},
{
"name":data_map[1]["name"],
"result":"success",
"type":"2d_pie_simple",
"data_type":"",
"component_title":"",
"data":{
"dataset":[
{
"value":data_map[1]["value"],
"color":data_map[1]["color"],
"x":data_map[1]["x"]
},
{
"value":data_map[2]["value"],
"color":data_map[2]["color"],
"x":data_map[2]["x"]
}
],
tab_label : (web_traffic_percent>0) ? "Web Content (" + web_traffic_percent + " % of all traffic)" : "Web Content"
},
chart_prop:{}
},
{
"name":data_map[3]["name"],
"result":"success",
"type":"2d_pie_simple",
"data_type":"",
"component_title":"",
"data":{
"dataset":[
{
"value":data_map[3]["value"],
"color":data_map[3]["color"],
"x":data_map[3]["x"]
}
],
tab_label : "Traffic Map"
},
chart_prop:{}
},
{
"name":data_map[4]["name"],
"result":"success",
"type":"2d_pie_simple",
"data_type":"",
"component_title":"",
"data":{
"dataset":[
{
"value":data_map[4]["value"],
"color":data_map[4]["color"],
"x":data_map[4]["x"]
}
],
tab_label : "Threats"
},
chart_prop:{}
}
]
};
return result;
}
web_content.prototype.getWebContWebCategoryName = function(qname, data) {
request_data = clone(data);
if(!this._wc_fl.length || parseInt(request_data["datasrc"]["filter_web_cat_index"]) == 0 || request_data["datasrc"]["request_web_cat"]) {
var web_cat_query_data = clone(request_data);
web_cat_query_data["name"] = "bottom_webcnt_cat";
web_cat_query_data["datasrc"]["query_type"] = "list";
web_cat_query_data["datasrc"]["group_by"] = request_data["datasrc"]["dependent_data"];
web_cat_query_data["no_component"] = true;
web_cat_query_data["type"] = "tree_chart";
var category_filter = web_cat_query_data["datasrc"]["category_filter"];
if (category_filter !== "default") {
this.wc_pc = (category_filter==="top9")?AQS.webcnt_pagination['top_9']:AQS.webcnt_pagination['top_6'];
web_cat_query_data["datasrc"]["pagination_count"] = this.wc_pc;
}
this.hide_others = false;
for(var i=0; i< web_cat_query_data["filter"]["filter_list"].length; i++) {
var filter = web_cat_query_data["filter"]["filter_list"][i];
if (!(filter.name == "fw_web_cc_rep" || filter.name == "fw_denied_session") && !filter.apply_filter_to_containers) {
web_cat_query_data["filter"]["filter_list"].splice(i,1);
i--;
}
if(filter.apply_filter_to_containers && filter.name == "web_cc_cat") {
this.hide_others = true;
}
}
_wc_list = AQS.getSyncResultSet([web_cat_query_data]);
this._wc_fl = clone(_wc_list["data"]["bottom_webcnt_cat"]["list_response"]["row"]);
this._wc_fl_agg = clone(_wc_list["data"]["bottom_webcnt_cat"]["list_response"]["filtered_rows_aggregate"]);
this._wc_fl_obj = {};
if (category_filter==="default") {
for(var i=0; i < this._wc_fl.length; i++) {
if (AQS.webcnt_default_categories.indexOf(this._wc_fl[i][0]) >= 0) {
value=this._wc_fl[i];
this._wc_fl_obj[value[0]] = value[1];
} else {
this._wc_fl.splice(i,1);
i--;
}
}
var tmp_wc_fl = [];
for (var i=0; i<AQS.webcnt_default_categories.length; i++) {
var key = AQS.webcnt_default_categories[i];
if (this._wc_fl_obj[key]) {
tmp_wc_fl.push([key, this._wc_fl_obj[key]]);
} else {
tmp_wc_fl.push([key, "0"]);
}
}
this._wc_fl = tmp_wc_fl;
} else {
for(var i=0; i < this._wc_fl.length; i++) {
value=this._wc_fl[i];
this._wc_fl_obj[value[0]] = value[1];
}
}
if(web_cat_query_data["filter"]["filter_list"].length >= 2) {
web_cat_query_data["datasrc"]["pagination_count"] = 1;
web_cat_query_data["filter"]["filter_list"] = [{name:"fw_web_cc_rep", operator: "not_equals", value: "0"}]
_wc_list = AQS.getSyncResultSet([web_cat_query_data]);
this._wc_fl_agg_0filter = clone(_wc_list["data"]["bottom_webcnt_cat"]["list_response"]["filtered_rows_aggregate"]);
}
}
if(parseInt(request_data["datasrc"]["filter_web_cat_index"]) == 0 || request_data["datasrc"]["request_web_cat"]) {
request_data["datasrc"]["query_type"] = "list";
request_data["datasrc"]["pagination_count"] = 1;
request_data["datasrc"]["group_by"] = request_data["datasrc"]["dependent_data"];
request_data["type"] = "tree_chart";
return request_data;
}
return qname;
};
web_content.prototype.getWebContUrlPrefix = function(qname, data)
{
request_data = clone(data);
request_data["datasrc"]["query_type"] = "list";
if(!request_data["filter"]) {
request_data["filter"] = {
"filter_prop":{
"operator":"and"
},
"filter_list":[
]
};
}
for(var i=0; i < request_data["filter"]["filter_list"].length; i++) {
if(request_data["filter"]["filter_list"][i].name == "web_cc_cat" ){
request_data["filter"]["filter_list"].splice(i,1);
i--;
}
}
var fi = request_data["datasrc"]["filter_web_cat_index"];
if (fi==="Others") {
if (this.hide_others===true) {
return qname;
} else {
for(var i=0; i < this._wc_fl.length; i++) {
var web_cat_filter = {
"name":"web_cc_cat",
"value":this._wc_fl[i][0],
"operator":"not_equals"
};
request_data["filter"]["filter_list"].push(web_cat_filter);
}
}
} else {
if(this._wc_fl[request_data["datasrc"]["filter_web_cat_index"]]) {
if (this._wc_fl[request_data["datasrc"]["filter_web_cat_index"]][1]==="0") {
return qname;
} else {
var web_cat_filter = {
"name":"web_cc_cat",
"value":this._wc_fl[request_data["datasrc"]["filter_web_cat_index"]][0],
"operator":"equals"
};
request_data["filter"]["filter_list"].push(web_cat_filter);
}
} else {
return qname;
}
}
return request_data;
}
web_content.prototype.getWebContBottomTitle = function(qname, data) {
return qname;
};
web_content.prototype.getWebContPercentageBar = function(qname, data) {
return qname;
};
web_content.prototype.mapWebContUrlPrefix = function(src,out_obj)
{
if(!out_obj[src[0]["name"]]) {
out_obj[src[0]["name"]] = {"qname":src[0]["name"],"type":"list","result":"success","list_response":{"header":["web_cc_cat","fw_total_bytes"],"row":[],"total_rows_aggregate":[],"filtered_rows_aggregate":[],"total_row_count":"10"}};
}
var aui = ArubaQuery.ui_svc;
return aui.mapOutput(src,out_obj)[0];
}
web_content.prototype.mapWebContWebCategoryName = function(src, out_obj) {
var fi = src[0]["datasrc"]["filter_web_cat_index"];
var category_filter = src[0]["datasrc"]["category_filter"];
var text_value = this._wc_fl[fi] ? this._wc_fl[fi][0] : "";
text_value = (fi == "Others") ? "Others" : text_value;
if (fi == "Others" && this.hide_others===true) {
text_value = "";
}
var left_click_ability = true;
if (fi === "Others" || (this._wc_fl[fi] && this._wc_fl[fi][1]=="0")) {
left_click_ability = false;
}
var result = {
name: src[0]['name'],
result: 'SUCCESS',
type: 'name_value_pair',
data_type: 'CASE_INSENSITIVE_STRING',
component_title: '',
label: '',
data: [
{
label: '',
value : text_value,
formatting: "",
left_click:{
ability:left_click_ability,
event_type:'openPopup',
target_id:'webcontent_popup',
centerScreen:true,
}
}
]
};
if (src[0]["filter"]) {
result.data[0].filter = src[0]["filter"];
result.filter = src[0]["filter"];
}
var ns_f = -1, s_f = -1;
for(var i=0; i < result.filter.filter_list.length; i++) {
if(result.filter.filter_list[i].name == "fw_web_cc_rep" && parseInt(result.filter.filter_list[i].value) == 0) {
ns_f = i;
} else if (result.filter.filter_list[i].name == "fw_web_cc_rep" && parseInt(result.filter.filter_list[i].value) == 1) {
if(ns_f > -1 || s_f > -1) {
result.filter.filter_list.splice(i,1);
i--;
}
s_f = i;
} else if(result.filter.filter_list[i].name == "web_cc_cat") {
result.filter.filter_list.splice(i,1);
i--;
}
}
var cat_filter = {name:"web_cc_cat", operator : "equals", value : text_value, breadcrumbs_pos:0, disp_string: text_value};
result.filter.filter_list.push(clone(cat_filter));
return result;
}
web_content.prototype.mapWebContBottomTitle = function(src, out_obj) {
var result = {
name: src[0]['name'],
result: 'SUCCESS',
type: 'dynamic_text',
data_type: 'CASE_INSENSITIVE_STRING',
component_title: '',
label: '',
data: [
{
label: '',
value : "Web Sites for Top Categories",
formatting: "",
left_click: {
ability: false,
},
}
]
};
return result;
}
web_content.prototype.mapWebContPercentageBar = function(src, out_obj) {
var fi = src[0]["datasrc"]["filter_web_cat_index"];
var pcb_val = (this._wc_fl[fi] && this._wc_fl[fi][1]!=="0") ? ((this._wc_fl[fi][1] / this._wc_fl_agg_0filter[1]) * 100).toFixed(2) + "%" : "";
if (fi == "Others"){
if(this.hide_others===true) {
text_value = "";
} else {
var top_8_sum = 0;
for(var i=0; i< this._wc_fl.length; i++) {
top_8_sum += parseInt(this._wc_fl[i][1]);
}
if(this._wc_fl_agg_0filter[1] - top_8_sum > 0)
pcb_val = (((this._wc_fl_agg_0filter[1] - top_8_sum) / this._wc_fl_agg_0filter[1]) * 100).toFixed(2)+"%";
}
}
var result = {
name: src[0]['name'],
result: 'SUCCESS',
type: 'name_value_pair',
data_type: 'CASE_INSENSITIVE_STRING',
component_title: '',
label: '',
data: [
{
label: '',
value : pcb_val,
formatting: "",
left_click: {
ability: false,
},
color:"default",
}
]
};
return result;
}
web_content.prototype.getWebContThreatsList = function(qname, data) {
var orig_data_request   = clone(data);
orig_data_request["datasrc"]["query_type"]  = "list";
orig_data_request["qname"]                  = qname;
orig_data_request["name"]                   = qname + '_' + 0;
return orig_data_request;
}
web_content.prototype.mapWebContThreatsList = function(src, out_obj) {
var aui = ArubaQuery.ui_svc;
var mapOutputResult = aui.mapOutput(src,out_obj);
var result = mapOutputResult[0];
if (result.data.columns.fw_ip_rep_thrt_desc) {
result.data.columns.fw_ip_rep_thrt_desc.label = "Type";
}
return result;
}
web_content.prototype.getWebContThreatsDistByCountry = function(qname, data) {
var orig_data_request   = clone(data);
orig_data_request["datasrc"]["query_type"]          = "list";
orig_data_request["datasrc"]["filters"]["filter"]   = clone(data["filter"]["filter_list"]);
orig_data_request["filter"]["filter_list"]          = clone(data["datasrc"]["filters"]["filter"]);
orig_data_request["qname"]     = qname;
orig_data_request["name"]      = qname + '_' + 0;
return orig_data_request;
}
web_content.prototype.mapWebContThreatsDistByCountry = function(src, out_obj) {
var ipReputationGeoLocationDatasrc                      = src[0].name,
ipReputationGeoLocationDatasrcFilters               = src[0].datasrc.filters,
ipReputationGeoLocationHeader                       = out_obj[ipReputationGeoLocationDatasrc].list_response.header,
ipReputationGeoLocationRow                          = out_obj[ipReputationGeoLocationDatasrc].list_response.row,
ipReputationGeoLocation_ip_geo_desc_header          = ipReputationGeoLocationHeader.indexOf("fw_ip_geo_ctry_desc"),
ipReputationGeoLocation_ip_rep_thrt_desc_header     = ipReputationGeoLocationHeader.indexOf("fw_ip_rep_thrt_desc"),
ipReputationGeoLocation_session_count_header        = ipReputationGeoLocationHeader.indexOf("fw_session_count"),
ipReputationGeoLocationNewHeader                    = ["fw_ip_geo_ctry_desc", "fw_session_count"],
ipReputationGeoLocationNewRow                       = [],
ipReputationGeoLocationAppliedThreatFilter          = null;
var threatsDistByCountryMap = {};
if (ipReputationGeoLocationDatasrcFilters && ipReputationGeoLocationDatasrcFilters.filter) {
for (var filterIndex=0; filterIndex<ipReputationGeoLocationDatasrcFilters.filter.length; filterIndex++) {
if (ipReputationGeoLocationDatasrcFilters.filter[filterIndex].isDrillDown &&
ipReputationGeoLocationDatasrcFilters.filter[filterIndex].name === "fw_ip_rep_thrt_desc" &&
ipReputationGeoLocationDatasrcFilters.filter[filterIndex].operator === "equals")
{
ipReputationGeoLocationAppliedThreatFilter = ipReputationGeoLocationDatasrcFilters.filter[filterIndex].value;
}
}
}
for (var rowIndex=0; rowIndex<ipReputationGeoLocationRow.length; rowIndex++) {
var countryDesc = ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_ip_geo_desc_header];
var sessionCount = parseInt(ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_session_count_header], 10);
var threatTypeDesc = ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_ip_rep_thrt_desc_header];
if (threatsDistByCountryMap[countryDesc] === undefined){
threatsDistByCountryMap[countryDesc] = {};
}
if (ipReputationGeoLocationAppliedThreatFilter === null || ipReputationGeoLocationAppliedThreatFilter === threatTypeDesc) {
if (threatsDistByCountryMap[countryDesc][threatTypeDesc]) {
threatsDistByCountryMap[countryDesc][threatTypeDesc] += sessionCount;
} else {
threatsDistByCountryMap[countryDesc][threatTypeDesc] = sessionCount;
}
}
}
for (var countryDesc in threatsDistByCountryMap) {
var threatCount = 0;
for (var threat in threatsDistByCountryMap[countryDesc]) {
threatCount += threatsDistByCountryMap[countryDesc][threat];
}
ipReputationGeoLocationNewRow.push([countryDesc, threatCount]);
}
out_obj[ipReputationGeoLocationDatasrc].list_response.header            = ipReputationGeoLocationNewHeader;
out_obj[ipReputationGeoLocationDatasrc].list_response.row               = ipReputationGeoLocationNewRow;
out_obj[ipReputationGeoLocationDatasrc].list_response.total_row_count   = ipReputationGeoLocationNewRow.length;
src[0].datasrc.field_name = "fw_session_count";
src[0].datasrc.group_by = "fw_ip_geo_ctry_desc";
var aui = ArubaQuery.ui_svc;
var mapOutputResult = aui.mapOutput(src,out_obj);
var rslt = mapOutputResult[0];
return rslt;
}
web_content.prototype.getWebContThreatsDistByType = function(qname, data) {
var orig_data_request   = clone(data);
orig_data_request["datasrc"]["query_type"]  = "list";
orig_data_request["qname"]                  = qname;
orig_data_request["name"]                   = qname + '_' + 0;
return orig_data_request;
}
web_content.prototype.mapWebContThreatsDistByType = function(src, out_obj) {
var ipReputationGeoLocationDatasrc                      = src[0].name,
ipReputationGeoLocationHeader                       = out_obj[ipReputationGeoLocationDatasrc].list_response.header,
ipReputationGeoLocationRow                          = out_obj[ipReputationGeoLocationDatasrc].list_response.row,
ipReputationGeoLocation_ip_geo_ctry_desc_header     = ipReputationGeoLocationHeader.indexOf("fw_ip_geo_ctry_desc"),
ipReputationGeoLocation_ip_rep_thrt_desc_header     = ipReputationGeoLocationHeader.indexOf("fw_ip_rep_thrt_desc"),
ipReputationGeoLocation_session_count_header        = ipReputationGeoLocationHeader.indexOf("fw_session_count"),
ipReputationGeoLocationNewHeader                    = ["fw_ip_rep_thrt_desc", "fw_session_count"],
ipReputationGeoLocationNewRow                       = [];
var threatsDistByTypeMap = {};
for (var rowIndex=0; rowIndex<ipReputationGeoLocationRow.length; rowIndex++) {
var countryDesc = ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_ip_geo_ctry_desc_header];
var sessionCount = parseInt(ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_session_count_header], 10);
var threatTypeName = ipReputationGeoLocationRow[rowIndex][ipReputationGeoLocation_ip_rep_thrt_desc_header];
if (threatsDistByTypeMap[threatTypeName] === undefined){
threatsDistByTypeMap[threatTypeName] = {};
}
if (threatsDistByTypeMap[threatTypeName][countryDesc]) {
threatsDistByTypeMap[threatTypeName][countryDesc] += sessionCount;
} else {
threatsDistByTypeMap[threatTypeName][countryDesc] = sessionCount;
}
}
for (var threatType in threatsDistByTypeMap) {
var threatCount = 0;
for (var countryDesc in threatsDistByTypeMap[threatType]) {
threatCount += threatsDistByTypeMap[threatType][countryDesc];
}
ipReputationGeoLocationNewRow.push([threatType, threatCount]);
}
out_obj[ipReputationGeoLocationDatasrc].list_response.header            = ipReputationGeoLocationNewHeader;
out_obj[ipReputationGeoLocationDatasrc].list_response.row               = ipReputationGeoLocationNewRow;
out_obj[ipReputationGeoLocationDatasrc].list_response.total_row_count   = ipReputationGeoLocationNewRow.length;
src[0].datasrc.field_name = "fw_session_count";
src[0].datasrc.group_by = "fw_ip_rep_thrt_desc";
var aui = ArubaQuery.ui_svc;
var mapOutputResult = aui.mapOutput(src,out_obj);
var rslt = mapOutputResult[0];
return rslt;
}
web_content.prototype.getWebContThreatsDistLink = function(qname, data) {
var orig_data_request   = clone(data);
orig_data_request["datasrc"]["query_type"]  = "list";
orig_data_request["qname"]                  = qname;
orig_data_request['name']                   = qname;
return orig_data_request;
}
web_content.prototype.mapWebContThreatsDistLink = function(src, out_obj) {
var result = {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value:'details_for_apprf',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'fw_porfidio_threats_list'
},
right_click:{
ability:true,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
};
return result;
}
function ucc_summary() {
this._tpl_src = {
"datasrc":{
"device_type":"",
"field_name":""
},
"filter":[],
"name":"",
"type":"link_table"
};
this._tmpl = {
"category":"",
"colid":0,
"color" : "default",
"data_type":"case_insensitive_string",
"display":"default",
"formatting":"",
"field_name":"",
"label":"",
"min_width":"",
"max_width":"",
"left_click":{
"ability":false,
"event_type":"",
"event_id":"",
"source_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
};
this._rslt = {
"name":"",
"result":"SUCCESS",
"type":"link_table",
"data_type":"",
"component_title":"",
"data":{
"columns":[],
"rows":[],
"total": false
}
};
this._dtmpl = {
"color" : "default",
"display" : "default",
"value":0,
"data_type":"unsigned_number",
"formatting":"",
"unit":"",
"category":"",
"left_click" : {
"ability": false,
"event_type":"",
"source_id":"",
"event_id": "",
"target_id": "",
},
"right_click" : {
"ability":false,
"trendable":false,
"distributable" : {
"ability" : false,
"dist_by" :[]
}
}
};
}
ucc_summary.prototype.getUccAllLink = function(qname, data) {
return qname;
};
ucc_summary.prototype.getUccAllLinkPopup = function(qname, data) {
return qname;
};
ucc_summary.prototype.getUccCallQualityTable = function(qname, data) {
var idx=0, _ix=0, i=0, datasrc=[];
var _device_type    = "ucc_session_record";
var _filters  = {
"field_name":data.datasrc.loop_filter_field,
"value":[3,2,1,0],
"operator":"equals"
};
for(var _i = 0; _i < _filters["value"].length; _i++) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = data["datasrc"]["device_type"];
datasrc[(_ix-1)]["datasrc"]["field_name"]  = data["datasrc"]["field_name"];
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["datasrc"]["custom_group_by"]  = true;
datasrc[(_ix-1)]["datasrc"]["group_by"] = "client_dev_type";
datasrc[(_ix-1)]["name"]   = qname+"_"+_i;
datasrc[(_ix-1)]["qname"]  = qname+"_"+_i;
datasrc[(_ix-1)]["custom"] = true;
datasrc[(_ix-1)]["filter"] = {"filter_list":[
{
"name":_filters.field_name,
"dtype": _device_type,
"value" : _filters.value[_i],
"operator" : _filters.operator
}
]};
if (data.filter && data.filter.filter_list) {
datasrc[(_ix-1)]["filter"]["filter_list"] = datasrc[(_ix-1)]["filter"]["filter_list"].concat(data.filter.filter_list);
}
datasrc[(_ix-1)]["datasrc"]["group_by_agg"] = {"fields":[
{
"field_name":"cdr_id",
"agg_val": "count",
},
{
"field_name":"client_dev_type",
"agg_val": "none",
}
]};
}
return datasrc;
};
ucc_summary.prototype.getUccDeviceTable = function(qname, data) {
var idx=0, _ix=0, i=0, datasrc=[], aui = ArubaQuery.ui_svc
var last1Hr = 1 * 60 * 60;
var last6Hr = 6 * 60 * 60;
var _device_type = "ucc_session_record";
var _filters = {
"field_name":"start_time",
"value":[last1Hr, last6Hr],
"operator":"less_than"
};
var _filters_call_state = {
"field_name": "call_state",
"value": [106, 107],
"operator": "equals"
};
for(var _i = 0; _i < _filters["value"].length; _i++) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = data["datasrc"]["device_type"];
datasrc[(_ix-1)]["datasrc"]["field_name"]  = data["datasrc"]["field_name"];
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["datasrc"]["custom_group_by"]  = true;
datasrc[(_ix-1)]["datasrc"]["group_by"] = "client_dev_type";
datasrc[(_ix-1)]["name"]   = qname+"_"+_i;
datasrc[(_ix-1)]["qname"]  = qname+"_"+_i;
datasrc[(_ix-1)]["custom"] = true;
datasrc[(_ix-1)]["filter"] = {"filter_list":[
{
"name": _filters.field_name,
"dtype": _device_type,
"value" : _filters.value[_i],
"operator" : _filters.operator
},
{
"name": _filters_call_state.field_name,
"dtype": _device_type,
"value" : _filters_call_state.value[0],
"operator": _filters_call_state.operator
},
{
"name": _filters_call_state.field_name,
"dtype": _device_type,
"value" : _filters_call_state.value[1],
"operator": _filters_call_state.operator
}
],
"filter_prop" : {
"operator" : "or"
}};
datasrc[(_ix-1)]["datasrc"]["group_by_agg"] = {"fields":[
{
"field_name":"cdr_id",
"agg_val": "count",
},
{
"field_name":"client_dev_type",
"agg_val": "none",
}
]};
}
return datasrc;
};
ucc_summary.prototype.getUccClientHealth = function(qname, data) {
var _ix = 0, datasrc = [];
var inc = 500;
var loop = 2;
var model = WebUtil.getSwitchModel();
for(var i=0; i < loop; i++) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[_ix -1]["datasrc"]  = clone(data["datasrc"]);
datasrc[_ix -1]["datasrc"]["query_type"] = "list";
datasrc[_ix -1]["filter"] = data["filter"];
datasrc[_ix -1]["name"]     = data["name"]+"_"+i;
datasrc[_ix -1]["qname"]    = data["name"]+"_"+i;
datasrc[_ix -1]["type"]    = data["type"];
datasrc[_ix -1]["pagination"] = {"start_row_index":(inc * i)+1 < inc ? 0 : (inc * i) + 1, "num_rows":(inc * (i+1))};
}
return datasrc;
}
ucc_summary.prototype.mapUccClientHealth = function(src, out_obj) {
var out_modified = {};
for(key in out_obj) {
if(key.indexOf(src[0]["name"]) != -1) {
if(!out_modified[src[0]["name"]]) {
out_modified[src[0]["name"]] = out_obj[key];
} else {
out_modified[src[0]["name"]]["list_response"]["row"] = out_modified[src[0]["name"]]["list_response"]["row"].concat(out_obj[key]["list_response"]["row"]);
}
}
}
return AQS.ai.mapOutput(src, out_modified)[0];
}
ucc_summary.prototype.mapUccAllLinkPopup = function(src, out_obj) {
var src_index = src.length - 1;
result = {
name:src[src_index]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: src[src_index]['datasrc']['link_text'],
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type: src[src_index]["datasrc"]["left_click"]["event_type"],
target_id: src[src_index]["datasrc"]["left_click"]["basename"],
},
filter:{
}
}
]
}
if(src[src_index]["datasrc"]["left_click"]["centerScreen"]) {
result.data[0].left_click.centerScreen = src[src_index]["datasrc"]["left_click"]["centerScreen"];
}
return result;
};
ucc_summary.prototype.mapUccAllLink = function(src, out_obj) {
var src_index = 0;
return {
name:src[src_index]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: src[src_index]['datasrc']['link_text'],
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type: src[src_index]["datasrc"]["left_click"]["event_type"],
target_id: src[src_index]["datasrc"]["left_click"]["basename"],
},
filter:{
filter_list: [
{
name:src[src_index]["datasrc"]["left_click"]["sort_by"],
sort_by:src[src_index]["datasrc"]["left_click"]["sort_order"]
}
],
filter_prop : {operator : "or"}
}
}
]
}
};
ucc_summary.prototype.mapUccEmptyLink = function(src, out_obj) {
var src_index = 0;
return {
name:src[src_index]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: src[src_index]['datasrc']['link_text'],
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type: src[src_index]["datasrc"]["left_click"]["event_type"],
target_id: src[src_index]["datasrc"]["left_click"]["basename"],
},
filter:{
filter_list: [
],
filter_prop : {operator : "or"}
}
}
]
}
};
ucc_summary.prototype.mapUccCallQualityTable = function(src, out_obj) {
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str   = [""];
var lbl_field  = ["empty"];
var _device_type = src[0]["datasrc"]["device_type"];
var _columns = [
{'label':' ', 'field_name':'',  'width':'23', 'key':'empty', 'data_type':'case_insensitive_string', "type" : "header","color":"" },
{'field_name':'', 'width':'18', 'key':'col1', 'data_type':'unsigned_number', "type" : "data"  },
{'field_name':'', 'width':'18', 'key':'col2', 'data_type':'unsigned_number', "type" : "data"  },
{'field_name':'', 'width':'18', 'key':'col4', 'data_type':'unsigned_number', "type" : "data"  },
{'field_name':'', 'width':'18', 'key':'col5', 'data_type':'unsigned_number', "type" : "data"  }
];
var _ui_prop = ArubaUI.getUiProperty("ucc_quality", _device_type);
var _contName = "cont_ucc_call_quality_table";
var data_ix    = [];
var data = {
"filtered_rows_aggregate" : [],
"header" : [],
"device_type":[],
"row" : [],
"total_row_count" : 0,
"total_rows_aggregate" : [],
"target_base_name" : ""
};
var header = new Array();
var device_type = new Array();
for(var j=0; j< _columns.length; j++) {
if(_columns[j]["key"] == "empty") {
header.push("");
device_type.push("");
} else {
header.push("ucc_quality");
device_type.push("ucc_session_record");
}
}
var i=0;
for(var j=_columns.length-1; j>0 ; j--) {
_columns[j]["label"] = _ui_prop["field_list"]["enum_details"][i]["display_string"];
if(_ui_prop["field_list"]["enum_details"][i]["identifier"] == "poor")
_columns[j]["color"] = "ucc_red_text";
i++;
}
var i=0;
var row_data = {};
for(_key in out_obj) {
var list_response = out_obj[_key]["list_response"];
var ucc_cdr_id_header = (out_obj[_key]["list_response"]["header"]).indexOf("cdr_id");
var ucc_quality_header = (out_obj[_key]["list_response"]["header"]).indexOf("ucc_quality");
var ucc_client_dev_type_header = (out_obj[_key]["list_response"]["header"]).indexOf("client_dev_type");
for(var j=0; j<list_response.row.length; j++) {
var row = list_response.row[j];
if(disp_str.indexOf(row[ucc_client_dev_type_header]) == -1) {
disp_str.push(row[ucc_client_dev_type_header]);
row_data[row[ucc_client_dev_type_header]] = new Array();
data.header.push(clone(header));
data.device_type.push(clone(device_type));
}
row_data[row[ucc_client_dev_type_header]][i] = row[0];
}
data.header.push(header);
data.device_type.push(device_type);
i++;
}
for(var i=1; i< disp_str.length; i++) {
for(j=0; j< _columns.length -1; j++) {
if(isNaN(row_data[disp_str[i]][j])) {
row_data[disp_str[i]][j] = 0;
}
}
data.row.push(row_data[disp_str[i]]);
}
data.total_row_count = disp_str.length - 1;
data.filter = [];
var obj = {
"data" : data,
"device_type" : "ucc_session_record",
"title" : "",
"title_position":"top",
"disp_str":disp_str,
"lbl_str":lbl_field,
"columns": _columns
}
_rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
};
ucc_summary.prototype.mapUccDeviceTable = function(src, out_obj) {
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str   = [""];
var lbl_field  = ["empty"];
var _columns = [
{'label':' ', 'field_name':'',  'width':'23', 'key':'empty', 'data_type':'case_insensitive_string', "type" : "header" },
{'label':'Last Hr', 'field_name':'', 'width':'18', 'key':'col1', 'data_type':'unsigned_number', "type" : "data" },
{'label':'Last 6 Hrs', 'field_name':'', 'width':'18', 'key':'col2', 'data_type':'unsigned_number', "type" : "data" },
];
var _contName = "cont_ucc_device_table";
var data_ix    = [];
var data = {
"filtered_rows_aggregate" : [],
"header" : [],
"device_type":[],
"row" : [],
"total_row_count" : 0,
"total_rows_aggregate" : [],
"target_base_name" : ""
};
var header = new Array();
var device_type = new Array();
for(var j=0; j< _columns.length; j++) {
if(_columns[j]["key"] == "empty") {
header.push("");
device_type.push("");
} else {
header.push("client_dev_type");
device_type.push("ucc_session_record");
}
}
var i=0;
var row_data = {};
for(_key in out_obj) {
var list_response = out_obj[_key]["list_response"];
var ucc_cdr_id_header = (out_obj[_key]["list_response"]["header"]).indexOf("cdr_id");
var ucc_client_dev_type_header = (out_obj[_key]["list_response"]["header"]).indexOf("client_dev_type");
for(var j=0; j<list_response.row.length; j++) {
var row = list_response.row[j];
if(disp_str.indexOf(row[ucc_client_dev_type_header]) == -1) {
disp_str.push(row[ucc_client_dev_type_header]);
row_data[row[ucc_client_dev_type_header]] = new Array();
data.header.push(clone(header));
data.device_type.push(clone(device_type));
}
row_data[row[ucc_client_dev_type_header]][i] = row[0];
}
i++;
}
for(var i=1; i< disp_str.length; i++) {
for(j=0; j< _columns.length -1; j++) {
if(isNaN(row_data[disp_str[i]][j])) {
row_data[disp_str[i]][j] = 0;
}
}
data.row.push(row_data[disp_str[i]]);
}
data.total_row_count = disp_str.length - 1;
data.filter = [];
var obj = {
"data" : data,
"device_type" : "ucc_session_record",
"title" : "",
"title_position":"top",
"disp_str":disp_str,
"lbl_str":lbl_field,
"columns": _columns
}
_rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
};
ucc_summary.prototype.mapListQueryToLinkTable = function(src, obj) {
var _ix = 0, _rix = 0, _key = "", aui = ArubaQuery.ui_svc;
var _disp_str = obj["disp_str"], _lbl_str = obj["lbl_str"];
var _columns = obj["columns"];
var _rowfilter = obj["rowfilter"];
var _data = obj["data"];
var _data_header = _data["header"], _data_rows = _data["row"];
var _rslt = clone(this._rslt);
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
_rslt.name = src[0].name;
_rslt["data"]["total"] = true;
var _lix = 0, _device_type = src[0]["datasrc"]["device_type"];
var _no_cols = _columns.length, _no_rows =  _data_rows.length;
for(_cix=0; _cix < _no_cols; _cix++) {
var _col_key = _columns[_cix];
_rslt["data"]["columns"][_col_key["key"]] = clone(this._tmpl);
_rslt["data"]["columns"][_col_key["key"]]["colid"] =  _cix;
_rslt["data"]["columns"][_col_key["key"]]["label"] = _col_key['label'];
_rslt["data"]["columns"][_col_key["key"]]["data_type"] = _col_key["data_type"];
_rslt["data"]["columns"][_col_key["key"]]['width'] = parseInt(_col_key["width"]) ;
if(_cix) _rslt["data"]["columns"][_col_key["key"]]["help_prop"] = ArubaUI.ahs.getHelp(src[0].name, "", _cix - 1);
}
for(_rix=0; _rix<_no_rows; _rix++) {
var _tmprow = [];
for(_cix=0; _cix<_no_cols; _cix++) {
_lix = _tmprow.push(clone(this._dtmpl));
if(_cix == 0 && _columns[_cix]["type"] == "header") {
_tmprow[(_lix-1)]["value"]     = _disp_str[(_rix+1)];
_tmprow[(_lix-1)]["data_type"] = "case_insensitive_string";
continue;
}
var _ui_prop = ArubaUI.getUiProperty(_data_header[_rix][_cix], _device_type);
_tmprow[(_lix-1)]["data_type"] = _columns[_cix]['data_type'];
_tmprow[(_lix-1)]["unit"] = ArubaUI.getUiUnit(_ui_prop);
_tmprow[(_lix-1)]["device_type"] = _device_type;
_tmprow[(_lix-1)]["field_name"] = _data_header[_rix][_cix];
if(typeof(_data_rows[_rix]) == "undefined") {
_tmprow[(_lix-1)]["value"] = ArubaUI.getDataValue(_ui_prop, 0);
} else {
_tmprow[(_lix-1)]["value"] = _data_rows[_rix][_cix - 1];
}
_tmprow[(_lix-1)]["color"] = _columns[_cix]['color'];
ArubaUI.setLeftClickProperty(_ui_prop, src[0], _tmprow[_lix-1], false);
ArubaUI.setLeftClickAddedProperty(_ui_prop,  _tmprow[_lix-1]);
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
function usage_page() {
this._tpl_src = {
"datasrc":{
"device_type":"",
"field_name":""
},
"filter":[],
"name":"",
"type":"link_table"
};
this._tmpl = {
"category":"",
"colid":0,
"color" : "default",
"data_type":"case_insensitive_string",
"display":"default",
"formatting":"",
"field_name":"",
"label":"",
"min_width":"",
"max_width":"",
"left_click":{
"ability":false,
"event_type":"",
"event_id":"",
"source_id":""
},
"right_click":{
"ability":false,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
};
this._rslt = {
"name":"",
"result":"SUCCESS",
"type":"link_table",
"data_type":"",
"component_title":"",
"data":{
"columns":[],
"rows":[],
"total": false
}
};
this._dtmpl = {
"color" : "default",
"display" : "default",
"value":0,
"data_type":"unsigned_number",
"formatting":"",
"unit":"",
"category":"",
"left_click" : {
"ability": false,
"event_type":"",
"source_id":"",
"event_id": "",
"target_id": "",
},
"right_click" : {
"ability":false,
"trendable":false,
"distributable" : {
"ability" : false,
"dist_by" :[]
}
}
};
this._fie = {
"name":"",
"operator":"",
"value":""
};
this.getAPSummaryLink = function(qname,data) {
return qname;
}
this.getAirgroupAllLink = function(qname,data) {
return qname;
}
this.getUsageClient = function(qname, data) {
var qix = 0, qlix = 0, datasrc = [];
var _columns = [
'sta_count_active',
'sta_count_low_usage',
'sta_count'
];
var _device_type = ["network", "network", "network"];
for(_ix=0; _ix < _columns.length; _ix++) {
qix = datasrc.push(clone(this._tpl_src));
qlix = qix - 1;
datasrc[qlix]["datasrc"]["device_type"] = _device_type[_ix];
datasrc[qlix]["datasrc"]["field_name"]  = _columns[_ix];
datasrc[qlix]["datasrc"]["query_type"]  = "list";
datasrc[qlix]["name"]   = "_cstm_" + qlix +"_"+ qname;
datasrc[qlix]["qname"]  = qname;
datasrc[qlix]["custom"] = true;
datasrc[qlix]["type"]   = "name_value_pair";
datasrc[qlix]["filter"] = this.genStaFilter(data["filter"]);
}
return datasrc;
};
this.getUsageAps = function(qname, data) {
var qix = 0, qlix = 0, datasrc = [];
var _columns = [
'ap_count_up',
'ap_count_down',
'ap_count_low_usage',
'ap_un_provisioned',
'ap_count'
];
var _device_type = ["network", "network", "network", "network","network"];
var filter = [];
for(_ix=0; _ix < _columns.length; _ix++) {
qix = datasrc.push(clone(this._tpl_src));
qlix = qix - 1;
datasrc[qlix]["datasrc"]["device_type"] = _device_type[_ix];
datasrc[qlix]["datasrc"]["field_name"]  = _columns[_ix];
datasrc[qlix]["datasrc"]["query_type"]  = "list";
datasrc[qlix]["name"]   = "_cstm_" + qlix +"_"+ qname;
datasrc[qlix]["qname"]  = qname;
datasrc[qlix]["custom"] = true;
datasrc[qlix]["type"]   = "name_value_pair";
if(typeof(filter[_ix]) != "undefined" ) {
datasrc[qlix]["filter"] = this.genStaFilter(filter[_ix]);
} else {
datasrc[qlix]["filter"] = this.genStaFilter(data['filter']);
}
}
return datasrc;
};
this.getUsageRadioData = function(qname, data) {
var _tpl_src = {
"datasrc":{
"device_type":"radio",
"field_name":""
},
"filter":[],
"name":"query",
"type":"link_table"
};
_tpl_src.filter.filter_list = new Array();
var qix = 0, qlix = 0, datasrc = [];
var _qname = [
"usageRadio24GHzCount",
"usageRadio5GHzCount",
"usageRadio_sta_2_4_ghz",
"usageRadio_sta_5_ghz",
"usageRadio_total_data_2_4_ghz",
"usageRadio_total_data_5_ghz",
"usageRadioFrameType_2_4_ghz",
"usageRadioFrameType_5_ghz",
];
var _device_type = [
"network",
"network",
"network",
"network",
"network",
"network",
"network",
"network",
];
var _columns = [
"radio_count_2_4_ghz", "radio_count_5_ghz",
"sta_count_2_4_ghz", "sta_count_5_ghz",
"total_data_throughput_2_4_ghz", "total_data_throughput_5_ghz",
"total_data_type_dist_2_4_ghz", "total_data_type_dist_5_ghz",
];
var filter = [];
var query_type = "list";
for(var i = 0; i < _qname.length; i++) {
qix = datasrc.push(clone(this._tpl_src));
qlix = qix - 1;
datasrc[qlix]["datasrc"]["device_type"] = _device_type[i];
datasrc[qlix]["datasrc"]["field_name"] = _columns[qlix];
datasrc[qlix]["datasrc"]["query_type"]  = "list";
datasrc[qlix]["name"]   = _qname[i];
datasrc[qlix]["qname"]  = _qname[i];
datasrc[qlix]["custom"] = true;
if(typeof(filter[i]) != "undefined" ) {
datasrc[qlix]["filter"] = this.genStaFilter(filter[i]);
} else {
datasrc[qlix]["filter"] = this.genStaFilter(data["datasrc"]["filter"]);
}
}
this.radioDatasrc = clone(datasrc);
return datasrc;
}
this.genStaFilter = function(filter) {
var ix=0, _fkey = "", _lfilter = [];
var xxx = this.generateFilter(filter);
return xxx;
}
this.generateFilter = function(_fdata_arg) {
var _fstruct = {
"filter_prop":{
"operator":"and"
},
"filter_list":[]
};
var _ikey="", idx=0, ix=0, lix=0, filter = [];
if(typeof(_fdata_arg) == "undefined" ||  _fdata_arg == null) {
return _fstruct;
}
_fdata =  clone(_fdata_arg.filter_list);
for(idx=0; idx<_fdata.length; idx++) {
ix = filter.push(clone(this._fie));
lix = (ix - 1);
filter[lix]["name"] = _fdata[idx]["name"];
filter[lix]["dtype"] = _fdata[idx]["dtype"];
filter[lix]["value"] = _fdata[idx]["value"];
}
_fstruct["filter_list"] = filter;
return _fstruct;
}
this.mapAPSummaryLink= function(src,out_obj) {
var linkTitles = ['All APs'];
var groupByIds = {'ap_name':{label:'All'}};
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: "All",
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'apaps',
},
right_click:{
ability: false,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
}
}
this.mapAirgroupAllLink = function(src,out_obj) {
var linkTitles = ['All AirGroup'];
var groupByIds = {'aigroup_name':{label:'All'}};
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: (out_obj[src[0]["name"]]["list_response"]["row"] && out_obj[src[0]["name"]]["list_response"]["row"].length > 0 )? "All" : "",
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPopup',
target_id:'popupPage',
centerScreen:true
},
right_click:{
ability: false,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
}
}
this.mapUsageClientOutput = function( src, out_obj )
{
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str   = ["", "Active:", "Low Usage:", "Total:"];
var lbl_field  = ["empty","active", "low_usage", "total"];
var _columns = [
{'label':' ', 'field_name':'',  'width':'30', 'key':'empty', 'data_type':'case_insensitive_string', "type" : "header", "column":[]},
{'label':'Clients', 'field_name':'', 'width':'15', 'key':'sta_count', 'device_type':'', 'data_type':'unsigned_number', "type" : "data", "column":[]}
];
var _contName = "cont_usage_client_ap";
var _targetBaseName = "clients";
var allFilterField = "sta_count";
var data_ix    = [];
var data = {
"filtered_rows_aggregate" : [],
"header" : [],
"row" : [],
"device_type" : [],
"total_row_count" : 0,
"total_rows_aggregate" : [],
"cont_name":_contName,
"target_base_name" : _targetBaseName,
"allFilterField" : allFilterField
};
var i=0;
for(_key in out_obj) {
var list_response = out_obj[src[i].name]["list_response"];
var header = new Array();
var device_type = new Array();
for(var j=0; j< _columns.length; j++) {
if(_columns[j]["key"] == "empty") {
header.push("");
device_type.push("");
} else {
header.push(list_response["header"][0]);
device_type.push(src[i]['datasrc']["device_type"]);
}
}
data.header.push(header);
data.device_type.push(device_type);
data.row.push(list_response["row"][0]);
data_ix.push(_key);
i++;
}
data.total_row_count = i;
data.filter = [];
var obj = {
"data" : data,
"title" : "",
"title_position":"top",
"disp_str":disp_str,
"lbl_str":lbl_field,
"data_ix":data_ix,
"columns": _columns
}
_rslt = this.mapListQueryToLinkTable(src, out_obj, obj);
return _rslt;
};
this.mapUsageApsOutput = function( src, out_obj )
{
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str   = ["", "Up:", "Down:", "Low Usage", "Unprovisioned:", "Total:"];
var lbl_field  = ["empty","active", "inactive", "total", "unprovisioned", "total"];
var _columns = [
{'label':' ', 'field_name':'',  'width':'30', 'key':'empty', 'data_type':'case_insensitive_string', "type" : "header", "column":[]},
{'label':'APs', 'field_name':'', 'width':'15', 'key':'col1', 'data_type':'unsigned_number', "type" : "data", "column":[]}
];
var _contName = "cont_usage_client_ap";
var _targetBaseName = "apaps";
var allFilterField = "ap_count";
var data_ix    = [];
var data = {
"filtered_rows_aggregate" : [],
"header" : [],
"row" : [],
"device_type" : [],
"total_row_count" : 0,
"total_rows_aggregate" : [],
"cont_name":_contName,
"target_base_name" : _targetBaseName,
"allFilterField" : allFilterField
};
var i=0;
for(_key in out_obj) {
var list_response = out_obj[src[i].name]["list_response"];
var header = new Array();
var device_type = new Array();
for(var j=0; j< _columns.length; j++) {
if(_columns[j]["key"] == "empty") {
header.push("");
device_type.push("");
} else {
header.push(list_response["header"][0]);
device_type.push(src[i]['datasrc']["device_type"]);
}
}
data.header.push(header);
data.device_type.push(device_type);
data.row.push(list_response["row"][0]);
data_ix.push(_key);
i++;
}
data.total_row_count = i;
data.filter = [];
var obj = {
"data" : data,
"title" : "",
"title_position":"top",
"disp_str":disp_str,
"lbl_str":lbl_field,
"data_ix":data_ix,
"columns": _columns,
}
_rslt = this.mapListQueryToLinkTable(src, out_obj, obj);
return _rslt;
};
this.mapUsageRadioOutput = function(src, out_obj)
{
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var _qname = [
"usageRadio24GHzCount",
"usageRadio5GHzCount",
"usageRadio_sta_2_4_ghz",
"usageRadio_sta_5_ghz",
"usageRadio_total_data_2_4_ghz",
"usageRadio_total_data_5_ghz",
"usageRadioFrameType_2_4_ghz",
"usageRadioFrameType_5_ghz"
];
var _query_columns = [
"radio_count_2_4_ghz",
"radio_count_5_ghz",
"sta_count_2_4_ghz",
"sta_count_5_ghz",
"total_data_throughput_2_4_ghz",
"total_data_throughput_5_ghz",
"total_data_type_dist_2_4_ghz",
"total_data_type_dist_5_ghz"
];
var _device_type = [
"network",
"network",
"network",
"network",
"network",
"network",
"network",
"network"
];
var disp_str   = [" ", "Radios", "Clients", "Usage", "Frame Types"];
var lbl_field  = ["empty","radios", "clients", "usage", "frameType"];
var _columns = [
{'label':' ', 'field_name':'',  'width':'30', 'key':'empty', 'data_type':'case_insensitive_string', "type" : "header" },
{'label':'2.4GHz', 'field_name':'', 'width':'33', 'key':'col1', 'data_type':'unsigned_number', "type" : "data" },
{'label':'5GHz', 'field_name':'', 'width':'33', 'key':'col2', 'data_type':'unsigned_number', "type" : "data" }
];
var rowfilter = [
[
{"filter_list": [{"name":"radio_band", "value":"0", "operator":"equals"}],
"global_operator" : "and",
"event_type": "openPage", "target_id":"radios" },
{"filter_list": [{"name":"radio_band", "value":"1", "operator":"equals"}],
"global_operator" : "and",
"event_type": "openPage", "target_id":"radios" },
],
[
{"filter_list": [{"dtype":"sta", "name":"radio_band", "value":"0", "operator":"equals"}],
"global_operator" : "and",
"event_type": "openPage", "target_id":"clients" },
{"filter_list": [{"dtype":"sta", "name":"radio_band", "value":"1", "operator":"equals"}],
"global_operator" : "and",
"event_type": "openPage", "target_id":"clients" },
],
[{}, {}]
];
var breakdown_filter = new Array();
breakdown_filter[2] = new Array();
var breakdown_2_4_ghz = {"breakdown_field" : "total_data_throughput",
"breakdown_filter":{
"filter_list": [
{
"dtype": "radio",
"name": "radio_band",
"operator": "equals",
"value": "0"
},
],
"filter_prop": {
"operator": "and"
}
}
};
var breakdown_5_ghz = {"breakdown_field" : "total_data_throughput",
"breakdown_filter":{
"filter_list": [
{
"dtype": "radio",
"name": "radio_band",
"operator": "equals",
"value": "1"
}
],
"filter_prop": {
"operator": "and"
}
}
};
breakdown_filter[2].push(breakdown_2_4_ghz);
breakdown_filter[2].push(breakdown_5_ghz);
var allFilterField = "";
var data_ix    = [];
var data = {
"filtered_rows_aggregate" : [],
"header" : [],
"device_type":[],
"row" : [],
"total_row_count" : 0,
"total_rows_aggregate" : [],
"target_base_name" : "",
"allFilterField" : allFilterField
};
var i=0;
for(i=0; i < 4; i++) {
data.row[i] = new Array();
data.header[i] = new Array();
data.device_type[i] = new Array();
data.header[i].push("");
data.device_type[i].push("");
}
for(i=0; i < _qname.length; i++) {
var list_response = out_obj[ _qname[i]]["list_response"];
var _rl = Math.floor(i/2);
data.header[_rl].push(_query_columns[i]);
data.device_type[_rl].push(_device_type[i]);
if(list_response.row.length) {
data.row[_rl].push(list_response.row[0][0]);
} else {
data.row[_rl].push(new Array());
}
}
data.total_row_count = i;
data.filter = [];
var obj = {
"data" : data,
"title" : "",
"title_position":"top",
"disp_str":disp_str,
"lbl_str":lbl_field,
"columns": _columns,
"rowfilter" : rowfilter,
"breakdown_filter":breakdown_filter
}
var fd = [3];
_rslt = this.mapListQueryToLinkTableRadios(this.radioDatasrc, out_obj, obj, fd);
return _rslt;
};
this.mapListQueryToLinkTableRadios = function(src, out_obj, obj, fd) {
var _ix = 0, _rix = 0, _key = "", aui = ArubaQuery.ui_svc;
var _disp_str = obj["disp_str"], _lbl_str = obj["lbl_str"];
var _columns = obj["columns"];
var _rowfilter = obj["rowfilter"];
var breakdown_filter = obj["breakdown_filter"];
var _data = obj["data"];
var _data_header = _data["header"], _data_rows = _data["row"];
var _device_type = _data["device_type"];
var _rslt = clone(this._rslt);
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
if(obj["total"] != null) {
_rslt["data"]["total"] = obj["total"];
}
_rslt.name = src[0].qname;
var _lix = 0;
var _no_cols = _columns.length, _no_rows =  _data_rows.length;
for(_cix=0; _cix < _no_cols; _cix++) {
var _col_key = _columns[_cix];
_rslt["data"]["columns"][_col_key["key"]] = clone(this._tmpl);
_rslt["data"]["columns"][_col_key["key"]]["colid"] =  _cix;
_rslt["data"]["columns"][_col_key["key"]]["label"] = _col_key['label'];
_rslt["data"]["columns"][_col_key["key"]]["data_type"] = _col_key["data_type"];
_rslt["data"]["columns"][_col_key["key"]]['width'] = parseInt(_col_key["width"]) ;
if(_cix > 0 && _data_header.length) {
var event_id = "", target_id = "";
if(typeof(_columns[_cix]['filter']) != "undefined" && typeof(_columns[_cix]['target_base_name']) != "undefined") {
event_id = _columns[_cix]['target_base_name'];
} else {
event_id =  _data['target_base_name'];
}
if(typeof(_columns[_cix]['filter']) != "undefined" && typeof(_columns[_cix]['target_id']) != "undefined") {
target_id = _columns[_cix]['target_id'];
} else {
target_id =  _data['target_base_name'];
}
}
}
for(_rix=0; _rix<_no_rows; _rix++) {
var _tmprow = [];
for(_cix=0; _cix<_no_cols; _cix++) {
_lix = _tmprow.push(clone(this._dtmpl));
var _l_dt = _device_type[_rix][_cix];
var _l_fn = _data_header[_rix][_cix];
if(_cix == 0 && _columns[_cix]["type"] == "header") {
_tmprow[(_lix-1)]["value"]     = _disp_str[(_rix+1)];
_tmprow[(_lix-1)]["data_type"] = "case_insensitive_string";
} else {
var _ui_prop = ArubaUI.getUiProperty(_l_fn, _l_dt);
_tmprow[(_lix-1)]["field_name"]     = _l_fn;
_tmprow[(_lix-1)]["device_type"]    = _l_dt;
_tmprow[(_lix-1)]["data_type"]      = ArubaUI.getUiDataType(_ui_prop["data_type"], _l_fn, {"field_list":_ui_prop["field_list"]});
_tmprow[(_lix-1)]["unit"]           = ArubaUI.getUiUnit(_ui_prop);
_tmprow[(_lix-1)]["formatting"]     = ArubaUI.setUiProperty(_ui_prop, "formatting");
if(typeof(breakdown_filter[_rix]) != "undefined") {
_tmprow[(_lix-1)]["breakdown_filter"] = {
"filter_list" : breakdown_filter[_rix][_lix-2]["breakdown_filter"]["filter_list"],
"filter_prop": breakdown_filter[_rix][_lix-2]["breakdown_filter"]["filter_prop"]
};
_tmprow[(_lix-1)]["breakdown_field"] = breakdown_filter[_rix][_lix-2]["breakdown_field"];
}
if(typeof(_data_rows[_rix]) == "undefined") {
if(_columns[_cix]["data_type"] == "unsigned_number") {
_tmprow[(_lix-1)]["value"] = 0;
} else {
_tmprow[(_lix-1)]["value"] = "N/A";
}
} else {
_tmprow[(_lix-1)]["value"]         = ArubaUI.getDataValue(_ui_prop, _data_rows[_rix][_cix - 1]);
}
var _tmp_i = (_rix * 2 ) + (_cix - 1);
ArubaUI.setLeftClickProperty(_ui_prop, src[_tmp_i],  _tmprow[(_lix-1)], true);
ArubaUI.setLeftClickAddedProperty(_ui_prop,  _tmprow[_lix-1]);
_tmprow[(_lix-1)]["display"]       = _tmprow[(_lix-1)]["data_type"].match(/array/) ? "fixed_distribution" : "default";
_tmprow[(_lix-1)]["color"]         = ArubaUI.setUiProperty(_ui_prop, "color");
if(typeof(fd) != "undefined" && fd.length && fd.indexOf(_rix) >= 0) {
ArubaUI.setUiPercentValues(_tmprow[(_lix-1)], _ui_prop);
} else {
if( typeof(_rowfilter) != "undefined" && _rowfilter.length && _rowfilter[_rix] != null) {
if(_rowfilter[_rix][_cix - 1]['filter_list'] != null) {
if(_tmprow[(_lix-1)]["filters"] == null) {
_tmprow[(_lix-1)]["filters"] = [];
}
_tmprow[(_lix-1)]["filters"][0] = new Array();
_tmprow[(_lix-1)]["filters"][0]["filter_list"] = _rowfilter[_rix][_cix - 1]["filter_list"];
_tmprow[(_lix-1)]["filters"][0]["filter_prop"] = {"operator" : "and"};
_tmprow[(_lix-1)]["filters"][0]["global_operator"] = _rowfilter[_rix][_cix - 1]["global_operator"];
}
} else {
var _tmp_filter = AQS.ai.getBuiltInFilters({"field_name":_data_header[_rix][_cix]});
if(_tmp_filter != null) {
if(_tmprow[(_lix-1)]["filters"] == null) {
_tmprow[(_lix-1)]["filters"] = [];
}
_tmprow[(_lix-1)]["filters"] = _tmprow[(_lix-1)]["filters"].concat(clone(_tmp_filter));
if(_tmp_filter["global_operator"] != null) {
_tmprow[(_lix-1)]["filters"]["global_operator"] = _tmp_filter["global_operator"];
}
}
}
}
}
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
this.mapListQueryToLinkTable = function(src, out_obj, obj, fd) {
var _ix = 0, _rix = 0, _key = "", aui = ArubaQuery.ui_svc;
var _disp_str = obj["disp_str"], _lbl_str = obj["lbl_str"];
var _columns = obj["columns"];
var _rowfilter = obj["rowfilter"];
var _data = obj["data"];
var _data_header = _data["header"], _data_rows = _data["row"];
var _rslt = clone(this._rslt);
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
_rslt.name = src[0].qname;
var _lix = 0, _device_type = src[0]["datasrc"]["device_type"];
var _no_cols = _columns.length, _no_rows =  _data_rows.length;
for(_cix=0; _cix < _no_cols; _cix++) {
var _col_key = _columns[_cix];
_rslt["data"]["columns"][_col_key["key"]] = clone(this._tmpl);
_rslt["data"]["columns"][_col_key["key"]]["colid"] =  _cix;
_rslt["data"]["columns"][_col_key["key"]]["label"] = _col_key['label'];
_rslt["data"]["columns"][_col_key["key"]]["data_type"] = _col_key["data_type"];
_rslt["data"]["columns"][_col_key["key"]]['width'] = parseInt(_col_key["width"]) ;
}
for(_rix=0; _rix<_no_rows; _rix++) {
var _tmprow = [];
for(_cix=0; _cix<_no_cols; _cix++) {
_lix = _tmprow.push(clone(this._dtmpl));
if(_cix == 0 && _columns[_cix]["type"] == "header") {
_tmprow[(_lix-1)]["value"]     = _disp_str[(_rix+1)];
_tmprow[(_lix-1)]["data_type"] = "case_insensitive_string";
_tmprow[(_lix-1)]["help_prop"] = ArubaUI.ahs.getHelp(_data_header[_rix][_cix + 1], _device_type);
continue;
}
var _ui_prop = ArubaUI.getUiProperty(_data_header[_rix][_cix], _device_type);
_tmprow[(_lix-1)]["data_type"] = _columns[_cix]['data_type'];
_tmprow[(_lix-1)]["unit"] = ArubaUI.getUiUnit(_ui_prop);
_tmprow[(_lix-1)]["device_type"] = _device_type;
_tmprow[(_lix-1)]["field_name"] = _data_header[_rix][_cix];
if(typeof(_data_rows[_rix]) == "undefined") {
_tmprow[(_lix-1)]["value"] = ArubaUI.getDataValue(_ui_prop, 0);
} else {
_tmprow[(_lix-1)]["value"] = ArubaUI.getDataValue(_ui_prop, _data_rows[_rix][_cix - 1]);
}
ArubaUI.setLeftClickProperty(_ui_prop, src[_rix], _tmprow[_lix-1], false);
ArubaUI.setLeftClickAddedProperty(_ui_prop,  _tmprow[_lix-1]);
if(_data_header[_rix][_cix] != _data["allFilterField"]) {
var _tmp_filter = AQS.ai.getBuiltInFilters({"field_name":_data_header[_rix][_cix]});
if(_tmp_filter != null) {
if(_tmprow[(_lix-1)]["filters"] == null) {
_tmprow[(_lix-1)]["filters"] = [];
}
_tmprow[(_lix-1)]["filters"] = _tmprow[(_lix-1)]["filters"].concat(clone(_tmp_filter));
if(_tmp_filter["global_operator"] != null) {
_tmprow[(_lix-1)]["filters"]["global_operator"] = _tmp_filter["global_operator"];
}
}
}
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
this.mapEnumToLinkTable = function(src, data, obj) {
var _ix=0, _key = "", _ui_prop = [], aui = ArubaQuery.ui_svc;
var _disp_string = "", _lix = 0, _enum_details = [], _lbl_field = "", _fname = "";
var _rslt = clone(this._rslt);
var _img_src = obj["img_src"];
var data_ix = obj["data_ix"];
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
if(obj["total"] != null) {
_rslt["data"]["total"] = obj["total"];
}
for(_ix=0; _ix<=src.length; _ix++) {
_disp_string = obj["disp_str"][_ix];
_lbl_field   = obj["lbl_field"][_ix];
if(_ix == 0) {
_ui_prop = aui.getUiProperty(src[_ix]["datasrc"]["field_name"],
src[_ix]["datasrc"]["device_type"]);
} else if(_ix >= 1) {
_fname       = src[(_ix-1)]["datasrc"]["field_name"];
}
if(_rslt["data"]["columns"][_disp_string] == null) {
_rslt["data"]["columns"][_disp_string] = [];
}
_rslt["data"]["columns"][_disp_string]               = clone(this._tmpl);
_rslt["data"]["columns"][_disp_string]["field_name"] = _fname;
_rslt["data"]["columns"][_disp_string]["label"]      = _lbl_field;
if(_ix == 0) {
_rslt["data"]["columns"][_disp_string]["left_click"]["ability"]    = false;
_rslt["data"]["columns"][_disp_string]["left_click"]["source_id"]   = "";
} else {
_rslt["data"]["columns"][_disp_string]["data_type"]  = "unsigned_number";
if(obj["comp_field"] && obj["comp_field"][_ix]) {
_rslt["data"]["columns"][_disp_string]["left_click"]["source_id"] = obj["comp_field"][_ix];
}
}
}
return _rslt;
}
};
var usage = new usage_page();
var ucc = new ucc_summary();
var healthPage = new health_page();
var webcnt = new web_content();
function mon_wips() {
this._tpl_src = {
"datasrc":{
"device_type":"mon_bssid",
"field_name":""
},
"filter":[],
"name":"query",
"type":"link_table"
};
this._tmpl = {
"label":"",
"colid":0,
"data_type":"case_insensitive_string",
"field_name":"",
"min_width":"",
"max_width":"",
"col_group":{
"ability":false,
"group_by":"",
"icon":""
},
"left_click":{
"ability":true,
"source_id":""
},
"right_click":{
"ability":true,
"trendable":false,
"distributable":{
"ability":false,
"dist_by":[]
}
}
};
this._rslt = {
"name":"",
"result":"SUCCESS",
"type":"link_table",
"data_type":"",
"component_title":"",
"data":{
"columns":[],
"rows":[],
"total":true
}
};
this._dtmpl = {
"value":0,
"data_type":"unsigned_number",
"formatting":"",
"icon":{
"show":false,
"src":""
}
};
this._fie = {
"name":"",
"operator":"",
"value":""
}
this.getSummaryData = function(qname) {
return this.getData(qname, true);
}
this.getDetailedData = function(qname) {
return this.getData(qname, false, true);
}
this.getFilterMapping = function(data, key) {
switch(key) {
case "dtype": return data[0];
case "name": return data[1];
case "operator": return data[2];
case "value": return data[3];
case "value2": return data[4];
default: return "";
}
return "";
}
this.generateFilter = function(_fdata) {
var _fstruct = {
"filter_prop":{
"operator":"and"
},
"filter_list":[]
};
var _ikey="", idx=0, ix=0, lix=0, filter = [];
for(idx=0; idx<_fdata.length; idx++) {
if(typeof(_fdata[idx]) == undefined) { continue; }
ix = filter.push(clone(this._fie));
lix = (ix - 1);
for(_ikey in filter[lix]) {
filter[lix][_ikey] = this.getFilterMapping(_fdata[idx], _ikey);
}
var _filter_val = "";
if((_filter_val = this.getFilterMapping(_fdata[idx], "dtype")) &&
_filter_val.length > 0) {
filter[lix]["dtype"] = _filter_val;
}
if((_filter_val = this.getFilterMapping(_fdata[idx], "value2")) &&
_filter_val.length > 0) {
filter[lix]["value2"] = _filter_val;
}
}
_fstruct["filter_list"] = filter;
return _fstruct;
}
this.genDiscFilter = function(_is_summary, colidx, _is_subrow) {
var key = "", src_filter = {
"summary":[
[
['', 'mon_ap_status', 'equals', 'Yes', '']
],
[
['mon_bssid', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_sta_is_ap', 'equals', 'no', ''],
['', 'mon_sta_status', 'equals', 'Up', '']
]
],
"details":[
[
['', 'mon_ap_status', 'equals', 'Yes', '']
],
[
['', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_ap_is_dos', 'equals', 'Yes', '']
],
[
['', 'mon_sta_is_ap', 'equals', 'no', ''],
['', 'mon_sta_status', 'equals', 'Up', ''],
['mon_bssid', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_sta_classification', 'equals', 'Valid', '']
],
[
['', 'mon_sta_is_ap', 'equals', 'no', ''],
['', 'mon_sta_status', 'equals', 'Up', ''],
['mon_bssid', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_sta_classification', 'not_equals', 'Valid', '']
]
],
"subrow_1":[
[
['', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_ap_classification', 'equals', 'Suspected Rogue', '']
],
[
['', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_ap_is_dos', 'equals', 'Yes', ''],
['', 'mon_ap_classification', 'equals', 'Suspected Rogue', '']
],
[
['', 'mon_sta_is_ap', 'equals', 'no', ''],
['', 'mon_sta_status', 'equals', 'Up', ''],
['mon_bssid', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_sta_classification', 'equals', 'Valid', ''],
['mon_bssid', 'mon_ap_classification', 'equals', 'Suspected Rogue', '']
],
[
['', 'mon_sta_is_ap', 'equals', 'no', ''],
['', 'mon_sta_status', 'equals', 'Up', ''],
['mon_bssid', 'mon_ap_status', 'equals', 'Yes', ''],
['', 'mon_sta_classification', 'not_equals', 'Valid', ''],
['mon_bssid', 'mon_ap_classification', 'equals', 'Suspected Rogue', '']
]
]
};
if(_is_subrow == true) {
key = _is_summary;
} else {
key = _is_summary ? "summary" : "details";
}
return this.generateFilter(src_filter[key][colidx]);
}
this.genEventFilter = function(type, duration) {
var src_filter = {
"containment":[
[
["", 'wms_event_feature_action', 'equals', 'Containment', ""]
]
],
"detection":[
[
["", 'wms_event_feature_action', 'equals', 'Detection', ""]
]
]
};
if(duration != "all") {
src_filter[type][0].push(
['', 'wms_event_timestamp', 'last_x_secs', parseInt(duration) * 3600, '']
);
}
return this.generateFilter(src_filter[type][0]);
}
this.genLocateFilter = function(filter) {
var ix=0, _fkey = "", _lfilter = [];
for(ix=0; ix<filter.length; ix++) {
var _tmp_filter = [
filter[ix]["dtype"], filter[ix]["name"], "equals", filter[ix]["value"]
];
_lfilter.push(_tmp_filter);
}
var xxx = this.generateFilter(_lfilter);
return xxx;
}
this.getLocateLinkData = function(qname, _data, _key) {
var qix = 0, qlix = 0, datasrc = [];
qix = datasrc.push(clone(this._tpl_src));
qlix = qix - 1;
datasrc[qlix]["datasrc"]["device_type"] = "probe";
datasrc[qlix]["datasrc"]["field_name"]  = "ap_eth_mac_address";
datasrc[qlix]["datasrc"]["query_type"]  = "list";
datasrc[qlix]["name"]   = "_cstm_"+qname;
datasrc[qlix]["qname"]  = qname;
datasrc[qlix]["custom"] = true;
datasrc[qlix]["type"]   = "name_value_pair";
datasrc[qlix]["filter"] = this.genLocateFilter(_data["filter"]);
return datasrc;
}
this.getEventsData = function(qname, _key) {
var _ix = 0, qix=0, qlix=0, datasrc = [];
var duration = ["4", "24", "all"];
var types    = {
"containment":{
"device_type":"wms_event",
"field_name":"wms_event_feature_type"
},
"detection":{
"device_type":"wms_event",
"field_name":"wms_event_threat_level"
}
};
for(_ix=0; _ix<duration.length; _ix++) {
qix = datasrc.push(clone(this._tpl_src));
qlix = qix - 1;
datasrc[qlix]["datasrc"]["device_type"] = types[_key]["device_type"];
datasrc[qlix]["datasrc"]["field_name"] = types[_key]["field_name"];
datasrc[qlix]["datasrc"]["query_type"] = "distribution";
datasrc[qlix]["name"]    = "query_"+qlix+"_"+_key;
datasrc[qlix]["qname"]   = qname;
datasrc[qlix]["custome"] = true;
datasrc[qlix]["filter"]  = this.genEventFilter(_key, duration[_ix]);
datasrc[qlix]["timeout"] = 35000;
}
return datasrc;
}
this.getApLocateData = function(qname, data) {
return this.getLocateLinkData(qname, data, "ap");
}
this.getClientLocateData = function(qname, data) {
return this.getLocateLinkData(qname, data, "client");
}
this.getEventsContainmentData = function(qname) {
return this.getEventsData(qname, "containment");
}
this.getEventsDetectionData = function(qname) {
return this.getEventsData(qname, "detection");
}
this.getData = function(qname, _is_summary, _ret_subrow) {
var idx = 0, summary = [], subrow = [];
if(_is_summary) {
summary = [
{'mon_bssid':'mon_ap_classification'},
{'mon_sta':'mon_ap_classification'}
];
} else {
summary = [
{'mon_bssid':'mon_ap_classification'},
{'mon_bssid':'mon_ap_classification'},
{'mon_sta':'mon_ap_classification'},
{'mon_sta':'mon_ap_classification'}
];
subrow = [
{
"parent":"mon_ap_classification",
"parent_idx":"1",
"source":[
{'mon_bssid':'mon_ap_match_conf_level'},
{'mon_bssid':'mon_ap_match_conf_level'},
{'mon_sta':'mon_ap_match_conf_level'},
{'mon_sta':'mon_ap_match_conf_level'}
]
}
];
}
var _ix=0, i=0, datasrc = [];
if(qname != "") {
for(idx=0; idx<summary.length; idx++) {
for(i in summary[idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"] = summary[idx][i];
datasrc[(_ix-1)]["name"]   = "query_"+idx+"_"+i;
datasrc[(_ix-1)]["filter"] = this.genDiscFilter(_is_summary, idx);
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
datasrc[(_ix-1)]["timeout"] = 35000;
}
}
}
if(_ret_subrow != null && _ret_subrow == true) {
for(idx=0; idx<subrow[0]["source"].length; idx++) {
for(i in subrow[0]["source"][idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"] = subrow[0]["source"][idx][i];
datasrc[(_ix-1)]["name"]   = "sub_query_"+idx+"_"+i;
datasrc[(_ix-1)]["type"]   = "link_table_fixed_distribution";
datasrc[(_ix-1)]["filter"] = this.genDiscFilter("subrow_1", idx, true);
datasrc[(_ix-1)]["timeout"] = 35000;
if(qname != "") {
datasrc[(_ix-1)]["qname"]  = qname;
}
}
}
if(qname == "") {
return {"datasrc":datasrc, "info":subrow};
}
}
return datasrc;
}
this.mapEnumToLinkTable = function(src, data, obj, is_detailed, is_total) {
var _detailed = (is_detailed == null) ? false : is_detailed;
var _total    = (is_total == null) ? true : is_detailed;
var _ix=0, _key = "", _ui_prop = [], aui = ArubaQuery.ui_svc;
var _disp_string = "", _lix = 0, _enum_details = [], _lbl_field = "", _fname = "";
var _rslt = clone(this._rslt);
var _img_src = obj["img_src"];
var data_ix = obj["data_ix"];
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
if(obj["total"] != null) {
_rslt["data"]["total"] = obj["total"];
}
for(_ix=0; _ix<=src.length; _ix++) {
_disp_string = obj["disp_str"][_ix];
_lbl_field   = obj["lbl_field"][_ix];
if(_ix == 0) {
_ui_prop = aui.getUiProperty(src[_ix]["datasrc"]["field_name"],
src[_ix]["datasrc"]["device_type"]);
} else if(_ix >= 1) {
_fname       = src[(_ix-1)]["datasrc"]["field_name"];
}
if(_rslt["data"]["columns"][_disp_string] == null) {
_rslt["data"]["columns"][_disp_string] = [];
}
_rslt["data"]["columns"][_disp_string]               = clone(this._tmpl);
_rslt["data"]["columns"][_disp_string]["field_name"] = _fname;
_rslt["data"]["columns"][_disp_string]["label"]      = _lbl_field;
if(_ix == 0) {
_rslt["data"]["columns"][_disp_string]["left_click"]["ability"]    = false;
_rslt["data"]["columns"][_disp_string]["left_click"]["source_id"]   = "";
} else {
_rslt["data"]["columns"][_disp_string]["filter"]     = clone(src[_ix-1]["filter"]);
_rslt["data"]["columns"][_disp_string]["data_type"]  = "unsigned_number";
if(obj["comp_field"] && obj["comp_field"][_ix]) {
_rslt["data"]["columns"][_disp_string]["left_click"]["source_id"] = obj["comp_field"][_ix];
}
if(AQS.getHashValue().match(/mwips/i) == null && AQS.getHashValue() != "") {
_rslt["data"]["columns"][_disp_string]["left_click"] = {
"ability":true,
"event_type":"openPage",
"event_id":aui.getBasenameByDeviceType(_ui_prop["dev_list"]["device_type"]),
"target_id":aui.getBasenameByDeviceType(_ui_prop["dev_list"]["device_type"]),
"use_key_row":false
}
}
}
}
_enum_details = aui.getDataDetails(_ui_prop, "dist");
for(_key in _enum_details) {
var _tmprow = [];
for(_ix=0; _ix<= src.length; _ix++) {
if(_ix == 0) {
_lix = _tmprow.push(clone(this._dtmpl));
_tmprow[(_lix-1)]["value"] = aui.getUiDispString(_enum_details[_key]);
_tmprow[(_lix-1)]["data_type"] = "case_insensitive_string";
_tmprow[(_lix-1)]["icon"] = {
"show":true,
"src":_img_src[_key]
}
} else {
_lix = _tmprow.push(clone(this._dtmpl));
var _od_key = data_ix[(_lix-1)];
_tmprow[(_lix-1)]["data_type"] = "unsigned_number";
_tmprow[(_lix-1)]["value"] = this.retrieveEnumFromOutput(_key, data[_od_key]);
}
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
this.retrieveEnumFromOutput = function(key, data) {
if(data["distribution_response"] == null ||
data["distribution_response"]["data"] == null ||
data["result"] == "failure") {
return "0";
}
var _ix = 0, resp = data["distribution_response"]["data"];
for(_ix=0; _ix<resp.length; _ix++) {
if(resp[_ix]["value"] == key) {
return resp[_ix]["count"];
}
}
return "0";
}
this.mapSummaryOutput = function(src, out_obj) {
var _ix=0, _key = "", aui = ArubaQuery.ui_svc;
var _key, _ui_prop = [], _rslt = [];
var disp_str = ["ap_classification", "active_aps", "associated_clients"];
var lbl_field = ["AP Classification", "Active APs", "Associated Clients"];
var comp_field = ["", "cont_mwips_aps_info", "cont_mwips_clients_info"];
var _img_src = {
"5":"/images/black_square.gif",
"2":"/images/light_blue_square.gif",
"3":"/images/blue_square.gif",
"0":"/images/red_square.gif",
"4":"/images/green_square.gif",
"1":"/images/orange_square.gif"
}
var data_ix = [];
data_ix.push("");
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
};
_rslt = this.mapEnumToLinkTable(src, out_obj, obj);
return _rslt;
}
this.mapDetailedOutput = function(src, out_obj) {
var _ix=0, _key = "", aui = ArubaQuery.ui_svc;
var _key, _ui_prop = [], _rslt = [];
var tableSrc = new Array();
var subRowSrc = new Array();
var tableOut = new Array();
var subRowOut = new Array();
var len = src.length - 4;
for(var i=0; i<len; i++) {
tableSrc.push(clone(src[i]));
subRowSrc.push(clone(src[i+len]));
tableOut[src[i]["name"]] = clone(out_obj[src[i]["name"]]);
subRowOut[src[i+len]["name"]] = clone(out_obj[src[i+len]["name"]]);
}
src = clone(tableSrc);
out_obj = clone(tableOut);
var disp_str = ["ap_classification", "active_aps", "marked_to_contain",
"associated_clients", "not_authorized"];
var lbl_field = ["AP Classification", "Active APs", "Marked to Contain",
"Valid Clients", "Not Valid"];
var comp_field = ["", "cont_mwips_aps_info", "cont_mwips_aps_info",
"cont_mwips_clients_info", "cont_mwips_clients_info"];
var _img_src = {
"5":"/images/black_square.gif",
"2":"/images/light_blue_square.gif",
"3":"/images/blue_square.gif",
"0":"/images/red_square.gif",
"4":"/images/green_square.gif",
"1":"/images/orange_square.gif"
}
var data_ix = [];
data_ix.push("");
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
};
_rslt = this.mapEnumToLinkTable(src, out_obj, obj, true);
var _group_by = [
{"lbl":"APs", "img":"/images/ap-13x13.gif"},
{"lbl":"Clients", "img":"/images/client-13x13.gif"}
];
for(_ix=1; _ix<disp_str.length; _ix++) {
var idx = Math.floor((_ix-1)/2);
if((idx % 2) < 2) {
_rslt["data"]["columns"][disp_str[_ix]]["col_group"] = {
"ability":true,
"group_by":_group_by[idx]["lbl"],
"icon":_group_by[idx]["img"]
}
}
}
var datasrc = this.getData("", false, true);
var subRowOut_arr = new Array();
for(var i=0; i<datasrc["datasrc"].length; i++) {
subRowOut_arr = subRowOut_arr.concat(AQS.ai.mapOutput([datasrc["datasrc"][i]], subRowOut));
}
var _tmp_subRows = this.mapSubrowToLinkTable(datasrc["datasrc"], subRowOut_arr, _rslt["data"]["columns"]);
if(_rslt["data"]["subrows"] == null) {
_rslt["data"]["subrows"] = [];
}
var _subrow_idx = _rslt["data"]["subrows"].push(
clone(_tmp_subRows)
);
_rslt["data"]["rows"][datasrc["info"][0]["parent_idx"]][0]["row_group"] = {
"status":true,
"result_idx":(_subrow_idx-1),
"behavior":"collapse"
}
return _rslt;
}
this.mapSubrowToLinkTable = function(src, out_obj, columns) {
var _ix=0, _oix=0, _wix=0; name="", _wsrc=null, _wres=null;
var _ui_prop = [], _col_key = "", aui = ArubaQuery.ui_svc;
var _wrow = [], _tmp_wrow = [], lix = 0, _counter = 0;
for(_wix=src.length-1; _wix>=0; _wix--) {
_tmp_wrow = [];
_counter = 0;
for(_ix in columns) {
lix = _tmp_wrow.push(clone(this._dtmpl));
if(_ix == "ap_classification") {
var col_key_val = "";
switch(_wix) {
case 3: col_key_val="Confidence level > 75%"; break;
case 2: col_key_val="Confidence level 50% - 75%"; break;
case 1: col_key_val="Confidence level 25% - 50%"; break;
case 0: col_key_val="Confidence level < 25%"; break;
}
_tmp_wrow[lix-1]["data_type"] = "case_insensitive_string";
_tmp_wrow[lix-1]["value"]  = col_key_val;
_tmp_wrow[lix-1]["filter"] = this.setSubrowFilter(1, _wix);
} else {
if(out_obj[(_counter)]) {
_tmp_wrow[lix-1]["value"] = out_obj[_counter]["data"][_wix]["value"];
_counter+=1;
} else {
_tmp_wrow[lix-1]["value"] = 0;
}
}
}
_wrow.push(_tmp_wrow);
}
return _wrow;
}
this.setSubrowFilter = function(_mix, _ix) {
var filter = [];
if(_mix == 1) {
switch(_ix) {
case 3:
filter.push({
"name":"mon_ap_match_conf_level",
"operator":"greater_than",
"value":75
},
{
"name":"mon_ap_match_conf_level",
"operator":"less_than_or_equal",
"value":100
},
{
"name":"mon_ap_classification",
"operator":"equals",
"value":1
});
break;
case 2:
filter.push({
"name":"mon_ap_match_conf_level",
"operator":"greater_than",
"value":50
},
{
"name":"mon_ap_match_conf_level",
"operator":"less_than_or_equal",
"value":75
},
{
"name":"mon_ap_classification",
"operator":"equals",
"value":1
});
break;
case 1:
filter.push({
"name":"mon_ap_match_conf_level",
"operator":"greater_than",
"value":25
},
{
"name":"mon_ap_match_conf_level",
"operator":"less_than_or_equal",
"value":50
},
{
"name":"mon_ap_classification",
"operator":"equals",
"value":1
});
break;
case 0:
filter.push({
"name":"mon_ap_match_conf_level",
"operator":"greater_than",
"value":0
},
{
"name":"mon_ap_match_conf_level",
"operator":"less_than_or_equal",
"value":25
},
{
"name":"mon_ap_classification",
"operator":"equals",
"value":1
});
break;
}
}
return filter;
}
this.mapApLocateOutput = function(src, out_obj) {
return this.mapLocateOutput(src, out_obj, "ap");
}
this.mapClientLocateOutput = function(src, out_obj) {
return this.mapLocateOutput(src, out_obj, "client");
}
this.mapLocateOutput = function(src, out_obj, _type) {
var outjs = [], outlen = 0, _out = out_obj[src[0]["name"]];
var _wptr = null;
var rslt = {
"label":"",
"value":"",
"formatting":"",
"color":"default",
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
};
outjs = {
"name":"mwips_ap_locate_link",
"result":"success",
"type":"name_value_pair",
"data_type":"case_insensitive_string",
"component_title":"",
"column_name":"",
"data":[rslt]
};
var tix = 0, _searched_bssid = "";
for(tix=0; tix<src[0]["filter"].length; tix++) {
if(src[0]["filter"][tix]["name"] == "mon_ap" ||
src[0]["filter"][tix]["name"] == "mon_sta") {
_searched_bssid = src[0]["filter"][tix]["value"].split(" ")[0];
}
}
if(_type == "ap" || _type == "client") {
var _floorplan_url = "/screens/wmsi/plan.html", _floorplan_id = "fp";
var _floorplan_txt = "Floorplan information is not currently available. ";
_floorplan_txt += "<a href='javascript:;' onClick='window.open(\""+_floorplan_url+"\", \""+_floorplan_id+"\");'>";
_floorplan_txt += "Click here</a> to set up Plan.";
rslt["value"] = _floorplan_txt;
}
if((_wptr = _out["list_response"]["row"][0]) != null) {
var glix = 0;
var filter_hdr  = _out["list_response"]["header"][glix];
var filter_rdev = "probe";
var fields      = ["fqln_campus", "fqln_bldg", "fqln_floor"];
var filter_list = new Array();
var unique_val = new Array();
var fl_count = 0;
for(var _fvi = 0; _fvi <  _out["list_response"]["row"].length; _fvi++) {
if(unique_val.hasOwnProperty(_out["list_response"]["row"][_fvi][0]))
continue;
if( ++fl_count >= 10)
break;
unique_val[_out["list_response"]["row"][_fvi][0]] = 1;
var filter_obj = {
"dtype":filter_rdev,
"name":filter_hdr,
"operator":"equals",
"value":_out["list_response"]["row"][_fvi][0]
};
filter_list.push(filter_obj);
}
var _wgix = 0, _wms_gap_src = [];
_wgix = _wms_gap_src.push(clone(this._tpl_src));
_wms_gap_src[--_wgix]["datasrc"]["device_type"] = "wms_gap";
_wms_gap_src[_wgix]["datasrc"]["field_name"] = fields.join(" ");
_wms_gap_src[_wgix]["datasrc"]["query_type"] = "list";
_wms_gap_src[_wgix]["name"] = "cstm_wms_gap_query";
_wms_gap_src[_wgix]["type"] = "name_value_pair";
_wms_gap_src[_wgix]["filter"] = {
"filter_prop":{"operator":"or"},
"filter_list": filter_list
};
var _rs_flag = true, _wms_gap_data = AQS.getSyncResultSet(_wms_gap_src);
var _rf_plan = {"fqln_campus":"", "fqln_bldg":""};
for(glix=0; glix<fields.length; glix++) {
var _rs_value = _wms_gap_data[0]["data"][glix]["value"];
if(_rs_value.length == 0 || _rs_value == "") {
_rs_flag = false;
break;
}
_rf_plan[fields[glix]] = _rs_value;
}
if(_rs_flag == true) {
rslt["value"] = (_type == "ap" ? "Show AP on floorplan" : "Show Client on floorplan");
rslt["left_click"]["ability"] = true;
rslt["left_click"]["event_type"] = "openUrl";
rslt["left_click"]["target_id"]  = "/screens/wmsi/plan.html?building-name="+
_rf_plan["fqln_bldg"]+"&campus-name="+
_rf_plan["fqln_campus"]+"&locator=true"+
"&mac="+_searched_bssid;
}
}
return outjs;
}
this.mapEventsContainmentOutput = function(src, out_obj) {
var _ix=0, _key = "", aui = ArubaQuery.ui_svc;
var _key, _ui_prop = [], _rslt = [];
var disp_str = [ "", "last_4hr", "last_24hr", "all" ];
var lbl_field = [ "", "Last 4 hrs", "Last 24 hrs", "All" ];
var comp_field = ["", "cont_mwips_events_info", "cont_mwips_events_info",
"cont_mwips_events_info"];
var _img_src = {
"0":"/images/ap-13x13.gif",
"1":"/images/client-13x13.gif"
}
var data_ix = [""];
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"title":"Containment",
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
}
_rslt = this.mapEnumToLinkTable(src, out_obj, obj);
return _rslt;
}
this.mapEventsDetectionOutput = function(src, out_obj) {
var _ix=0, _key = "", aui = ArubaQuery.ui_svc;
var _key, _ui_prop = [], _rslt = [];
var disp_str = [ "0", "1", "2", "3" ];
var lbl_field = [ "", "", "", "" ];
var comp_field = ["", "cont_mwips_events_info", "cont_mwips_events_info",
"cont_mwips_events_info"];
var _img_src = {
"0":"/images/diamond-yellow-13x13.gif",
"1":"/images/diamond-orange-13x13.gif",
"2":"/images/diamond-red-13x13.gif"
}
var data_ix = [""];
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"title":"Detection",
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
}
_rslt = this.mapEnumToLinkTable(src, out_obj, obj);
return _rslt;
}
}
var MonWips = new mon_wips();
function adv_mons() {
this._wobj = {
data_type: "",
formatting: "",
key_field_value: "",
value: "",
"left_click": {
"ability": false,
"event_type": "openPopup",
"source_id": "",
"target_id": ""
},
"right_click":{
"ability": false,
"trendable": false,
"distributable": {
"ability": false,
"dist_by": []
}
}
};
this.genAPDeploymentFilter = function(key) {
if(key == null) {
return [];
}
var src_filter = {
"down":[
['', 'ap_status', 'equals', 'down', '']
],
"total":[
]
}
return this.generateFilter(src_filter[key]);
}
this.getAPDeploymentData = function(qname) {
var columns = ['down', 'total'];
var data    = [
{'ap':'ap_deployment_mode'},
{'ap':'ap_deployment_mode'}
];
var idx=0, _ix=0, i=0, datasrc=[];
for(idx=0; idx<columns.length; idx++) {
for(i in data[idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = data[idx][i];
datasrc[(_ix-1)]["name"]   = "query_"+idx+"_"+i;
datasrc[(_ix-1)]["filter"] = this.genAPDeploymentFilter(columns[idx]);
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
}
}
return datasrc;
}
this.mapAPDeploymentData = function(src, out_obj) {
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str   = ['label_col', 'down_ap', 'total_ap'];
var lbl_field  = ['', 'Down', 'Total'];
var comp_field = ['', 'cont_access_points_aps', 'cont_access_points_aps'];
var _img_src   = {};
var data_ix    = [];
data_ix.push("");
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"title":"AP Deployment Modes",
"title_position":"top",
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
}
_rslt = this.mapEnumToLinkTable(src, out_obj, obj);
return _rslt;
}
this.genRadioModeFilter = function(key) {
if (key == null) {
return [];
}
var src_filter = {
"2_4_GHZ":[
['', 'radio_band', 'equals', '2.4 GHz', '']
],
"5_GHZ":[
['', 'radio_band', 'equals', '5 GHz', '']
]
}
return this.generateFilter(src_filter[key]);
}
this.getRadioModeData = function(qname) {
var columns = ['2_4_GHZ', '5_GHZ'];
var data    = [
{'radio':'radio_mode'},
{'radio':'radio_mode'}
];
var idx = 0, _ix = 0, i = 0, datasrc = [];
for (idx = 0; idx < columns.length; idx++) {
for (i in data[idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"] = data[idx][i];
datasrc[(_ix-1)]["name"] = "query_" + idx + "_" + i;
datasrc[(_ix-1)]["filter"] = this.genRadioModeFilter(columns[idx]);
datasrc[(_ix-1)]["qname"] = qname;
datasrc[(_ix-1)]["custom"] = true;
}
}
return datasrc;
}
this.mapRadioModeData = function(src, out_obj) {
var _ix = 0, _key = "", aui = ArubaQuery.ui_svc;
var disp_str = ['label_col', '2_4_ghz_radio', '5_ghz_radio'];
var lbl_field = ['', '2.4 GHz', '5 GHz'];
var comp_field = ['', 'cont_access_points_radios', 'cont_access_points_radios'];
var _img_src = {};
var data_ix = [];
data_ix.push("");
for(_key in out_obj) {
data_ix.push(_key);
}
var obj = {
"title":"Radio Modes",
"title_position":"top",
"disp_str":disp_str,
"lbl_field":lbl_field,
"comp_field":comp_field,
"img_src":_img_src,
"data_ix":data_ix
}
_rslt = this.mapEnumToLinkTable(src, out_obj, obj);
return _rslt;
}
this.getWlanRadiosData = function(qname, data) {
var aui = ArubaQuery.ui_svc;
var columns = ["ap_name", "radio_band", "sta_count", "total_data_throughput"];
var device_type = "radio", key_field = aui["devList"][device_type]["key_field"];
var idx=0, _ix=0, i=0;
var datasrc = [{
"datasrc": {
"device_type": device_type,
"field_name": columns.join(" ") + " " + key_field,
"sort_by_col": columns[0],
"query_type": "list"
},
"filter": data["filter"],
"name": qname,
"qname": qname,
"custom": true,
"type": "link_table"
}];
return datasrc;
}
this.mapWlanRadiosData = function(src, out_obj) {
var obj = {
"component_title": "Radios",
"columns": ["ap_name", "radio_band", "sta_count", "total_data_throughput"]
};
return this.mapWlanDeviceData(src, out_obj, obj);
}
this.getWlanRadiosDataInst = function(qname, data) {
var aui = ArubaQuery.ui_svc;
var columns = ["ap_name", "radio_band", "sta_count", "total_data_throughput"];
var device_type = "vap", key_field = aui["devList"][device_type]["key_field"];
var idx=0, _ix=0, i=0;
var datasrc = [{
"datasrc": {
"device_type": device_type,
"field_name": columns.join(" ") + " " + key_field,
"sort_by_col": columns[0],
"query_type": "list"
},
"filter": data["filter"],
"name": qname,
"qname": qname,
"custom": true,
"type": "link_table"
}];
return datasrc;
}
this.mapWlanRadiosDataInst = function(src, out_obj) {
var obj = {
"component_title": "Radios",
"columns": ["ap_name", "radio_band", "sta_count", "total_data_throughput"]
};
return this.mapWlanDeviceData(src, out_obj, obj);
}
this.getWlanClientsData = function(qname, data) {
var aui = ArubaQuery.ui_svc;
var columns = ['sta_mac_address', 'ap_name', 'client_phy_type', 'total_data_throughput'];
var device_type = 'sta', key_field = aui["devList"][device_type]["key_field"];
var idx=0, _ix=0, i=0;
var datasrc = [{
"datasrc": {
"device_type": device_type,
"field_name": columns.join(" "),
"sort_by_col": columns[0],
"query_type": "list"
},
"filter": data["filter"],
"name": qname,
"qname": qname,
"custom": true,
"type": "link_table"
}];
return datasrc;
}
this.mapWlanClientsData = function(src, out_obj) {
var obj = {
"component_title": "Clients",
"columns": ['sta_mac_address', 'ap_name', 'client_phy_type', 'total_data_throughput']
};
return this.mapWlanDeviceData(src, out_obj, obj);
}
this.mapWlanDeviceData = function(src, out_obj, obj) {
var _ix = 0, _ui_prop = [], _key_field_idx = -1, aui = ArubaQuery.ui_svc;
var device_type = src[0]["datasrc"]["device_type"], key_field = aui["devList"][device_type]["key_field"];
var field_names = src[0]["datasrc"]["field_name"].split(" ");
var table_columns = obj["columns"].join(",");
var _rslt = clone(this._rslt);
_rslt["name"] = src[0]["qname"];
_rslt["component_title"] = obj["component_title"];
_rslt["title_position"] = "top";
_rslt["data"]["total"] = false;
for (_ix = 0; _ix < field_names.length; _ix++) {
var _field_name = field_names[_ix];
if (_field_name === key_field) {
_key_field_idx = _ix;
}
if (!WebUtil.in_array(_field_name, table_columns)) {
continue;
}
_ui_prop.push(aui.getUiProperty(_field_name, device_type));
var _lbl_field = _ui_prop[_ix]["field_list"]["display_props"]["display_string"];
if(_rslt["data"]["columns"][_field_name] == null) {
_rslt["data"]["columns"][_field_name] = {};
}
_rslt["data"]["columns"][_field_name]["label"] = _lbl_field;
_rslt["data"]["columns"][_field_name]["colid"] = _ix;
_rslt["data"]["columns"][_field_name]["data_type"] = "case_insensitive_string";
_rslt["data"]["columns"][_field_name]["device_type"] = device_type;
_rslt["data"]["columns"][_field_name]["field_name"] = _field_name;
_rslt["data"]["columns"][_field_name]["min_width"] = "";
_rslt["data"]["columns"][_field_name]["max_width"] = "";
_rslt["data"]["columns"][_field_name]["color"] = "default";
_rslt["data"]["columns"][_field_name]["left_click"] = {};
if (_ix == 0) {
basename = aui.getBasenameByDeviceType(device_type + "_property");
_rslt["data"]["columns"][_field_name]["left_click"]["ability"] = true;
_rslt["data"]["columns"][_field_name]["left_click"]["event_type"] = "openPage";
_rslt["data"]["columns"][_field_name]["left_click"]["target_id"] = basename;
_rslt["data"]["columns"][_field_name]["left_click"]["event_id"] = basename;
_rslt["data"]["columns"][_field_name]["left_click"]["use_key_row"] = true;
} else {
_rslt["data"]["columns"][_field_name]["left_click"]["ability"] = false;
}
}
var data_ix = out_obj[src[0]["qname"]];
for (_ix = 0; _ix < data_ix["list_response"]["row"].length; _ix++) {
var _row_data = data_ix["list_response"]["row"][_ix], _tmprow = [];
for (var _ixr = 0; _ixr < obj["columns"].length; _ixr++) {
var _wobj = clone(this._wobj);
_wobj["data_type"] = _ui_prop[_ixr]["field_list"]["data_type"];
_wobj["formatting"] = aui.setUiProperty(_ui_prop[_ixr], "formatting");
_wobj["key_field_value"] = _key_field_idx > -1 ? _row_data[_key_field_idx] : "";
_wobj["value"] = aui.getDataValue(_ui_prop[_ixr], _row_data[_ixr]);
_tmprow.push(_wobj);
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
this._usg_brkdn_query = {
"datasrc":{
"device_type": "",
"query_type": "list",
"field_name": ""
},
"filter": [],
"name": "",
"type": "usage_breakdown"
};
this._brkdn_dtls_data = [
[
{
"label": "Tx Time:",
"color": "default",
"value": "<value>% of total"
},
{
"label": "Retries:",
"color": "grey",
"field_name": "tx_data_transmitted_retried",
"value": "<value>"
}
],
[
{
"label": "Rx Time:",
"color": "default",
"value": "<value>% of total"
},
{
"label": "Rx Frames (to me):",
"color": "grey",
"field_name": "rx_data",
"value": "<value>"
},
{
"label": "Rx Frames (others):",
"color": "grey",
"field_name": "rx_data_others",
"value": "<value>"
}
],
[
{
"label": "Interference:",
"color": "default",
"value": "<value>% of total"
}
],
[
{
"label": "Available on channel:",
"color": "default",
"value": "<value>%"
}
]
];
this._usg_brkdn_rslt = {
"name": "",
"result": "SUCCESS",
"type": "usage_breakdown",
"data_type": "",
"data": []
};
this._usg_brkdn = {
"formatting": "",
"display": "fixed_distribution",
"value": [],
"left_click": {
"ability": false,
"event_id": "",
"event_target": "",
"target_id": ""
},
"right_click": {
"ability": false,
"trendable": false,
"distributable": {
"ability": false,
"dist_by": []
}
},
"breakdown_details": []
};
this._brkdn_dtls = {
"label": "",
"value": "",
"color": "default",
"left_click": {
"ability": false,
"event_id": "",
"event_target": "",
"target_id": ""
},
"right_click": {
"ability": false,
"trendable": false,
"distributable": {
"ability": false,
"dist_by": []
}
}
};
this.getUsageBreakdownData = function(qname, data) {
var idx = 0, _ix = 0, i = 0, datasrc = [];
_ix = datasrc.push(clone(this._usg_brkdn_query));
if(data["datasrc"]["device_type"] != "") {
datasrc[_ix - 1]["datasrc"]["device_type"] = data["datasrc"]["device_type"];
} else {
datasrc[_ix - 1]["datasrc"]["device_type"] = "radio";
}
if(data["datasrc"]["field_name"] != "") {
datasrc[_ix - 1]["datasrc"]["field_name"] = data["datasrc"]["field_name"];
} else {
datasrc[_ix - 1]["datasrc"]["field_name"] = "current_channel_utilization";
}
datasrc[_ix - 1]["name"] = "query_usage_breakdown";
datasrc[_ix - 1]["filter"] = data["filter"];
datasrc[_ix - 1]["qname"] = qname;
datasrc[_ix - 1]["custom"] = true;
if(data["datasrc"]["field_name"] == "client_phy_type") {
datasrc["query_type"] = "distribution";
datasrc[_ix - 1]["datasrc"]["query_type"] = "distribution";
this.show_breakdown = data.datasrc.show_breakdown;
var filter_list = { dtype: "radio", name: "radio_band", value: "1" };
data.filter.filter_list = new Array();
if(data["datasrc"]["show_breakdown"]["breakdown"].indexOf("b") >= 0)
filter_list["value"] = "0";
data.filter.filter_list.push(filter_list);
}
if (data["datasrc"]["field_name"] == "current_channel_utilization") {
for (idx = 0; idx < this._brkdn_dtls_data.length; idx++) {
for (i = 0; i < this._brkdn_dtls_data[idx].length; i++) {
if (this._brkdn_dtls_data[idx][i]["field_name"]) {
_ix = datasrc.push(clone(datasrc[_ix - 1]));
datasrc[_ix - 1]["name"] = "query_usage_breakdown_" + idx + "_" + i;
datasrc[_ix - 1]["datasrc"]["field_name"] = this._brkdn_dtls_data[idx][i]["field_name"];
}
}
}
}
return datasrc;
}
this.mapUsageBreakdownData = function(src, out_obj) {
var _wobj = 0, aui = ArubaQuery.ui_svc, fname = src[0]["datasrc"]["field_name"];
var _rslt = clone(this._usg_brkdn_rslt);
_rslt["name"] = src[0]["qname"];
var _ui_props = aui.getUiProperty(src[0]["datasrc"]["field_name"], src[0]["datasrc"]["device_type"]);
var _array_details = _ui_props["field_list"]["array_details"];
var _val_array;
if(typeof( out_obj["query_usage_breakdown"]["list_response"]) != "undefined") {
_val_array = out_obj["query_usage_breakdown"]["list_response"]["row"][0][0].split(",");
} else if(typeof( out_obj["query_usage_breakdown"]["distribution_response"]) != "undefined" && fname == "client_phy_type") {
_array_details = {};
_val_array = new Array();
var resp = out_obj["query_usage_breakdown"]["distribution_response"];
var _data_details = clone(aui.getDataDetails(_ui_props, out_obj["query_usage_breakdown"]["type"]));
var _tmp_data = new Array();
for(var key in this.show_breakdown["breakdown"]) {
_array_details[this.show_breakdown["breakdown"][key]] = {};
}
for(key in _data_details) {
value = 0;
if(this.show_breakdown["breakdown"].indexOf(_data_details[key]['identifier']) < 0)
continue;
_array_details[_data_details[key]['identifier']] = _data_details[key];
for(_j = 0; _j < resp.data.length; _j++) {
if(_data_details[key] && resp.data[_j]["value"] == _data_details[key]["value"]) {
value = resp.data[_j]["count"];
}
}
_val_array[this.show_breakdown["breakdown"].indexOf(_data_details[key]['identifier'])] = value;
}
}
var _usg_data = [], _cnt = 0, _total_val = 0;
for (var _ui = 0; _val_array && _ui < _val_array.length; _ui++) {
_total_val += parseInt(_val_array[_ui]);
}
for(_ix in _array_details) {
var _div_value = ((_val_array && _val_array[_cnt] == 0 || _total_val == 0) ? 0 : ((parseInt(_val_array[_cnt]) / _total_val) * 100).toFixed(0));
_usg_data.push({
"value": _div_value,
"label": _array_details[_ix]["breakdown_display_string"] || _array_details[_ix]["display_string"],
"color": _array_details[_ix]["color_code"]
});
_cnt++;
}
var _wobj_0 = clone(this._usg_brkdn);
_wobj_0["container_title"]= _ui_props.disp_prop.display_string;
_rslt["data"].push(_wobj_0);
var _wobj_1 = {
"component_title": "",
"data": []
};
_rslt["data"].push(_wobj_1);
for(_ix = 0; _ix < _usg_data.length; _ix++) {
_wobj_0["value"].push({
"value": _usg_data[_ix]["value"],
"color": _usg_data[_ix]["color"]
});
_wobj = clone(this._usg_brkdn);
for (_ui = 0; _ui < _usg_data.length; _ui++) {
_wobj["value"].push({
"value": _usg_data[_ui]["value"],
"color": (_ui == _ix ? _usg_data[_ui]["color"] : "white")
});
}
if (src[0]["datasrc"]["field_name"] == "current_channel_utilization") {
for (var i = 0; i < this._brkdn_dtls_data[_ix].length; i++) {
var brkdn_dtl = clone(this._brkdn_dtls);
brkdn_dtl["label"] = this._brkdn_dtls_data[_ix][i]["label"];
brkdn_dtl["color"] = this._brkdn_dtls_data[_ix][i]["color"];
if (this._brkdn_dtls_data[_ix][i]["field_name"]) {
brkdn_dtl["value"] = this._brkdn_dtls_data[_ix][i]["value"].replace("<value>",
out_obj["query_usage_breakdown_" + _ix + "_" + i]["list_response"]["row"][0][0]);
} else {
brkdn_dtl["value"] = this._brkdn_dtls_data[_ix][i]["value"].replace("<value>",
_usg_data[_ix]["value"]);
}
_wobj["breakdown_details"].push(brkdn_dtl);
}
} else if(src[0]["datasrc"]["field_name"] == "client_phy_type") {
var brkdn_dtl = clone(this._brkdn_dtls);
brkdn_dtl["label"] = _usg_data[_ix]["label"];
brkdn_dtl["color"] = (_val_array[_ix] != "" && parseInt(_val_array[_ix]) > 0) ? _usg_data[_ix]["color"] : "default";
brkdn_dtl["percentage"] = _usg_data[_ix]["value"];
brkdn_dtl["value"] = (_val_array[_ix] || 0);
brkdn_dtl.filter = { "filter_list" : [], "filter_prop" : { "operator" : "and" } };
brkdn_dtl.filter.filter_list.push({
"name":src[0]["datasrc"]["field_name"],
"operator":"equals",
"value":_array_details[this.show_breakdown["breakdown"][_ix]]["value"]
});
_wobj["breakdown_details"].push(brkdn_dtl);
} else {
var brkdn_dtl = clone(this._brkdn_dtls);
brkdn_dtl["label"] = _usg_data[_ix]["label"];
brkdn_dtl["color"] = _usg_data[_ix]["color"];
brkdn_dtl["value"] = _usg_data[_ix]["value"] + "% ("+(_val_array[_ix] || 0)+")";
_wobj["breakdown_details"].push(brkdn_dtl);
}
_wobj_1["data"].push(_wobj);
}
return _rslt;
}
this.getStationChecklist = function(qname, data) {
var aui = ArubaQuery.ui_svc;
var columns = ['checklist'];
var odata   = [
{'sta':'client_health'},
{'sta':'snr'},
{'sta':'speed'},
{'sta':'max_negotiated_rate'},
{'sta':'avg_data_rate'},
{'sta':'total_data_throughput'},
{'sta':'total_data_frames'},
];
var olabel   = {
};
var idx=0, _ix=0, i=0, datasrc=[];
for(idx=0; idx<odata.length; idx++) {
for(i in odata[idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = odata[idx][i];
var qualitativeField = aui.getQualitativeField(odata[idx][i],i);
if( qualitativeField != null)
datasrc[(_ix-1)]["datasrc"]["field_name"] +=  ' ' + qualitativeField;
if(olabel[i+"."+odata[idx][i]] != null) {
datasrc[(_ix-1)]["datasrc"]["disp_string"] = olabel[i+"."+odata[idx][i]];
}
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_"+idx+"_"+i;
datasrc[(_ix-1)]["filter"] = data["filter"];
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
datasrc[(_ix-1)]["datasrc"]["accept_filters"] = data["datasrc"]["accept_filters"];
}
}
return datasrc;
}
this.mapStationChecklist = function(src, out_obj) {
var _columns = ['description', 'value'];
var filters = [
{'snr':
{'op':"less_than_or_equal", "val":'35'}
},
{'speed':
{'op':"less_than_or_equal", "val":'36000000'}
},
{'avg_data_rate':
{'op':"less_than_or_equal", "val":'24000000'}
}
]
var _out = this.mapListQueryToChecklist(src, out_obj, _columns, filters);
return _out;
}
this.getRadioChecklist = function(qname, data) {
var columns = ['checklist'];
var odata   = [
{'radio':'arm_ch_qual'},
{'radio':'noise_floor'},
{'radio':'channel_busy'},
{'radio':'channel_interference'},
{'radio':'sta_count'}
];
var idx=0, _ix=0, i=0, datasrc=[];
for(idx=0; idx<odata.length; idx++) {
for(i in odata[idx]) {
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = i;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = odata[idx][i];
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_"+idx+"_"+i;
datasrc[(_ix-1)]["filter"] = data["filter"];
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
}
}
return datasrc;
}
this.mapRadioChecklist = function(src, out_obj) {
var _columns = ['description', 'value'];
var _out = this.mapListQueryToChecklist(src, out_obj, _columns);
return _out;
}
this.mapListQueryToChecklist = function(src, out_obj, columns, filters) {
var _ix = 0, _rix = 0, _threshold = "dist_bad", _key = "list_response";
var _rslt = clone(this._rslt);
var _imgs = {
"good":"/images/checkMark.gif",
"bad":"/images/redArrow.gif"
};
_rslt["type"] = "checklist";
_rslt["data"]["total"] = false;
for(_ix=0; _ix<columns.length; _ix++) {
_rslt["data"]["columns"][columns[_ix]] = clone(this._tmpl);
_rslt["data"]["columns"][columns[_ix]]["label"] = "";
_rslt["data"]["columns"][columns[_ix]]["colid"] = _ix;
}
for(_ix=0; _ix<src.length; _ix++) {
var _source  = src[_ix]["datasrc"], aui = ArubaQuery.ui_svc;
var _ui_prop = aui.getUiProperty(_source["field_name"].split(' ')[0], _source["device_type"]);
var qualUiProp = _ui_prop;
var requestedCols = _source['field_name'].split(' ');
var _resp    = out_obj[src[_ix]["name"]][_key];
if(_resp == null) continue;
var _fname   = _resp["header"][0];
var _tmprows = [], _lix;
if(_resp['row'].length > 0) {
var _value   = _resp["row"][0][0];
var qualitativeVal = _value;
if(requestedCols.length > 1) {
qualUiProp = aui.getUiProperty(requestedCols[1],_source['device_type']);
qualitativeVal = _resp['row'][0][1];
}
for(_rix=0; _rix<columns.length; _rix++) {
if(_rix == 0) {
_lix = _tmprows.push(clone(this._dtmpl));
_tmprows[_rix]["value"] = aui.getUiDispString(_ui_prop["disp_prop"]);
if(src[_ix]["datasrc"]["disp_string"] != null) {
_tmprows[_rix]["value"] = src[_ix]["datasrc"]["disp_string"];
}
_tmprows[_rix]["data_type"] = "case_insensitive_string";
} else if(_rix == 1) {
_lix = _tmprows.push(clone(this._dtmpl));
_tmprows[_rix]["value"]      = _value;
_tmprows[_rix]["display"]    = "default";
_tmprows[_rix]["data_type"]  = "";
_tmprows[_rix]["formatting"] = aui.setUiProperty(_ui_prop, "formatting");
_tmprows[_rix]["color"]      = aui.setUiProperty(qualUiProp, "color", {"enable":true, "value":qualitativeVal});
aui.setUiPercentValues(_tmprows[_rix], _ui_prop);
}
}
}
_rslt["data"]["rows"].push(clone(_tmprows));
}
return _rslt;
}
this.mapListQueryToLinkTable = function(src, obj) {
var _ix = 0, _rix = 0, _key = "", aui = ArubaQuery.ui_svc;
var _disp_str = obj["disp_str"], _lbl_str = obj["lbl_str"];
var _data = obj["data"], _columns = obj["columns"];
var _data_header = _data["header"], _data_rows = _data["row"];
var _rslt = clone(this._rslt);
if(obj["title"]) {
_rslt["component_title"] = obj["title"];
}
if(obj["title_position"]) {
_rslt["title_position"] = obj["title_position"];
}
if(obj["total"] != null) {
_rslt["data"]["total"] = obj["total"];
}
for(_ix=0; _ix<_data_header.length; _ix++) {
for(_key in _columns) {
if(_data_header[_ix].match(_columns[_key]["key"])) {
_columns[_key]["column"].push(
{"field_name":_data_header[_ix], "idx":_ix}
);
}
}
}
var _lix = 0, _device_type = src[0]["datasrc"]["device_type"];
var _no_cols = _columns.length, _no_rows = Math.ceil(_data_header.length / _no_cols);
for(_cix=0; _cix<=_no_cols; _cix++) {
if(_cix == 0) {
_rslt["data"]["columns"][_lbl_str[_rix]] = clone(this._tmpl);
_rslt["data"]["columns"][_lbl_str[_rix]]["field_name"] = "";
_rslt["data"]["columns"][_lbl_str[_rix]]["label"]      = _disp_str[_rix];
_rslt["data"]["columns"][_lbl_str[_rix]]["left_click"]["ability"] = false;
} else {
var _col_index = _cix - 1;
var _col_key = _columns[_col_index];
_rslt["data"]["columns"][_col_key["key"]] = clone(this._tmpl);
_rslt["data"]["columns"][_col_key["key"]]["field_name"] = "";
_rslt["data"]["columns"][_col_key["key"]]["label"]      = _col_key["label"];
if(obj["comps"] && obj["comps"][_cix]) {
_rslt["data"]["columns"][_col_key["key"]]["left_click"]["ability"] = true;
_rslt["data"]["columns"][_col_key["key"]]["left_click"]["source_id"] = obj["comps"][_cix];
}
if(obj["click_redirect"] != null && obj["click_redirect"] == true) {
_rslt["data"]["columns"][_col_key["key"]]["left_click"] = {
"ability":true,
"event_type":"openPage",
"event_id":obj["comps"][_cix],
"target_id":obj["comps"][_cix],
"use_key_row":false
}
}
}
}
for(_rix=0; _rix<_no_rows; _rix++) {
var _tmprow = [];
for(_cix=0; _cix<=_no_cols; _cix++) {
_lix = _tmprow.push(clone(this._dtmpl));
if(_cix == 0) {
_tmprow[(_lix-1)]["value"]     = _disp_str[(_rix+1)];
_tmprow[(_lix-1)]["data_type"] = "case_insensitive_string";
_tmprow[(_lix-1)]["icon"] = {
"show":true,
"src":""
}
} else {
var _col_id = _columns[(_cix-1)]["column"][_rix]["idx"];
_tmprow[(_lix-1)]["data_type"] = "unsigned_number";
_tmprow[(_lix-1)]["value"] = _data_rows[0][_col_id];
var _tmp_filter = AQS.ai.getBuiltInFilters(
{"field_name":_data_header[_col_id]});
if(_tmp_filter != null) {
if(_tmprow[(_lix-1)]["filters"] == null) {
_tmprow[(_lix-1)]["filters"] = [];
}
_tmprow[(_lix-1)]["filters"] = _tmprow[(_lix-1)]["filters"].concat(clone(_tmp_filter));
if(_tmp_filter["global_operator"] != null) {
_tmprow[(_lix-1)]["filters"]["global_operator"] = _tmp_filter["global_operator"];
}
}
}
}
_rslt["data"]["rows"].push(clone(_tmprow));
}
return _rslt;
}
this.getRadioPotentialIssues = function(qname, data) {
var idx=0, _ix=0, i=0, datasrc=[];
var _device_type = "network";
var _columns = [
'radio_count_high_noise_floor_2_4_ghz', 'radio_count_high_noise_floor_5_ghz',
'radio_count_busy_channel_2_4_ghz', 'radio_count_busy_channel_5_ghz',
'radio_count_high_interfernce_2_4_ghz', 'radio_count_high_interference_5_ghz',
'radio_count_high_client_density_2_4_ghz', 'radio_count_high_client_density_5_ghz'
];
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = _device_type;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = _columns.join(" ");
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_radio_pot_"+idx+"_"+i;
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
return datasrc;
}
this.mapRadioPotentialIssues = function(src, out_obj) {
var _data  = out_obj[src[0].name]["list_response"];
var _disp_str = [" ", "High noise floor", "Busy channel", "High interference",
"High client association"];
var _lbl_str  = ["empty", "high_noise_floor", "busy_channel",
"high_channel_interference", "high_client_density"];
var _r_comps  = ["", "cont_access_points_radios_potential_issues_linktable",
"cont_access_points_radios_potential_issues_linktable"];
var _columns = [
{'label':'2.4 GHz', 'key':'_2_4_ghz', 'column':[]},
{'label':'5 GHz', 'key':'_5_ghz', 'column':[]}
];
var obj = {
"data":_data,
"disp_str":_disp_str,
"lbl_str":_lbl_str,
"comps":_r_comps,
"total":false,
"columns":_columns
}
var _rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
}
this.getUsageRadio = function(qname, data) {
var _device_type = "network";
var _columns = [
'sta_count_2_4_ghz', 'sta_count_5_ghz',
];
var idx=0, _ix=0, i=0, datasrc=[];
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = _device_type;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = _columns;
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_sta_pot_"+(_ix-1)+"_"+i;
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = _device_type;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = _columns[_ix - 1];
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_sta_pot_"+(_ix-1)+"_"+i;
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
return datasrc;
}
this.mapUsageRadio = function(src, out_obj) {
var _data  = out_obj[src[0].name]["list_response"];
var _disp_str = ["", "Clients"];
var _lbl_str  = ["empty", "clients"];
var _columns = [
{'label':'2.4 GHz', 'key':'_2_4_ghz', 'column':[]},
{'label':'5 GHz', 'key':'_5_ghz', 'column':[]}
];
var _r_comps  = ["", "cont_usage_radios",
"cont_usage_radios"];
var obj = {
"data":_data,
"disp_str":_disp_str,
"lbl_str":_lbl_str,
"comps":_r_comps,
"total":false,
"columns":_columns
}
var _rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
}
this.getStaPotentialIssues = function(qname, data) {
var _device_type = "network";
var _columns = [
'sta_count_low_snr_2_4_ghz', 'sta_count_low_snr_5_ghz',
'sta_count_low_speed_2_4_ghz', 'sta_count_low_speed_5_ghz',
'sta_count_low_data_rate_2_4_ghz', 'sta_count_low_data_rate_5_ghz'
];
var idx=0, _ix=0, i=0, datasrc=[];
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = _device_type;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = _columns.join(" ");
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_sta_pot_"+idx+"_"+i;
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
return datasrc;
}
this.mapStaPotentialIssues = function(src, out_obj) {
var _data  = out_obj[src[0].name]["list_response"];
var _disp_str = [" ", "Low SNR", "Low speed", "Low goodput"];
var _lbl_str  = ["empty", "low_snr", "low_speed", "low_data_rate"];
var _columns = [
{'label':'2.4 GHz', 'key':'_2_4_ghz', 'column':[]},
{'label':'5 GHz', 'key':'_5_ghz', 'column':[]}
];
var _r_comps  = ["", "cont_clients_potential_issues_linktable",
"cont_clients_potential_issues_linktable"];
var obj = {
"data":_data,
"disp_str":_disp_str,
"lbl_str":_lbl_str,
"comps":_r_comps,
"total":false,
"columns":_columns
}
var _rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
}
this.getApUsageSummary = function(qname, data) {
var _device_type = "network";
var _columns = [
'radio_count_low_usage', 'radio_count',
'sta_count_low_usage', 'sta_count'
];
var idx=0, _ix=0, i=0, datasrc=[];
_ix = datasrc.push(clone(this._tpl_src));
datasrc[(_ix-1)]["datasrc"]["device_type"] = _device_type;
datasrc[(_ix-1)]["datasrc"]["field_name"]  = _columns.join(" ");
datasrc[(_ix-1)]["datasrc"]["query_type"]  = "list";
datasrc[(_ix-1)]["name"]   = "query_sta_pot_"+idx+"_"+i;
datasrc[(_ix-1)]["qname"]  = qname;
datasrc[(_ix-1)]["custom"] = true;
return datasrc;
}
this.getFirewallSummaryLink = function(qname,data) {
return qname;
}
this.getTotalAndFilterTraffic = function(qname, data) {
var _ix = 0, datasrc = [];
_ix = datasrc.push(clone(this._tpl_src));
datasrc[_ix -1]["datasrc"]  = clone(data["datasrc"]);
datasrc[_ix -1]["datasrc"]["query_type"] = "list";
datasrc[_ix -1]["filter"]["filter_list"] = [];
datasrc[_ix -1]["name"]     = data["name"];
datasrc[_ix -1]["qname"]    = data["name"];
datasrc[_ix -1]["type"]    = "tree_chart";
_ix = datasrc.push(clone(this._tpl_src));
datasrc[_ix -1]["datasrc"]  = clone(data["datasrc"]);
datasrc[_ix -1]["datasrc"]["query_type"] = "list";
datasrc[_ix -1]["name"]     = data["name"]+"_1";
datasrc[_ix -1]["filter"]["filter_list"] = [];
if(data["filter"]) {
datasrc[_ix -1]["filter"] = data["filter"];
}
if (data["datasrc"]["filters"]!=null){
datasrc[_ix -1]["filter"]["filter_list"].push(data["datasrc"]["filters"]["filter"]);
}
datasrc[_ix -1]["qname"]    = data["name"];
datasrc[_ix -1]["type"]    = "tree_chart";
return datasrc;
}
this.mapTotalAndFilterTraffic = function(src, out_obj) {
var total_value = null, filtered_value = null;
if(out_obj["fw_porfidio_filter_text"]){
total_value = out_obj["fw_porfidio_filter_text"]["list_response"]["filtered_rows_aggregate"][2] || 0;
filtered_value = out_obj["fw_porfidio_filter_text_1"]["list_response"]["filtered_rows_aggregate"][2] || 0;
}else if(out_obj["fw_porfidio_dpi_disabled_filter_text"]){
total_value = out_obj["fw_porfidio_dpi_disabled_filter_text"]["list_response"]["filtered_rows_aggregate"][2] || 0;
filtered_value = out_obj["fw_porfidio_dpi_disabled_filter_text_1"]["list_response"]["filtered_rows_aggregate"][2] || 0;
}else if(out_obj["fw_summary_filter_text"]){
total_value = !total_value ? out_obj["fw_summary_filter_text"]["list_response"]["filtered_rows_aggregate"][2] || 0 : total_value;
filtered_value = !filtered_value ? out_obj["fw_summary_filter_text_1"]["list_response"]["filtered_rows_aggregate"][2] || 0 : filtered_value;
}else{
total_value = out_obj["fw_porfidio_wc_filter_text"]["list_response"]["filtered_rows_aggregate"][2] || 0;
filtered_value = out_obj["fw_porfidio_wc_filter_text_1"]["list_response"]["filtered_rows_aggregate"][2] || 0;
}
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
component_title:'',
data_type:"",
label:'',
data:[
{
category: "",
label:'',
data_type:'unsigned_number',
device_type: "fw_visibility_rec",
display: "default",
field_name: "fw_total_bytes",
formatting: "kmg",
totalValue: total_value,
filteredValue: filtered_value,
color: 'default',
unit:undefined,
display_non_zero_filter : true
}
]
}
};
this.getGeolocationAcl = function () {
var self = this;
var result = {
inbound: [],
outbound: []
};
var cmd = 'show ip access-list global-geolocation-acl';
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + '?' + cmd);
var error = WebUtil.isError(xDoc);
if (error) {
return result;
}
var $commandResult = $(xDoc);
var $tableRows = $commandResult.find('t r');
$tableRows.each(function (index, row) {
var $row = $(row);
var $priority = $row.find('c:nth-child(1)');
var $denyAction = $row.filter(':has(c:nth-child(2):contains("' + self.GEOLOCATION_ACL_ACTION.DENY.value + '"))');
var $direction = $row.find('c:nth-child(3)');
var $location = $row.find('c:nth-child(4)');
var rule = {
priority: parseInt($.trim($priority.text()), 10),
action: $denyAction.length !== 0 ? self.GEOLOCATION_ACL_ACTION.DENY : self.GEOLOCATION_ACL_ACTION.ALLOW,
direction: $.trim($direction.text()),
location: $.trim($location.text())
};
if (rule.location === 'any') {
rule.isAny = true;
}
result[rule.direction === 'from' ? 'inbound' : 'outbound'].push(rule);
});
return result;
};
this.GEOLOCATION_ACL_ACTION = {
UNDEFINED: {id: 0},
ALLOW: {id: 1, value: 'permit'},
DENY: {id: 1, value: 'deny'}
};
this.isCountryAllowed = function (countryName, geolocationAclRules) {
var result = this.GEOLOCATION_ACL_ACTION.ALLOW;
$.safeEach(geolocationAclRules, function (index, rule) {
if (rule.isAny || rule.location === countryName) {
result = rule.action;
return false;
}
});
return result === this.GEOLOCATION_ACL_ACTION.ALLOW;
};
this.applyGeolocationAclChange = function (actionToApply, direction, countryName, geolocationAclRules) {
var self = this,
commands = [],
addDefaultRule = true;
$.safeEach(geolocationAclRules, function (index, rule) {
var cmdDef = self.getGeolocationAclCommand(countryName, actionToApply, rule);
if (cmdDef) {
if (cmdDef.cmd) {
commands.push(cmdDef);
}
if (!cmdDef.isRemove) {
addDefaultRule = false;
return false;
}
}
});
if (addDefaultRule && actionToApply !== this.GEOLOCATION_ACL_ACTION.ALLOW) {
commands.push({
cmd: this.getGeolocationAclCliCommand(actionToApply.value, direction, countryName, 1, false)
});
}
$.safeEach(commands, function (index, cmdDef) {
var xDoc = WebUtil.execXml(WebUtil.execCommandContextXml + '?' + cmdDef.cmd);
var error = WebUtil.isError(xDoc);
if (error) {
window.console.log('Failed to apply CLI command: ' + cmdDef.cmd + '. Error: ' + error);
}
});
};
this.getGeolocationAclCliCommand = function (action, direction, location, position, isRemove) {
if (isRemove) {
action = 'no ' + action;
}
var positionVal = isRemove ? '' : ' position ' + position;
return 'ip access-list geolocation "global-geolocation-acl" ' + action + ' ' + direction + ' country "' + location + '"' + positionVal;
};
this.getGeolocationAclCommand = function (countryName, actionToApply, geolocationAclRule) {
if (geolocationAclRule.isAny) {
if (geolocationAclRule.action === actionToApply) {
return { cmd: null };
}
return {
cmd: this.getGeolocationAclCliCommand(actionToApply.value, geolocationAclRule.direction, countryName, 1, false)
}
}
if (geolocationAclRule.location === countryName) {
if (geolocationAclRule.action === actionToApply) {
return { cmd: null };
}
return {
cmd: this.getGeolocationAclCliCommand(geolocationAclRule.action.value, geolocationAclRule.direction, geolocationAclRule.location, geolocationAclRule.priority, true),
isRemove: true
}
}
return null;
};
this.getFirewallTrafficMap = function (qname, data) {
var queryParams = [
{
'datasrc': {
'device_type': 'fw_traffic_by_country_and_application',
'field_name': 'app_category_id app_category_name fw_ip_geo_ctry_code_alpha_2 fw_ip_geo_ctry_desc fw_tx_bytes fw_rx_bytes fw_session_count',
'requestType': 'name_value_pair',
'query_type': 'list'
},
'filter': {
'filter_prop': {
'operator': 'and'
},
'filter_list': [{ name: 'fw_session_count', operator: 'greater_than', value: 0}]
},
'qname': qname,
'name': qname,
'type': 'map_traffic'
}
];
this.addGetCountriesQuery(queryParams, qname, 'map_traffic');
return queryParams;
};
this.mapFirewallTrafficMap = function (src, out_obj) {
var self = this;
this.setCountriesMapping(src, out_obj);
var geolocationAclRulesByDirection = this.getGeolocationAcl();
var name = src[0].name;
return {
name: src[0].name,
result: out_obj[name].result,
type: src[0].datasrc.requestType,
component_title: '',
data_type: '',
label: '',
data: out_obj[name].list_response,
countriesMapping: this.countriesMapping,
api: {
isInboundTrafficAllowed: function (countryName) {
return self.isCountryAllowed(countryName, geolocationAclRulesByDirection.inbound);
},
isOutboundTrafficAllowed: function (countryName) {
return self.isCountryAllowed(countryName, geolocationAclRulesByDirection.outbound);
},
allowInboundCountryTraffic: function (countryName) {
return self.applyGeolocationAclChange(self.GEOLOCATION_ACL_ACTION.ALLOW, 'from', countryName, geolocationAclRulesByDirection.inbound);
},
allowOutoundCountryTraffic: function (countryName) {
return self.applyGeolocationAclChange(self.GEOLOCATION_ACL_ACTION.ALLOW, 'to', countryName, geolocationAclRulesByDirection.outbound);
},
blockInboundCountryTraffic: function (countryName) {
return self.applyGeolocationAclChange(self.GEOLOCATION_ACL_ACTION.DENY, 'from', countryName, geolocationAclRulesByDirection.inbound);
},
blockOutoundCountryTraffic: function (countryName) {
return self.applyGeolocationAclChange(self.GEOLOCATION_ACL_ACTION.DENY, 'to', countryName, geolocationAclRulesByDirection.outbound);
}
}
};
};
this.getFirewallThreatsMap = function(qname, data) {
var queryParams = [
{
'datasrc': {
'device_type': 'fw_ip_reputation_geo_location',
'field_name': 'fw_ip_geo_ctry_code_alpha_2 fw_ip_geo_ctry_desc fw_ip_rep_thrt_msk fw_ip_rep_thrt_desc fw_session_count',
'requestType': 'name_value_pair',
'query_type': 'list'
},
'filter': {
'filter_prop': {
'operator': 'and'
},
'filter_list': [{ name: 'fw_session_count', operator: 'greater_than', value: 0}]
},
'qname': qname,
'name': qname,
'type': 'map_threats'
}
];
this.addGetCountriesQuery(queryParams, qname, 'map_threats');
return queryParams;
};
this.mapFirewallThreatsMap = function(src, out_obj) {
this.setCountriesMapping(src, out_obj);
var name = src[0].name;
return {
name: name,
result: out_obj[name].result,
type: src[0].datasrc.requestType,
component_title: '',
data_type: '',
label: '',
data: out_obj[name].list_response,
countriesMapping: this.countriesMapping
}
};
this.addGetCountriesQuery = function (queries, qname, type) {
if (!this.countriesMapping) {
queries.push({
'datasrc': {
'device_type': 'fw_geo_location_table',
'field_name': 'fw_ip_geo_ctry_code_alpha_2 fw_ip_geo_ctry_desc',
'requestType': 'name_value_pair',
'query_type': 'list'
},
'qname': qname,
'name': 'countriesList',
'type': type
});
}
};
this.setCountriesMapping = function (response_src, response_out_obj) {
var currCountriesMapping;
if (!this.countriesMapping) {
if (response_src[1]) {
var countriesList = response_out_obj.countriesList;
if (countriesList) {
currCountriesMapping = this.mapTableResponse(countriesList.list_response, 'fw_ip_geo_ctry_code_alpha_2');
}
}
if (currCountriesMapping) {
this.countriesMapping = currCountriesMapping;
}
}
};
this.mapTableResponse = function (tableResponse, idColName) {
if (!tableResponse || !tableResponse.row) {
window.console.error('mapping a table response requires rows of elements');
return null;
}
var idColIdx = null;
$.safeEach(tableResponse.header, function (index, colName) {
if (colName === idColName) {
idColIdx = index;
return false;
}
});
if (idColIdx == null) {
window.console.error('mapping the table response requires the name of the ID column ' + idColName);
return null;
}
var mapping = {};
$.safeEach(tableResponse.row, function (colIndex, row) {
var idValue = row[idColIdx],
values = {};
$.safeEach(row, function (colIndex, value) {
var colName = tableResponse.header[colIndex];
values[colName] = value;
});
mapping[idValue] = values;
});
return mapping;
};
this.getUsageAppBySessionSummaryLink = function(qname,data) {
return qname;
}
this.getEnableFirewallVisibilityText = function(qname,data) {
return qname;
}
this.getEnableDPIText = function(qname,data) {
return qname;
}
this.getEnableWebCCText = function(qname,data) {
return qname;
}
this.getEnableIPClassificationForTrafficText = function(qname,data) {
return qname;
}
this.getEnableIPClassificationForThreatsText = function(qname,data) {
return qname;
}
this.getPefDetailsTable = function(qname,data) {
var currGroupBy = data['datasrc']['group_by'];
var aui = ArubaQuery.ui_svc;
var queryData = [];
var requestedColumns = [];
var groupByAgg = {};
groupByAgg['fields'] = [];
if(aui['devList']['fw_visibility_rec']['device_fields'][currGroupBy]['display_field']) {
var nameField = aui['devList']['fw_visibility_rec']['device_fields'][currGroupBy]['display_field'];
requestedColumns.push(nameField);
groupByAgg['fields'].push({'agg_val':'mapped','field_name':nameField});
} else {
requestedColumns.push(currGroupBy);
groupByAgg['fields'].push({'agg_val':'none','field_name':currGroupBy});
}
requestedColumns.push('fw_total_bytes');
groupByAgg['fields'].push({'agg_val':'sum','field_name':'fw_total_bytes'});
var groupByFields = clone(aui['devList']['fw_visibility_rec']["group_by"]['group_by_fields']);
for(var i=0;i<groupByFields.length;i++) {
if(groupByFields[i] != currGroupBy) {
requestedColumns.push(groupByFields[i]);
groupByAgg['fields'].push({'agg_val':'count_distinct','field_name':groupByFields[i]});
}
}
currQueryData = {};
currQueryData = clone(data);
currQueryData['qname'] = data['name'];
currQueryData['datasrc']['group_by_agg'] = groupByAgg;
currQueryData['datasrc']['query_type'] = 'list';
currQueryData['datasrc']['columns'] = {};
currQueryData['datasrc']['columns']['column'] = requestedColumns;
queryData.push(currQueryData);
return queryData;
}
this.mapPefDetailsTable = function(src,out_obj) {
var aui = ArubaQuery.ui_svc;
return aui.mapOutput(src,out_obj)[0];
}
this.mapFirewallSummaryLink = function(src,out_obj) {
var linkTitles = ['All Users','All Applications','All Destinations','All Roles','All DeviceTypes','All WLANs','All Application Categories'];
var groupByIds = {
'fw_client_ip':{label:'All Users'},
'app_id':{label:'All Applications'},
'fw_dest_alias_id':{label:'All Destinations'},
'client_role_name':{label:'All Roles'},
'client_dev_type':{label:'All DeviceTypes'},
'fw_ingress_id':{label:'All WLANs'},
'app_category_id':{label:'All Application Categories'}
};
var result = {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value:'details_for_apprf',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'pefdetails',
group_by:src[0]['datasrc']['group_by']
},
right_click:{
ability:true,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
};
if(src[0]["filter"]) {
result.data[0].filter = src[0]["filter"];
result.filter = src[0]["filter"];
for(var i=0; i< src[0]["filter"]["filter_list"].length; i++) {
if(src[0]["filter"]["filter_list"][i].name == src[0]['datasrc']['group_by']) {
result.data[0]["left_click"]["group_by"] = "fw_client_ip";
break;
}
}
}
return result;
}
this.mapUsageAppBySessionSummaryLink= function(src,out_obj) {
var linkTitles = ['All Applications', 'All Top Session'];
var groupByIds = {'app_id':{label:'All'}, 'fw_session_id' : { label:'All' } };
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: groupByIds[src[0]['datasrc']['group_by']]['label'],
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'pefdetails',
group_by:src[0]['datasrc']['group_by']
},
right_click:{
ability:true,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
}
}
this.mapUsageTopSessionSummaryLink = function(src,out_obj) {
var linkTitles = ['All Top Session'];
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'',
value: "All",
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'pefSessiondetails',
group_by:""
},
right_click:{
ability:true,
trendable: false,
distributable:{
ability: false,
dist_by: ''
}
}
}
]
}
}
this.mapEnableFirewallVisibilityText  = function(src,out_obj) {
var _model = WebUtil.getSwitchModel();
var page_basename = "fw_summary";
if (!(/^Aruba(?:62|65|32|34|36|60)/.test(_model))) {
if(WebUtil.isFeatureEnabled('dpi')) {
page_basename = "fw_porfidio";
} else {
page_basename = "fw_porfidio_dpi_disabled";
}
} else if( (/^Aruba(?:62|65)/.test(_model))) {
page_basename = "fw_disabled";
}
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'This feature requires that Firewall Visibility be enabled. To enable Firewall Visibility, click',
value: 'here',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id: page_basename
}
}
]
}
}
this.mapEnableDPIText  = function(src,out_obj) {
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:src[0]['datasrc']['disp_title_string'],
label:'',
data:[
{
label:'This feature requires DPI enabled',
value: '',
color: 'default',
formatting: ""
},
{
label:'To enable Deep Packet Inspection,',
value: 'click here',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'fw_porfidio'
}
}
]
}
}
this.mapEnableWebCCText  = function(src,out_obj) {
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'This feature requires that Web Content Classification be enabled. To enable Web Content Classification, click',
value: 'here',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'fw_porfidio_wc'
}
}
]
}
}
this.mapEnableIPClassificationForTrafficText  = function(src,out_obj) {
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'This feature requires that IP Classification be enabled. To enable IP Classification, click',
value: 'here',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'fw_porfidio_traffic_map'
}
}
]
}
}
this.mapEnableIPClassificationForThreatsText  = function(src,out_obj) {
return {
name:src[0]['name'],
result:'SUCCESS',
type:'name_value_pair',
data_type:'CASE_INSENSITIVE_STRING',
component_title:'',
label:'',
data:[
{
label:'This feature requires that IP Classification be enabled. To enable IP Classification, click',
value: 'here',
color: 'default',
formatting: "",
left_click:{
ability:true,
event_type:'openPage',
target_id:'fw_porfidio_threats_map'
}
}
]
}
}
this.getStackViewData = function(qname,data) {
var _device_type = "network";
var queryData = [];
var requiredData = [['stack_node','list',['stack_node_mac_address','stack_node_slot_num','stack_node_state','stack_node_role'],'stackNodesData'],
['stack_topo_neighbor','list',['stack_topo_root_mac stack_topo_root_ifname stack_topo_nbr_mac stack_topo_nbr_ifname'],'stackNeighborsData']];
var i=0;
for(i=0;i<requiredData.length;i++) {
queryData[i] = {};
queryData[i]['datasrc'] = {};
queryData[i]['datasrc']['device_type'] = requiredData[i][0];
queryData[i]['datasrc']['field_name'] = requiredData[i][2].join(' ');
queryData[i]['custom'] = true;
queryData[i]['qname'] = qname;
queryData[i]['name'] =requiredData[i][3];
queryData[i]['type'] = 'stack_view_list';
queryData[i]['datasrc']['query_type'] = 'list';
}
queryData[i] = {};
queryData[i]['datasrc'] = {};
queryData[i]['datasrc']['device_type'] = 'port';
queryData[i]['datasrc']['field_name'] = "lif_name lif_eth_slot lif_eth_port " + data['filter']['filter_list'][0]['value'];
queryData[i]['custom'] = true;
queryData[i]['qname'] = qname;
queryData[i]['name'] = 'portsData';
queryData[i]['type'] = 'stack_view_list';
queryData[i]['datasrc']['query_type'] = 'list';
return queryData;
}
this.mapStackViewData = function(src,out_obj) {
var retObj;
var aui = ArubaQuery.ui_svc;
var selectedPortFields = src[2]['datasrc']['field_name'].split(' ');
var filterField = selectedPortFields[selectedPortFields.length-1];
var chartLegend = [];
var _ui_prop = aui.getUiProperty(filterField,'port');
var _enum_details = aui.getDataDetails(_ui_prop, "list");
for(ixr in _enum_details) {
chartLegend.push(
{
"value":_enum_details[ixr]["display_string"],
"color":_enum_details[ixr]["color_code"],
"img":""
}
);
}
chartLegend.push(
{
'value': 'Stack port',
'color': 'yellow',
'img': ''
});
var stackNodesObject = out_obj['stackNodesData'];
var stackNeighborsObject = out_obj['stackNeighborsData'];
var portsObject = out_obj['portsData'];
var stackNodeMap = {'stack_node_mac_address' : 0,'stack_node_slot_num' : 1,'stack_node_state':2,'stack_node_role':3};
var stackNeighborMap = {'stack_topo_root_mac' : 0,'stack_topo_root_ifname' : 1,'stack_topo_nbr_mac' :2,'stack_topo_nbr_ifname':3};
var portMap = {'lif_name' : 0,'lif_eth_slot' : 1,'lif_eth_port' : 2,'lif_filter_value': 3};
var neighborList = [];
var nodeList = [];
var stackNodeRoleProperties = aui.getUiProperty('stack_node_role','stack_node');
var stackNodeStateProperties = aui.getUiProperty('stack_node_state','stack_node');
var getNodeObjFromSlotNum = function(slotNum) {
for(var currNode in nodeList) {
if(nodeList[currNode]['slotNum'] == slotNum)
return currNode;
}
}
var getSlotNumFromMac = function(macAddr) {
for(var currNode in nodeList) {
if(nodeList[currNode]['macAddr'] == macAddr)
return nodeList[currNode]['slotNum'];
}
return ""
}
if(stackNodesObject['result'] == 'success') {
var stackNodesData = stackNodesObject['list_response']['row'];
for(var i=0;i<stackNodesData.length;i++) {
var currNodeObj = {};
currNodeObj['role'] = stackNodeRoleProperties['field_list']['enum_details'][stackNodesData[i][stackNodeMap['stack_node_role']]]['display_string'];
currNodeObj['state'] = stackNodeStateProperties['field_list']['enum_details'][stackNodesData[i][stackNodeMap['stack_node_state']]]['display_string'];
currNodeObj['slotNum'] = stackNodesData[i][stackNodeMap['stack_node_slot_num']];
currNodeObj['name'] = stackNodesData[i][stackNodeMap['stack_node_slot_num']];
currNodeObj['macAddr'] = stackNodesData[i][stackNodeMap['stack_node_mac_address']];
currNodeObj['ports'] = {};
currNodeObj['uplink_ports'] = {};
currNodeObj['role'] = currNodeObj['role'].slice(0,1).toUpperCase() + currNodeObj['role'].slice(1)
currNodeObj['state'] = currNodeObj['state'].slice(0,1).toUpperCase() + currNodeObj['state'].slice(1)
currNodeObj['display_string'] = currNodeObj['role'] + ' (' + currNodeObj['slotNum'] + ')';
if(currNodeObj['state'] != 'Active') {
if(currNodeObj['state'].indexOf('version mismatch') > -1)
currNodeObj['state'] = 'Dormant';
else
currNodeObj['state'] = 'Away';
}
if(currNodeObj['state'] == 'Dormant') {
currNodeObj['redirect_link'] = {
'info_text' : 'Release Version Mismatch',
'link_text' : 'Update Version',
'left_click' : {
'ability' : true,
'event_type' : 'openUrl',
'target_id' : '/screens/switch/switch_action.html?member=' + currNodeObj['slotNum']
}
}
}
nodeList[currNodeObj['slotNum']] = currNodeObj;
}
}
if(stackNeighborsObject['result'] == 'success') {
var stackNeighborsData = stackNeighborsObject['list_response']['row'];
for(var i=0;i<stackNeighborsData.length;i++) {
var currNeighborObj = {};
var fromMember = getSlotNumFromMac(stackNeighborsData[i][stackNeighborMap['stack_topo_root_mac']]);
var toMember = getSlotNumFromMac(stackNeighborsData[i][stackNeighborMap['stack_topo_nbr_mac']]);
var fromIntf = stackNeighborsData[i][stackNeighborMap['stack_topo_root_ifname']];
var toIntf = stackNeighborsData[i][stackNeighborMap['stack_topo_nbr_ifname']];
var fromPortNum = fromIntf.split('/')[1];
var toPortNum = toIntf.split('/')[1];
var fromModuleNum = fromIntf.replace('stack','').split('/')[0];
var toModuleNum = toIntf.replace('stack','').split('/')[0];
if(fromMember == "" || toMember == "")
continue;
if(fromMember != "") {
if(fromModuleNum == 0) {
nodeList[fromMember]['ports'][fromPortNum] = {
'name' : fromMember + '/' + fromIntf.replace('stack',''),
'value' : 'Stack port'
}
} else {
nodeList[fromMember]['uplink_ports'][fromPortNum] = {
'name' : fromMember + '/' + fromIntf.replace('stack',''),
'value' : 'Stack port'
}
}
}
if(toMember != "") {
if((toModuleNum != "") && (toModuleNum == 0)) {
if(toPortNum != '') {
nodeList[toMember]['ports'][toPortNum] = {
'name' : toMember + '/' + toIntf.replace('stack',''),
'value' : 'Stack port'
}
}
} else {
if(toPortNum != '') {
nodeList[toMember]['uplink_ports'][toPortNum] = {
'name' : toMember + '/' + toIntf.replace('stack',''),
'value' : 'Stack port'
}
}
}
}
currNeighborObj = {
'from_member' : fromMember,
'to_member'   : toMember,
'tooltip_text' : 'Mem-' + fromMember + '/' + fromIntf.replace('stack','') + ' | ' + 'Mem-' + toMember + '/' + toIntf.replace('stack',''),
'state'       : 'Active'
}
neighborList.push(currNeighborObj);
}
}
var sortPorts = function(a,b) {
var porta = a['name'].replace('gigabitethernet','');
var portb = b['name'].replace('gigabitethernet','');
var aPos = porta.split('/');
var bPos = portb.split('/');
if(aPos[0] == bPos[0]) {
if(aPos[1] == bPos[1]){
if(aPos[2] == bPos[2]){
return 0;
}
else {
return aPos[2] - bPos[2];
}
}
else {
return aPos[1] - bPos[1];
}
} else {
return aPos[0] - bPos[0];
}
}
var sortMembers = function(a,b) {
return a['slotNum'] - b['slotNum'];
}
if(portsObject['result'] == 'success') {
var portsData = portsObject['list_response']['row'];
for(var i=0;i<portsData.length;i++) {
var currPortObj = {};
currPortObj['name'] = portsData[i][portMap['lif_name']];
var _name = currPortObj['name'].match(/(.*)\/(.*)\/(.*)/);
var isUplink = parseInt(_name[2]);
var portNum = portsData[i][portMap['lif_eth_port']];
currPortObj['value'] = _enum_details[portsData[i][portMap['lif_filter_value']]]['display_string'];
var slotNum = portsData[i][portMap['lif_eth_slot']];
if(isUplink > 0) {
if(nodeList[slotNum] != null) {
nodeList[slotNum]['uplink_ports'][portNum] = {'name':portsData[i][portMap['lif_name']],'value' : _enum_details[portsData[i][portMap['lif_filter_value']]]['display_string']};
}
} else {
if(nodeList[slotNum] != null)
nodeList[slotNum]['ports'][portNum] = currPortObj;
}
}
}
var membersData = [];
for(var currNode in nodeList) {
var currMemPorts = [];
var currPortCnt = 0;
for(var currPort in nodeList[currNode]['ports'])
currPortCnt++;
var currMemPortCnt = 24;
if(currPortCnt > 24)
currMemPortCnt = 48;
for(var i=0;i<currMemPortCnt;i++) {
if(!(i in nodeList[currNode]['ports'])) {
nodeList[currNode]['ports'][i] = {'name' : 'gigabitethernet'+currNode + '/0/'+i,'value':'Stack port'}
}
}
for(var currPort in nodeList[currNode]['ports']) {
currMemPorts.push(nodeList[currNode]['ports'][currPort]);
}
currMemPorts.sort(sortPorts);
nodeList[currNode]['ports'] = currMemPorts;
for(var i=0;i<4;i++) {
if(nodeList[currNode]['uplink_ports'][i] == null) {
nodeList[currNode]['uplink_ports'][i] = {
'value' : ''
}
}
}
var currUplinkPorts = [];
for(var i=0;i<4;i++) {
currUplinkPorts.push(nodeList[currNode]['uplink_ports'][i]);
}
nodeList[currNode]['uplink_ports'] = currUplinkPorts;
membersData.push(nodeList[currNode]);
}
membersData.sort(sortMembers);
var data = {
result:'SUCCESS',
type:'stack_port_view',
component_title:'',
data:membersData,
chart_prop:{
legends : chartLegend,
link_legend : [
{
"value":"Active",
"color":"green",
"img":""
},
{
"value":"Disconnect",
"color":"red",
"img":""
},
{
"value":"Standby",
"color":"yellow",
"img":""
}
],
background:'',
neighbor_list : neighborList
}
}
return data;
}
this.mapApUsageSummary = function(src, out_obj) {
var _data  = out_obj[src[0].name]["list_response"];
var _disp_str = ["", "APs", "Clients"];
var _lbl_str  = ["empty", "aps", "stas"];
var _columns = [
{'label':'Low Usage', 'key':'_count_low_', 'column':[]},
{'label':'Total', 'key':'_count$', 'column':[]}
];
var _r_comps  = ["", "radios",
"radios"];
var obj = {
"data":_data,
"disp_str":_disp_str,
"lbl_str":_lbl_str,
"comps":_r_comps,
"title":"Usage Summary",
"title_position":"top",
"click_redirect":true,
"total":false,
"columns":_columns
}
var _rslt = this.mapListQueryToLinkTable(src, obj);
return _rslt;
}
}
adv_mons.prototype = new mon_wips();
var Mons = new adv_mons();
function ArubaCustomSource() {
this.handler = {
"mwips_sapc_table": {
"base":"MonWips",
"datasrc":"getSummaryData",
"adapter":"mapSummaryOutput"
},
"mwips_dapc_table": {
"base":"MonWips",
"datasrc":"getDetailedData",
"adapter":"mapDetailedOutput"
},
"mwips_events_containment_table": {
"base":"MonWips",
"datasrc":"getEventsContainmentData",
"adapter":"mapEventsContainmentOutput"
},
"mwips_events_detection_table": {
"base":"MonWips",
"datasrc":"getEventsDetectionData",
"adapter":"mapEventsDetectionOutput"
},
"comp_mwips_ap_locate_link": {
"base":"MonWips",
"datasrc":"getApLocateData",
"adapter":"mapApLocateOutput"
},
"comp_mwips_client_locate_link": {
"base":"MonWips",
"datasrc":"getClientLocateData",
"adapter":"mapClientLocateOutput"
},
"mons_ap_deployment_table": {
"base":"Mons",
"datasrc":"getAPDeploymentData",
"adapter":"mapAPDeploymentData"
},
"mons_radio_mode_table": {
"base":"Mons",
"datasrc":"getRadioModeData",
"adapter":"mapRadioModeData"
},
"mons_wlan_radios_table": {
"base":"Mons",
"datasrc":"getWlanRadiosData",
"adapter":"mapWlanRadiosData"
},
"mons_wlan_radios_table_instance": {
"base":"Mons",
"datasrc":"getWlanRadiosDataInst",
"adapter":"mapWlanRadiosDataInst"
},
"mons_wlan_clients_table": {
"base":"Mons",
"datasrc":"getWlanClientsData",
"adapter":"mapWlanClientsData"
},
"comp_usage_breakdown": {
"base":"Mons",
"datasrc":"getUsageBreakdownData",
"adapter":"mapUsageBreakdownData"
},
"comp_inst_sta_checklist": {
"base":"Mons",
"datasrc":"getStationChecklist",
"adapter":"mapStationChecklist"
},
"comp_inst_radio_checklist": {
"base":"Mons",
"datasrc":"getRadioChecklist",
"adapter":"mapRadioChecklist"
},
"comp_nwpotis_radio_pot_issues": {
"base":"Mons",
"datasrc":"getRadioPotentialIssues",
"adapter":"mapRadioPotentialIssues"
},
"comp_usage_radio": {
"base":"Mons",
"datasrc":"getUsageRadio",
"adapter":"mapUsageRadio"
},
"comp_nwpotis_sta_pot_issues": {
"base":"Mons",
"datasrc":"getStaPotentialIssues",
"adapter":"mapStaPotentialIssues"
},
"mons_ap_usage_summary": {
"base":"Mons",
"datasrc":"getApUsageSummary",
"adapter":"mapApUsageSummary"
},
'cv_stack_view' : {
'base':'Mons',
'datasrc':'getStackViewData',
'adapter':'mapStackViewData'
},
"pef_details_table": {
"base":"Mons",
"datasrc":"getPefDetailsTable",
"adapter":"mapPefDetailsTable"
},
"comp_fw_summary_all_link_app_id": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_all_link_fw_client_ip": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_all_link_fw_dest_alias_id": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_all_link_fw_ingress_id": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_all_link_client_role_name": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_all_link_client_dev_type": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_web_cc_cat_all_link": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_web_cc_url_prefix_all_link": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_web_cc_rep_all_link": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_fw_summary_app_category_all_link": {
"base":"Mons",
"datasrc":"getFirewallSummaryLink",
"adapter":"mapFirewallSummaryLink"
},
"comp_usage_app_by_sess_count_all_link": {
"base":"Mons",
"datasrc":"getUsageAppBySessionSummaryLink",
"adapter":"mapUsageAppBySessionSummaryLink"
},
"comp_usage_top_sess_count_all_link": {
"base":"Mons",
"datasrc":"getUsageAppBySessionSummaryLink",
"adapter":"mapUsageTopSessionSummaryLink"
},
"comp_enable_firewall_visibility": {
"base":"Mons",
"datasrc":"getEnableFirewallVisibilityText",
"adapter":"mapEnableFirewallVisibilityText"
},
"comp_fw_summary_app_category_enable_dpi": {
"base":"Mons",
"datasrc":"getEnableDPIText",
"adapter":"mapEnableDPIText"
},
"comp_fw_summary_application_enable_dpi": {
"base":"Mons",
"datasrc":"getEnableDPIText",
"adapter":"mapEnableDPIText"
},
"comp_enable_web_cc": {
"base":"Mons",
"datasrc":"getEnableWebCCText",
"adapter":"mapEnableWebCCText"
},
"comp_enable_ip_classification_for_traffic": {
"base":"Mons",
"datasrc":"getEnableIPClassificationForTrafficText",
"adapter":"mapEnableIPClassificationForTrafficText"
},
"comp_enable_ip_classification_for_threats": {
"base":"Mons",
"datasrc":"getEnableIPClassificationForThreatsText",
"adapter":"mapEnableIPClassificationForThreatsText"
},
"fw_porfidio_filter_text":{
"base":"Mons",
"datasrc":"getTotalAndFilterTraffic",
"adapter":"mapTotalAndFilterTraffic"
},
"fw_porfidio_dpi_disabled_filter_text":{
"base":"Mons",
"datasrc":"getTotalAndFilterTraffic",
"adapter":"mapTotalAndFilterTraffic"
},
"fw_porfidio_wc_filter_text":{
"base":"Mons",
"datasrc":"getTotalAndFilterTraffic",
"adapter":"mapTotalAndFilterTraffic"
},
"fw_summary_filter_text":{
"base":"Mons",
"datasrc":"getTotalAndFilterTraffic",
"adapter":"mapTotalAndFilterTraffic"
},
"comp_fw_traffic_map": {
"base":"Mons",
"datasrc":"getFirewallTrafficMap",
"adapter":"mapFirewallTrafficMap"
},
"comp_fw_threats_map": {
"base":"Mons",
"datasrc":"getFirewallThreatsMap",
"adapter":"mapFirewallThreatsMap"
},
"usage_clients_table": {
"base":"usage",
"datasrc":"getUsageClient",
"adapter":"mapUsageClientOutput"
},
"usage_ap_table": {
"base":"usage",
"datasrc":"getUsageAps",
"adapter":"mapUsageApsOutput"
},
"comp_usage_top_aps": {
"base":"usage",
"datasrc":"getUsageTopAps",
"adapter":"mapUsageTopApsOutput"
},
"comp_usage_radio_band": {
"base":"usage",
"datasrc":"getUsageRadioData",
"adapter":"mapUsageRadioOutput"
},
"comp_usage_top_aps_all_link": {
"base":"usage",
"datasrc":"getAPSummaryLink",
"adapter":"mapAPSummaryLink"
},
"comp_usage_airgroup_all_link": {
"base":"usage",
"datasrc":"getAirgroupAllLink",
"adapter":"mapAirgroupAllLink"
},
"comp_ucc_call_volume_trend_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_call_empty": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccEmptyLink"
},
"comp_ucc_call_quality_ap_all": {
"base": "ucc",
"datasrc":"getUccAllLinkPopup",
"adapter":"mapUccAllLinkPopup"
},
"comp_ucc_call_volume_ap_all": {
"base": "ucc",
"datasrc":"getUccAllLinkPopup",
"adapter":"mapUccAllLinkPopup"
},
"comp_ucc_call_quality_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_client_health_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_client_health_all_wan": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_client_health_all_e2e": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_device_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_roaming_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_qos_all": {
"base": "ucc",
"datasrc":"getUccAllLink",
"adapter":"mapUccAllLink"
},
"comp_ucc_call_quality_table_wan": {
"base": "ucc",
"datasrc":"getUccCallQualityTable",
"adapter":"mapUccCallQualityTable"
},
"comp_ucc_call_quality_table_e2e": {
"base": "ucc",
"datasrc":"getUccCallQualityTable",
"adapter":"mapUccCallQualityTable"
},
"comp_ucc_device_table": {
"base": "ucc",
"datasrc":"getUccDeviceTable",
"adapter":"mapUccDeviceTable"
},
"comp_ucc_client_health" : {
"base": "ucc",
"datasrc":"getUccClientHealth",
"adapter":"mapUccClientHealth"
},
"comp_ucc_client_health_wan" : {
"base": "ucc",
"datasrc":"getUccClientHealth",
"adapter":"mapUccClientHealth"
},
"comp_ucc_client_health_e2e" : {
"base": "ucc",
"datasrc":"getUccClientHealth",
"adapter":"mapUccClientHealth"
},
"comp_controller_info": {
"base": "healthPage",
"datasrc": "getControllerInfo",
"adapter": "mapControllerInfo"
},
"comp_controller_partition_0_info": {
"base": "healthPage",
"datasrc": "getPartitionInfo",
"adapter": "mapPartitionInfo"
},
"comp_controller_partition_1_info": {
"base": "healthPage",
"datasrc": "getPartitionInfo",
"adapter": "mapPartitionInfo"
},
"comp_controller_uptime_popup": {
"base": "healthPage",
"datasrc": "getUptimeInfo",
"adapter": "mapUptimeInfo"
},
"comp_controller_licenses_info": {
"base": "healthPage",
"datasrc": "getLicensesInfo",
"adapter": "mapLicensesInfo"
},
"comp_controller_temp_main_board": {
"base": "healthPage",
"datasrc": "getTemperatureInfo",
"adapter": "mapTemperatureInfo"
},
"comp_controller_temp_interface_board": {
"base": "healthPage",
"datasrc": "getTemperatureInfo",
"adapter": "mapTemperatureInfo"
},
"comp_controller_gauge_temperature" : {
"base": "healthPage",
"datasrc": "getTemperatureGaugeInfo",
"adapter": "mapTemperatureGaugeInfo"
},
"comp_controller_fan_popup": {
"base": "healthPage",
"datasrc": "getFanInfo",
"adapter": "mapFanInfo"
},
"comp_controller_gauge_fan": {
"base": "healthPage",
"datasrc": "getFanGuage",
"adapter": "mapFanGuage"
},
"comp_wan_status_uplink1": {
"base": "wanPage",
"datasrc": "getWANStatusUplink",
"adapter": "mapWANStatusUplink1"
},
"comp_wan_status_uplink2": {
"base": "wanPage",
"datasrc": "getWANStatusUplink",
"adapter": "mapWANStatusUplink2"
},
"comp_wan_status_uplink3": {
"base": "wanPage",
"datasrc": "getWANStatusUplink",
"adapter": "mapWANStatusUplink3"
},
"comp_wan_status_uplink4": {
"base": "wanPage",
"datasrc": "getWANStatusUplink",
"adapter": "mapWANStatusUplink4"
},
"comp_wan_alerts": {
"base": "wanPage",
"datasrc": "getAlerts",
"adapter": "mapAlerts"
},
"comp_wan_throughput_uplink1": {
"base": "wanPage",
"datasrc": "getThroughputUplink",
"adapter": "mapThroughputUplink"
},
"comp_wan_throughput_uplink2": {
"base": "wanPage",
"datasrc": "getThroughputUplink",
"adapter": "mapThroughputUplink"
},
"comp_wan_throughput_uplink3": {
"base": "wanPage",
"datasrc": "getThroughputUplink",
"adapter": "mapThroughputUplink"
},
"comp_wan_throughput_uplink4": {
"base": "wanPage",
"datasrc": "getThroughputUplink",
"adapter": "mapThroughputUplink"
},
"comp_wan_score_uplink1": {
"base": "wanPage",
"datasrc": "getScoreUplink",
"adapter": "mapScoreUplink"
},
"comp_wan_score_uplink2": {
"base": "wanPage",
"datasrc": "getScoreUplink",
"adapter": "mapScoreUplink"
},
"comp_wan_score_uplink3": {
"base": "wanPage",
"datasrc": "getScoreUplink",
"adapter": "mapScoreUplink"
},
"comp_wan_score_uplink4": {
"base": "wanPage",
"datasrc": "getScoreUplink",
"adapter": "mapScoreUplink"
},
"comp_wan_latency_uplink1": {
"base": "wanPage",
"datasrc": "getLatencyUplink",
"adapter": "mapLatencyUplink"
},
"comp_wan_latency_uplink2": {
"base": "wanPage",
"datasrc": "getLatencyUplink",
"adapter": "mapLatencyUplink"
},
"comp_wan_latency_uplink3": {
"base": "wanPage",
"datasrc": "getLatencyUplink",
"adapter": "mapLatencyUplink"
},
"comp_wan_latency_uplink4": {
"base": "wanPage",
"datasrc": "getLatencyUplink",
"adapter": "mapLatencyUplink"
},
"comp_wan_usage_app_categories_uplink1": {
"base": "wanPage",
"datasrc": "getUsageAppCategories",
"adapter": "mapUsageAppCategories"
},
"comp_wan_usage_app_categories_uplink2": {
"base": "wanPage",
"datasrc": "getUsageAppCategories",
"adapter": "mapUsageAppCategories"
},
"comp_wan_usage_app_categories_uplink3": {
"base": "wanPage",
"datasrc": "getUsageAppCategories",
"adapter": "mapUsageAppCategories"
},
"comp_wan_usage_app_categories_uplink4": {
"base": "wanPage",
"datasrc": "getUsageAppCategories",
"adapter": "mapUsageAppCategories"
},
"comp_wan_usage_applications_uplink1": {
"base": "wanPage",
"datasrc": "getUsageApplications",
"adapter": "mapUsageApplications"
},
"comp_wan_usage_applications_uplink2": {
"base": "wanPage",
"datasrc": "getUsageApplications",
"adapter": "mapUsageApplications"
},
"comp_wan_usage_applications_uplink3": {
"base": "wanPage",
"datasrc": "getUsageApplications",
"adapter": "mapUsageApplications"
},
"comp_wan_usage_applications_uplink4": {
"base": "wanPage",
"datasrc": "getUsageApplications",
"adapter": "mapUsageApplications"
},
"comp_wan_usage_applications_all_link_uplink1": {
"base": "wanPage",
"datasrc": "getUsageApplicationsAllLink",
"adapter": "mapUsageApplicationsAllLink"
},
"comp_wan_usage_applications_all_link_uplink2": {
"base": "wanPage",
"datasrc": "getUsageApplicationsAllLink",
"adapter": "mapUsageApplicationsAllLink"
},
"comp_wan_usage_applications_all_link_uplink3": {
"base": "wanPage",
"datasrc": "getUsageApplicationsAllLink",
"adapter": "mapUsageApplicationsAllLink"
},
"comp_wan_usage_applications_all_link_uplink4": {
"base": "wanPage",
"datasrc": "getUsageApplicationsAllLink",
"adapter": "mapUsageApplicationsAllLink"
},
"comp_wan_usage_app_categories_all_link_uplink1": {
"base": "wanPage",
"datasrc": "getUsageAppCategoriesAllLink",
"adapter": "mapUsageAppCategoriesAllLink"
},
"comp_wan_usage_app_categories_all_link_uplink2": {
"base": "wanPage",
"datasrc": "getUsageAppCategoriesAllLink",
"adapter": "mapUsageAppCategoriesAllLink"
},
"comp_wan_usage_app_categories_all_link_uplink3": {
"base": "wanPage",
"datasrc": "getUsageAppCategoriesAllLink",
"adapter": "mapUsageAppCategoriesAllLink"
},
"comp_wan_usage_app_categories_all_link_uplink4": {
"base": "wanPage",
"datasrc": "getUsageAppCategoriesAllLink",
"adapter": "mapUsageAppCategoriesAllLink"
},
"web_content_tab": {
"base": "webcnt",
"datasrc": "getWebContPageTab",
"adapter": "mapWebContPageTab"
},
"comp_webcnt_default_url_prefix_1": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_2": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_3": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_4": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_5": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_6": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_7": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_8": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_url_prefix_9": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_default_webcatname_1": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_2": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_3": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_4": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_5": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_6": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_7": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_8": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_webcatname_9": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_default_percentage_bar_1": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_2": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_3": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_4": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_5": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_6": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_7": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_8": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_default_percentage_bar_9": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_url_prefix_1": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_url_prefix_2": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_url_prefix_3": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_url_prefix_4": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_url_prefix_5": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_url_prefix_6": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top6_webcatname_1": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_webcatname_2": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_webcatname_3": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_webcatname_4": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_webcatname_5": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_webcatname_6": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top6_percentage_bar_1": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_percentage_bar_2": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_percentage_bar_3": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_percentage_bar_4": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_percentage_bar_5": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top6_percentage_bar_6": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_url_prefix_1": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_2": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_3": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_4": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_5": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_6": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_7": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_8": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_url_prefix_9": {
"base": "webcnt",
"datasrc": "getWebContUrlPrefix",
"adapter": "mapWebContUrlPrefix"
},
"comp_webcnt_top9_webcatname_1": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_2": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_3": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_4": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_5": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_6": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_7": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_8": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_webcatname_9": {
"base": "webcnt",
"datasrc": "getWebContWebCategoryName",
"adapter": "mapWebContWebCategoryName"
},
"comp_webcnt_top9_percentage_bar_1": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_2": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_3": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_4": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_5": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_6": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_7": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_8": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_top9_percentage_bar_9": {
"base": "webcnt",
"datasrc": "getWebContPercentageBar",
"adapter": "mapWebContPercentageBar"
},
"comp_webcnt_bottom_title": {
"base": "webcnt",
"datasrc": "getWebContBottomTitle",
"adapter": "mapWebContBottomTitle"
},
"comp_fw_threats_list_tbl": {
"base": "webcnt",
"datasrc": "getWebContThreatsList",
"adapter": "mapWebContThreatsList"
},
"comp_fw_threats_distribution_by_country": {
"base": "webcnt",
"datasrc": "getWebContThreatsDistByCountry",
"adapter": "mapWebContThreatsDistByCountry"
},
"comp_fw_threats_distribution_by_country_all_link": {
"base": "webcnt",
"datasrc": "getWebContThreatsDistLink",
"adapter": "mapWebContThreatsDistLink"
},
"comp_fw_threats_distribution_by_type": {
"base": "webcnt",
"datasrc": "getWebContThreatsDistByType",
"adapter": "mapWebContThreatsDistByType"
},
"comp_fw_threats_distribution_by_type_all_link": {
"base": "webcnt",
"datasrc": "getWebContThreatsDistLink",
"adapter": "mapWebContThreatsDistLink"
}
}
this.getCustomSource = function(query_name, data) {
var fn = this.handler[query_name]["base"]+"."+this.handler[query_name]["datasrc"];
fn += "(\""+query_name+"\"";
fn += (data != null) ? ", data" : "";
fn += ")";
return eval(fn);
}
this.mapCustomSource = function(query_name, src, nd) {
var ix=0, fn = "";
fn = this.handler[query_name]["base"]+"."+this.handler[query_name]["adapter"];
fn += "(src, nd)";
return eval(fn);
}
this.firewallTableTitle = function(group_by)
{
var groupByIds = {
'fw_client_ip':{title:'Users'},
'app_id':{title:'Applications'},
'fw_dest_alias_id':{title:'Destinations'},
'client_role_name':{title:'Roles'},
'client_dev_type':{title: 'Devices'},
'fw_ingress_id':{title:'WLANs'},
'app_category_id':{title:'Application Categories'},
'web_cc_cat':{title:'Traffic'},
'fw_web_cc_url_prefix':{title:'Website'},
'fw_web_cc_rep':{title:'Score'}
};
return groupByIds[group_by]["title"]
}
}
var ACS = new ArubaCustomSource();
