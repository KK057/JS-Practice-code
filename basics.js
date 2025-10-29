console.log(2+2);
let num=333;
let sum=334;
let sum$=num+sum;
console.log(sum$);
console.log("sum is:",sum$);
let output="The real price is :"+(num)+"rupees";
console.log(output);

//conditional statements
let age=23;
if(age>=89 && age>39 || true){ //it's precendence move from left to right in every expression 
    console.log("You can do this!");
    console.log(15*'a');
}
if(age<=20){
    console.log("okay done!");
}
else if(!(age==18)){
    console.log("Not okay!");
}
else{
    console.log("Not valid!")
}

//practice prob
let str="apple";
if((str[0]==='a')&&(str.length>3)){
    console.log("safe");
}else{
    console.log("unsafe");
}

//switch statement
let game='play';
switch(game){
    case "play":
        console.log("game running");
        break;
    case "pause":
        console.log("paused");
        break;
    default:
        console.log("Nothing");    
}
//basic keywords
alert("page loading there");
let name=prompt("Enter name"); //To take input
console.error("This is an error");
console.warn("This is a warning mgs!");

//practice prob
let name1=prompt("Enter a name");
let age1=prompt("Enter age:");
alert(`${name} is ${age} years old`);

let img= document.querySelector('h1');
img.classList.add('green');
img.classList.remove('underline');

let para=document.createElement("p");
para.innerText="Hey I am RED"
document.querySelector('body').append('para');
para.classList.add("red");
