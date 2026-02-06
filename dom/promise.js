async function getData(){
let reuslt=await fetch('https://jsonplaceholder.typicode.com/todos/94');

console.log(await reuslt.json());

};
getData()


// let reuslt=await fetch('https://jsonplaceholder.typicode.com/todos/94')
// .then((data)=>{console.log(data)

// })
// .catch((error)=>{console.log(error)
// });

// console.log(reuslt);

   

