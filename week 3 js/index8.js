function timeout(){
    console.log("click the button");
}
console.log("hi");
setTimeout(timeout,1000);
console.log("welcome");
let c=0;
for(let i =0;i<10000000;i++){
    c =c+1;
}
console.log("expensive");