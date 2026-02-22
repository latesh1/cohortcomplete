function delayedCall1(fn: () => void) {
    setTimeout(fn, 1000);
}

delayedCall1(function() {
    console.log('hello');
});
