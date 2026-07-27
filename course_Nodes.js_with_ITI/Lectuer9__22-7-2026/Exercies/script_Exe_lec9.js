
console.log("--------------------------------------")
console.log("Exercies 1 in lectuer 9 date 22/7/2026")
console.log("--------------------------------------")
function printWelcome(){
    console.log("Welcome to backend Trainig")
}
printWelcome() ; 
// =====================================
console.log("--------------------------------------")
console.log("Exercies 2")
console.log("--------------------------------------")

function printUserName (name){
    console.log("Welcome "+ name ) ; 
}
printUserName("Abdo") ; 
// =====================================

console.log("--------------------------------------")
console.log("Exercies 3")
console.log("--------------------------------------")

function calculateAge (brithYear){
    return (2026 - brithYear) ; 
}
let age = calculateAge(2005) ; 
console.log("Age : " + age ) ;

// ====================================

console.log("--------------------------------------")
console.log("Exercies 4")
console.log("--------------------------------------")

function calculate (num1 , num2 , operation){
    if (operation === "+") {
        return (num1 + num2) ; 
    }
    else if (operation === "-") {
        return (num1 - num2) ; 
    }
    else if (operation === "*") {
        return (num1*num2) ; 
    }
    else if (operation === "/") {
        return (num1/num2)
    }
    else if (operation === "%") {
        return (num1%num2) ; 
    }
}
let num1 = 5 ; 
let num2 = 10 ; 
let operation = "+" ; 
let out = calculate(num1, num2, operation) ; 
console.log( num1 + " " + operation + " " + num2 + " = " + out ) ; 

console.log("--------------------------------------")
console.log("Exercies 5")
console.log("--------------------------------------")

var square = function(number){
    return (number*number) ; 
}

console.log(square(5)) ; 

console.log("--------------------------------------")
console.log("Exercies 6")
console.log("--------------------------------------")

let x = 10 ; 
function test (){
    let y = 20 ; 
    console.log(x);
    console.log(y) ; 

}
test() ;
// console.log(y); ---- y undefined لانها جوه الدالة نفسها فهي ملك الدالة فقط

console.log("--------------------------------------")
console.log("Exercies 7")
console.log("--------------------------------------")
// var price = 100 ; 
// var price = 200 ; 
// price = 300 ; 

/*

let price = 100 ; 
price = 200 ; 
price = 300  ; 

*/
//////////////////////

var price = 100 ; 
price = 200; 
price = 300 ; 

console.log("Price : " + price)

console.log("--------------------------------------")
console.log("Exercies 8")
console.log("--------------------------------------")

function welcome (name = "Guest"){ // defulte value 
    console.log("Hello " + name ); 
}
 welcome() ; 
 welcome("Abdo")

 