"use strict";
let userinfo1 = {
    name: "latesh2",
    age: 15,
};
let userinfo = {
    name: "latesh",
    age: 5,
    address: {
        city: "mumbai",
        country: "india",
        pincode: 11111,
    },
};
function islegal(userinfo) {
    if (userinfo.age >= 18) {
        return true;
    }
    else {
        return false;
    }
}
const ans2 = islegal(userinfo);
if (ans2) {
    console.log("i am legal");
}
else {
    console.log("i am illegal");
}
