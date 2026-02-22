"use strict";
function filterUsers(usersinfo) {
    let ans = [];
    for (let i = 0; i < usersinfo.length; i++) {
        if (usersinfo[i].age > 18) {
            ans.push(usersinfo[i]);
        }
    }
    return ans;
}
// const filteredUsers1= filterUsers([
//     {
//         firstname: "hakirat",
//         lastname: "dsingh",
//         age: 21
//     }
// ]);
// console.log(filteredUsers1);
