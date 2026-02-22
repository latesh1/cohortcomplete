type S = string | number;

let x1: S = 1;
let y: S = "asd";

// Use toString() to safely concatenate
let z = x1.toString() + y.toString();

function sum4(x1: S, y: S): string | number {
    if (typeof x1 === 'number' && typeof y === 'number') {
        return x1 + y; // numeric addition
    }
    return x1.toString() + y.toString(); // string concatenation
}
