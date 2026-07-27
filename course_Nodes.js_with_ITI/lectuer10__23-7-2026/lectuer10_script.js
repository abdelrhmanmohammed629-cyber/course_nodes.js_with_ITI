console.log("Lectuer 10 ===  23/7/2026") ; 
const students =  ["Abdo" , "Mohammed" , "Ali"] ; 
console.log(students) ;  

students[0] = "Hassan" ; 
console.log(students) ; 

let x = 5 ; 
console.log(typeof(x)) ; 


const arr1 = [1,2,3]; 
const arr2 = [2,3,1] ; 

console.log(arr1)
console.log(arr2)



let student = {
    name : "Abdo" ,
    id : 12 ,
    address: "Asyut",

}

let classes = [
    {

    }
    ,
    {

    }
    ,
    {

        
    }
] ; 

let matrix = [[1,2,3],[4,5,6],[7,8,9]];
console.log(matrix);
let arr = new Array(1,2,4) ; 
console.log(arr) ; 
console.log("Array length = "+students.length)
let y = students[students.length - 1 ] ; 
console.log(y) ;

function test (){
    console.log("hi")
    return "test" ;
}

let xx = test() ; 

console.log(xx)

students.push("Abdullah") ; 
students[4] = "test" ; 
students[5] = "mona" ; 
console.log(students)


let result = students.push("Mostafa") ; 

console.log(students)
console.log(result)

function push (name){
    students[7] = name ; 
    return students.length ;
}

console.log(push("test2"));


students.pop(5) ; 
console.log(students)