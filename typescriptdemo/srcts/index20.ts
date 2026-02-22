interface User {
    firstname: string;
    lastname: string;
    age: number;
}

function filterUsers(usersinfo: User[]) {
    let ans: User[] = [];   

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