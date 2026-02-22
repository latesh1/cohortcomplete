interface Admin{
    name:string;
    permissions:string
}
interface User{
    name:string;
    age:number;
}
type Useroradmin = User | Admin;
function speak (user:User | Admin){
    // console.log(user.age)wrong
    // console.log(user.permissions)wrong
    console.log(user.name)
}
// interface User{
//     age:number&string
// }