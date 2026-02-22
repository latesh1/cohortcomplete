// class
interface People2{
    name:string;
    age:number;
    islegal():boolean;
}
class Manager2 implements People2{
    name:string;
    age:number;
    constructor(name:string ,age:number){
        this.name = name;
        this.age = age;
    }
    islegal(){
        return this.age>18
    }
}
class God extends Manager2{
    constructor(name:string , age:number){
        super(name,age)
    }

}
let user4 = new Manager2("john",30);
const m = new Manager2("latesh",22);
console.log(user4.age)
console.log(m.islegal())