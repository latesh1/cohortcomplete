"use strict";
function getmax(nums) {
    let maxvalue = -1000000000;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > maxvalue) {
            maxvalue = nums[i];
        }
    }
    return maxvalue;
}
getmax([1, 2, 3]);
// let user8:User={
//     name:"hakirat",
//     age:21,
//     addresses:[]
// }
