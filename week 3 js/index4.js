const fs = require("fs");

// Asynchronous version with callback
fs.readFile("a.txt", "utf-8", (err, contents) => {
    if (err) throw err;
    console.log(contents);
});

// Synchronous version
const contents2 = fs.readFileSync("b.txt", "utf-8");
console.log(contents2);