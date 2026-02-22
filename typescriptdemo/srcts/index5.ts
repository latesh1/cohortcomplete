function delayedCall3(anotherfn:(a:string)=>void){
    setTimeout(anotherfn,1000);
}
function greet2 (name:string){
    console.log("hello"+name)
}
delayedCall3(greet2)