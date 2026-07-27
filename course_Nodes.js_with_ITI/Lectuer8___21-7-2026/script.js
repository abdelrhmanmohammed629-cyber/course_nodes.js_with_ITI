let degree = 95 ; 
if (90 <= degree) {
    console.log("A") 
}
else if (80 <= degree) {
    console.log("B")
}



let grade = 50 
let attendace = 90 
if (grade <= 60 ) {
    if (attendace <= 75) {
        console.log("Certifica")    
    }
    
}

age = 18 ;
console.log(age>=18?"Adulat":"Child") ; 

// 1- for(initialization ; condition , increment;)")
for (let i = 0; i < 10 ; i++){
    console.log("Welcome")
}

let password = 1 ; 
while (password != 5 ) {
    console.log("wrong Password") ;
    password++;
}
let count = 6 ; 
while (count<=5) {
    console.log("test");
    count++;
}
// do{}while(condition);
do{
    console.log("test do while")
    count++; 

}
while(count<=5) ; 

console.log(count);

for(let j =1 ; j <=5 ; j++ ){
    
    if (j==3) {
        break;
    }
    console.log(j)
}

console.log("********************************")

for(let m =1 ; m <=5 ; m++ ){
    
    if (m==3) {
        continue;
    }
    console.log(m)
}