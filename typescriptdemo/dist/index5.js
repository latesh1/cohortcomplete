"use strict";
function delayedCall3(anotherfn) {
    setTimeout(anotherfn, 1000);
}
function greet2(name) {
    console.log("hello" + name);
}
delayedCall3(greet2);
