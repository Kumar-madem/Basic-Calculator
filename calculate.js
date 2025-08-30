let num1=8;
let num2=2;
document.getElementById("num1-el").innerText=num1;
document.getElementById("num2-el").innerText=num2;

let random=document.getElementById("calcluation");
function add(){
    let result=num1+num2;
  random.innerText="SUM:"+result;
}
function subtraction(){
    let result=num1-num2;
    random.innerText="SUM:"+result;
}
function multiply(){
    let result=num1*num2;
    random.innerText="SUM:"+result;
}
function divide(){
    let result=num1/num2;
    random.innerText="SUM:"+result;
}