//A function which takes function as an argument is high order function
function add(a,b,cb){
    let result = a+b;
    cb(result);
}
add(2,4,showResult){
    console.log(val);
});

function showResult(result){
    console.log(result);
}

//Time consuming task
add(400,10,(res)=>console.log(res));
