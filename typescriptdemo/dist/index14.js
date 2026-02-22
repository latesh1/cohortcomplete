"use strict";
// abstract
class User5 {
    constructor(name) {
        this.name = name;
    }
    hello() {
        console.log("hi there");
    }
}
class Employee extends User5 {
    constructor(name) {
        super(name);
        this.name = name;
    }
    greet() {
        return "hi " + this.name;
    }
}
