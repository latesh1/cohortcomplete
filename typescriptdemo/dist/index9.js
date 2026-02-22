"use strict";
let x1 = 1;
let y = "asd";
// Use toString() to safely concatenate
let z = x1.toString() + y.toString();
function sum4(x1, y) {
    if (typeof x1 === 'number' && typeof y === 'number') {
        return x1 + y; // numeric addition
    }
    return x1.toString() + y.toString(); // string concatenation
}
