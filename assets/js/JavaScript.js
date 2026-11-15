//متغیر ها 
let number1 = document.getElementById("getNumber1");
let oprator = document.getElementById("getoprator");
let number2 = document.getElementById("getNumber2");
let keybords = document.querySelectorAll(".btn1");
let bobo = document.querySelectorAll(".bobo");

//متغیر نمایشگر 
let result = document.getElementById("result");

//چهار عمل اصلی 
let opr ;



// چک کردن اینپوت ها 
function manageInputs(){

    oprator.disabled = number1.value.trim() === "" ; 
    number2.disabled = number1.value.trim() === "" || oprator.value.trim() === "";
}

number1.addEventListener("input" , manageInputs);
oprator.addEventListener("input" , manageInputs);

function main(){
    let num11 = number1.value.trim();
    let num22 = number2.value.trim();

    if(num11 === "" || num22 === ""){
        alert("یکی از فیلد ها رو پر کنید ");
        return;
    }

    let num1 = Number(num11);
    let num2 = Number(num22);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        alert("لطفاً عدد معتبر وارد کنید");
        return;
    }
    if (opr === undefined) {
        alert("لطفاً یک عملگر انتخاب کنید");
        return;
    }

    qale(num1,num2,opr);

    number1.value = "";
    oprator.value = "";
    number2.value = "";
    manageInputs();
    opr = undefined
    
}



function qale(number1,number2,oprator){
    if(oprator === "+"){
        add(number1,number2);
    }
    else if(oprator === "-"){
        subtract(number1,number2);
    }
    else if(oprator === "/"){
        divide(number1,number2);
    }
    else if(oprator === "*"){
        multiply(number1,number2);
    }
    else if(oprator === "%"){
        percent(number1,number2);
    }
}

function add(num1,num2){
    let sum = num1 + num2;

    result.innerHTML = sum;
}
function subtract(num1,num2){
    let sum = num1 - num2;

    result.innerHTML = sum;
}
function multiply(num1,num2){
    let sum = num1 * num2;

    result.innerHTML = sum;
}
function divide(num1,num2){

    if (num2 === 0) {
        result.innerHTML = "تقسیم بر صفر امکان‌پذیر نیست";
        return;
    }
    let sum = num1 / num2;

    result.innerHTML = sum;
}
function percent(num1,num2){
    let sum = (num1 * num2) / 100 ;

    result.innerHTML = sum;

}
// صفحه کلید 

keybords.forEach((btn) =>{
    btn.addEventListener("click",() =>{
        if (opr === undefined) {
            number1.value += btn.innerText ;
        }
        else {
            number2.value += btn.innerText ;
        }
    });
});

bobo.forEach((btn) =>{
    btn.addEventListener("click" , () => {
        oprator.value = btn.innerText;     
        opr = btn.name;
    });
});



function del() {

    if (number2.value !== "") {
        number2.value = number2.value.slice(0, -1);
        manageInputs();
    }
    else if (oprator.value !== "") {
        oprator.value = oprator.value.slice(0, -1);
        manageInputs();
    }
    else if (number1.value !== "") {
        number1.value = number1.value.slice(0, -1);
        manageInputs();
    }

}

let AC = () =>{
    number1.value = "";
    number2.value = "";
    oprator.value = "";
    opr = undefined ; 
    result.innerHTML = "";
    manageInputs();
}

document.addEventListener("keydown",(e) =>{
    if(["+","-","*","/","%"].includes(e.key)){
        oprator.value = e.key;
        opr = e.key ; 
    }
    if (e.key === "Enter") {
        main();
    }   
});