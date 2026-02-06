
const students = [
  { name: "Alice", age: 20, grade: 85 },
  { name: "Bob", age: 22, grade: 92 },
  { name: "Charlie", age: 23, grade: 78 },
  { name: "David", age: 21, grade: 88 },
];

console.log(students);
students.forEach((student)=>{
    console.log(student.name + " is " + student.age + " years old and scored " + student.grade);
})
let names=students.map((student)=> student.name);
console.log(names);  // ["Alice", "Bob", "Charlie", "David"]


let ans=students.find((student)=> student.grade > 90);  // { name: "Bob", age: 22, grade: 92 }
console.log(ans);
let filtered=students.filter((student)=> student.grade > 80);
console.log(filtered);
