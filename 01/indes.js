// const vs   var  vs ler
const  a = 10    //scope local    and also if assigned once value cant be changed
let b = 20
var c = 30
console.log(a, b, c)

//  a = 100  // TypeError: Assignment to constant variable.
    b = 200
    c = 300
    console.log(a, b, c)  // Uncaught TypeError: Assignment to constant variable.
// js loosely typed language

let d = "hello"
d = 1234
d = true    

// var golbal scope   means accessible everywhere
// let block scope   means accessible only inside the block {}  and can be changed inside the block

if (true) { 
    var x = 100
    let y = 200
    console.log(x, y)  // 100 200
}
console.log(x)  // 100
// console.log(y)  // ReferenceError: y is not defined


for (var i = 0; i < 3; i++) {
    console.log(i)  // 0 1 2
}
console.log(i)  // 3
for (let j = 0; j < 3; j++) {
    console.log(j)  // 0 1 2
}   
// console.log(j)  // ReferenceError: j is not defined
if(true){
    const z = 500
    console.log(z)  // 500
}
// console.log(z)  // ReferenceError: z is not defined


let e=undefined
let f=null
console.log(e, f)  // undefined null
console.log(typeof e, typeof f)  // undefined object
// typeof null is object  this is a bug in js from beginning  but cant be changed now due to backward compatibility  
// so always check null using strict equality ===
if(f === null){
    console.log("f is null")
}

const person={
    name: "John",
    age: 30,
    isLoggein: true
}
console.log(person)  // {name: 'John', age: 30, isLoggein: true}
person.age = 31  // can change properties of object even if object is declared using const
console.log(person)  // {name: 'John', age: 31, isLoggein: true


if(0){
    console.log(true);
    
}else{
    console.log(false);
}
person.isLoggein=person.isLoggein+10;
console.log(person.isLoggein);

// cconditionals

let age = 18;
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}


const color = "red";
color!="red"?console.log("Color is not red"):console.log("Color is red");


// logical operators
const isLoggedIn = true;
const hasSubscription = false;
if (isLoggedIn && hasSubscription) {
    console.log("Access granted to premium content.");
} else {
    console.log("Access denied. Please log in and subscribe.");
}   


//  loops
for (let i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}
let count = 1;
while (count <= 5) {
    console.log("Count:", count);
    count++;
}
do {
    console.log("Do-While Count:", count);
    count++;
} while (count <= 5);

// functions 
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Alice"));  // Hello, Alice!

const add=function(a,b){
    return a+b;
}
console.log(add(5,10));  // 15
const multiply=(a,b)=>a*b;
console.log(multiply(5,10));  // 50

//  unlimited arguments using spread operator

// spread operator
function sum(...numbers){
    return numbers.reduce((total,num)=>total+num,0);
}
let m=sum(1,2,3,4,5);  // 15
console.log(m);

function addno(){
    let ans=0;
    for(let i=0;i<arguments.length;i++){
        ans+=arguments[i];
    }
    console.log(ans);
    
}
addno(1,2,3,4,5,5);  // 15




