//readonly
// type Userinfo={
//     readonly name:string;
//     readonly age:string;
// }
// const obj:Userinfo ={
//     nmae:'John',
//     age:28,
//     country:"usa"
// }
// obj.name="asd";
//readonly
type Userinfo={
    name:string;
         age:number;
}
const obj:Userinfo ={
    name:'John',
    age:28

}
obj.age=26;