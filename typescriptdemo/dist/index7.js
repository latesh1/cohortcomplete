"use strict";
function sum(a, b) {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b; // numeric addition
    }
    return a.toString() + b.toString(); // string concatenation
}
