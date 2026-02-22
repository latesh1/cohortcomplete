interface Admin{
    name:string;
    permission:string;
}
interface User {
    name:string;
    age:number;
}
type useroradmin = User|Admin;
function greet6(user:useroradmin){
    console.log(user.name)
}