"use strict";
class Manager2 {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    islegal() {
        return this.age > 18;
    }
}
class God extends Manager2 {
    constructor(name, age) {
        super(name, age);
    }
}
let user4 = new Manager2("john", 30);
const m = new Manager2("latesh", 22);
console.log(user4.age);
console.log(m.islegal());
