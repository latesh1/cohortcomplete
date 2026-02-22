function greet3 (user:{
    name:string,
    age:number,
    address:{
        streetname:string,
        country:string,
    }
}){
    console.log("hello"+user.name)
}
// greet({
//     name:"hakirat",
//     age:21
// })
let user ={
    name:"harkirat",
    age:21
}
// greet(user)