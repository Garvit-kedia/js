const sayhello=()=>{
    console.log("hello world");
}
sayhello()


const add=(...numbers)=>{
    return numbers.reduce((acc,cur)=>acc+cur,0);
}
console.log(add(5,10,78,96));  // 15
const multiply=(a,b)=>a*b;
console.log(multiply(5,10));  // 50

// hoisting
hoist();  // This is a hoisted function  it works because function declarations are hoisted to the top of their scope, allowing them to be called before they are defined in the code.
function hoist(){
    console.log("This is a hoisted function");
}
// this keyword in arrow functions
const person={
    name:"John",
    age:30,
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
person.greet();  // Hello, my name is John and I am 30 years old.