const display=document.getElementById("display");
const buttons=document.querySelectorAll("button");

let firstNumber = "";
let secondNumber = "";
let operator = "";

buttons.forEach(button=>{
    button.addEventListener("click",()=>{
        const value=button.textContent;

      if(!isNaN(value)){

      }else if
        (["+","-","*","/"].includes(value)){
       operator=value; 
      }else if(value=== "="){
        handelClear();
      }

    });
});

function add(a,b){
    return a+b;
}
function div(a,b){
    return b!==0 ?a/b :"error" ;
}
function mul(a,b){
    return a*b;
}
function sub(a,b){
    return a-b;
}

function handleNumber(num) {
  if (operator === "") {
    firstNumber += num;
    display.value = firstNumber;
  } else {
    secondNumber += num;
    display.value = secondNumber;
  }
}