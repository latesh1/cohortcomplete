const express = require("express");
const app = express();
let requestCount=0;
function requestIncreaser(req,res,next){
    requestCount = requestCount+1;
    console.log("total no of requests="+requestCount);
    next();
}
    
function realsumhandler(req,res){
    const b = parseInt(req.query.b)
    const a = parseInt(req.query.a)
    res.json({
        ans :a+b,

    });

}
function realmultiplehandler(req,res){
    const b = parseInt(req.query.b)
    const a = parseInt(req.query.a)
    res.json({
        ans :a*b,

    });

}
app.get("/sum",requestIncreaser,realsumhandler)

app.get("/mutiply",requestIncreaser,realmultiplehandler)

app.listen(3000);