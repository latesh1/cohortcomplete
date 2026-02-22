function delayedCall(anotherfn:(()=>number)| ((a:number)=>number)){
    setTimeout(anotherfn,1000);
}
function log(){
    console.log("hi");
    return 1;
}
delayedCall(log)