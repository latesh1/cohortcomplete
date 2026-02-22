"use strict";
function delayedCall1(fn) {
    setTimeout(fn, 1000);
}
delayedCall1(function () {
    console.log('hello');
});
