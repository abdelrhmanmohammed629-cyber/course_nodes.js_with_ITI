console.log("Exercies 1");
console.log(10+20) ; 

console.log("Exercies 2 ")

let num1 = 5 ; 
let num2 = 10; 
console.log("Sum tow number : " + (num1 + num2))
console.log("Difference Tow Number: " + (num1-num2))
console.log("Product Tow Number : "+(num1*num2))
console.log("Division Tow Number : " + (num1/num2))
console.log("Remainder : " + (num1%num2));

console.log("Exercies 3 Area Rectangle ") ; 

let length = 100 ; 
let width = 50 ; 
console.log("Area Rectangle : " + (length*width))

console.log("Exercies 4 Average to 3 degrees");
let degree1 = 90 ; 
let degree2 = 80 ; 
let degree3 = 70; 
console.log("Average : " +((degree1+degree2+degree3)/3));

console.log("Exercies 5 ") ;
let score = 100; 
score+=20 ; 
score-=10 ; 
score*=2 ; 
console.log(score) ; 

console.log("Exercies 6 Number pos of neg"); 
number1 = 12 ; 
if (number1 < 0 ) {
    console.log("Negative Number")
}
else{
    console.log("Positive Nuumber")
}

console.log("Exercies 7 even and odd number"); 
if (number1%2 == 0 ) {
    console.log("Even Number")
}
else{
    console.log("Odd Number")
}

console.log("Exercies 8 comparetion ")
n1 = 100 ;
n2 = 60 ; 
if (n1 < n2 ) {
    console.log("number 2 is greatest")
}
else if (n1 == n2 ) {
    console.log("number 1 is equal nubmer 2 ")
}
else{
    console.log("number 1 is greatest")
}

console.log("Exercies 9 ");
let n3 = 150  ; 
if (n1<n2) {
    if (n3<n2) {
        console.log("greeatest number2 : "+ n2 );
    }
    else{
            console.log("greatest number3" + n3)
        }      
} 
else{
    if(n1<n3){
        console.log("greatest Number3: "+n3); 
    }
    else{
        console.log("greatest number 1 : " + n1 )
    }
}
console.log("Exercies 10")
let grade = 85 ; 
console.log(90<=grade ? "A" : "B")

console.log("Exercies 11")

let price = 1200 ; 

let discuontRate = 0 ; 
if (1000 < price) {
    discuontRate = 0.2 ; 
}
else if (500 < price ) {
    discuontRate = 0.10 ; 
}
else{
    discuontRate = 0 ;
}

console.log("Price After Discount Rate : " + ( price - price*discuontRate) )
