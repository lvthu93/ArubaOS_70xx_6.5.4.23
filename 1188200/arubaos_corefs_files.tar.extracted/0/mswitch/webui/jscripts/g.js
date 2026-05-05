var g = {};
g.addGuest = function(guest) {
var i = guest;
var status = GppUtility.execute("add", guest);
return status;
};
g.deleteGuest = function(guest) {
var i = guest;
var status = GppUtility.execute("delete", guest);
return status;
};
g.modifyGuest = function(newGuest,oldGuest) {
var i = oldGuest;
var k = newGuest;
var key="", guestToModify=new Array();
for(key in oldGuest) {
if(key == "guest_username") {
guestToModify[key] = newGuest[key];
}
if(oldGuest[key] != newGuest[key]) {
guestToModify[key] = newGuest[key];
}
}
var status = GppUtility.execute("edit", guestToModify);
return status;
};
