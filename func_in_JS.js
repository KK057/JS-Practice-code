function hello(){
    console.log("Hi bro");
}
hello();//calling a function

function dice(){
    console.log("number is:",Math.floor(Math.random()*6)+1);
}
dice();
dice();

//func with arguments
function info(name,age){
    console.log(`${name} is ${age} years old`);
}
info("Kaushik",34)//order is very important in this

//return in func
function sum(a,b){
    return a+b;
    console.log("NOT printable");//after return nothing gets printed
}
console.log(sum(sum(2,3),44));
console.log(sum(37,100));

//concat function of using string
let str=["hello ","bro ","I ","want ","to ","kill ","you"];
function concat(str){
    let result="";
    for(let i=0;i<str.length;i++){
        result+=str[i];
    }
    return result;
}
console.log(concat(str));

//Default parameters
function sum2(a,b=2){
    return a+b;
}
console.log(sum2(23));//23 will be assigned to 'a'
//first arg will go to first always