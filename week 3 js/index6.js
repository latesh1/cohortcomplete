function sum(a,b){
    return a+b;
}
function minus(a,b){
    return b-a;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    return b/a;
}
function dooperation(a,b,op){
    return op(a,b);
}
const ans = dooperation(1,5,sum);
console.log(ans)