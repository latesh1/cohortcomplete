const express = require("express");
const app = express();

function sum(n) {
    let ans = 0;
    for (let i = 1; i <= n; i++) {
        ans = ans + i;
    }
    return ans;
}

app.get("/", function (req, res) {
    const n = Number(req.query.n); // Convert n to a number

    if (isNaN(n) || n < 0) {
        return res.send("Invalid input. Please provide a positive number.");
    }

    const ans = sum(n);
    res.send("Hi, your answer is " + ans);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

