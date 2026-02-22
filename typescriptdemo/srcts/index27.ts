
type userdata={
    name:string;
    age:number;
    email:string;
}
// ,map
const usersmap = new Map<string,userdata>()
usersmap.set("yyy",{name:"ras",age:66,email:"uuu"})
usersmap.set("ttt",{name:"hhh",age:66,email:"uuuuu"})
const usersec = usersmap.get("yyy")
usersmap.delete("uuu") 