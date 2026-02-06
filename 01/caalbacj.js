function add(a, b,cb) {

    let resilt=a+b;
    cb(resilt)
}
add(2,4,function(val){
    console.log("the result is "+val);
})
add(5,10,(result)=>{
    console.log("the result is "+result);
})
add(5,10,(result)=> console.log(result));


function multiply(a, b,cb) {

    let resilt=a*b;
    cb(resilt)
    return ()=> console.log("the result is "+resilt);
}
let re= multiply(2,4,()=>{});
re();  // the result is 8
