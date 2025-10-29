let age=92;//Global scope

function calAge(){
    let age=23;//Function scope
    console.log(age);
}
calAge();
console.log(age);

//block scope
{
    let a=22;
} 
console.log();//error

//Lexical scope
function sum(a,b){
    console.log("Enter details");
    return a*b;
}
console.log(sum);

//lexical scope
//outside func are accesible through inner func
function outfunc(){
    let x=4;
    let y=34;
    function innerfunc(){
        let a = 100;
        console.log(x);
        console.log(y);
    }
    innerfunc();//for calling innerfunc() by outfunc()
}
outfunc();

//functions expressions
let sum1 = function(a,b){
    return a+b;7
}
sum1(33,55); 
console.log(sum1);

//High order functions
//Takes one or multiple function as arg
function multiplegreet(func,count){//higher order func
    for(let i=1;i<=count;i++){
        func();
    }
  }
let greet =function(){
    console.log("hello");
  }
multiplegreet(greet,5);
multiplegreet(function(){console.log("namaste")},8);