console.log("Exercise 1 in Exercises Lecture 10 Arrays"); 
console.log("---------------------------------")

let age = 20;
age = 25;
console.log(age);// 25


console.log("---------------------------------"); 

console.log("Exercise 2"); 
console.log("---------------------------------");

/* 
const name = "Ahmed";
name = "Ali";
console.log(name);

// constant variable

*/
console.log("---------------------------------");

console.log("Exercise 3 "); 
console.log("---------------------------------");

const student = {
 name:"Ali",
 age:20
};
student.age = 21;
console.log(student);

// و فيه كذا قيمة و ينفع اغير منهم اي قيمة عادي  object  الكود صحيح لانه  

console.log("---------------------------------");
console.log("Exercise 4 "); 
console.log("---------------------------------");

const course = "JavaScript ES6"; 
console.log(course); 

console.log("---------------------------------");
console.log("Exercise 5 "); 
console.log("---------------------------------");

const name = "Ahmed";
const age1 = 22;

console.log("My name is " + name +" and my age is " + age1)

console.log("---------------------------------");
console.log("Exercise 6"); 
console.log("---------------------------------");

/*
function sum(a,b){
 return a+b;
}
*/
let sum = (a,b)=> a+b; 

console.log(sum(5,40)); 


console.log("---------------------------------");
console.log("Exercise 7 "); 
console.log("---------------------------------");

let square = (x)=> x*x; 

console.log(square(5)); 

console.log("---------------------------------");
console.log("Exercise 8 "); 
console.log("---------------------------------");
function printUser (name = 'Guest'){
 console.log('Hello ' + name); 
}

printUser(); 

printUser('Abdo'); 


console.log("---------------------------------");
console.log("Exercise 9 "); 
console.log("---------------------------------");

let students =['Abdo','Mohammed','Ahmed']; 
console.log(students); 

console.log("---------------------------------");
console.log("Exercise 10 "); 
console.log("---------------------------------");

const colors=[
"Red",
"Blue",
"Green",
"Black"
];

console.log('number of elements: '+ colors.length);  

console.log('first element: '+ colors[0]); 

console.log('first element: '+ colors[colors.length-1 ]);
