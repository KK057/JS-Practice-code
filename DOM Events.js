let btn1=document.querySelector('button');

console.dir(btn1);

btn1.onclick=function(){
    console.log("button was clicked");
}; //alert could also be put there

//another way
function sayhI(){
    alert("HI");
}
btn1.onclick=sayhI;

//Loop
let btns=document.querySelector("button");
for (btn of btns){
    btn.onclick=sayHI;
    btn.onmouseenter=function(){
        console.log("Mouse entered");
    }
    console.dir(btn);
}
function sayHI(){
    alert("HI");
}

//Event Listeners
//element.addEventListener(event,callback)
function sayHI(){
    alert("HI");
}
function sayname(){
    alert("kaushik");
}
let btns3=document.querySelector("button");
for(btn of btns3){
btn.addEventListener("click",sayHI);
btn.addEventListener("click",sayname);
btn.addEventListener("dbclick",function(){
    console.log("You double clicked");
})
}

//this in Event listeners
let p=document.querySelector("p");
let h1=document.querySelector("h1");
let h3=document.querySelector("h3");
let btn=document.querySelector("button");

function changecolor(){
    this.style.backgroundColor="green";
}
btn.addEventListener("click",changecolor);
h1.addEventListener("click",changecolor);
h3.addEventListener("click",changecolor);
p.addEventListener("click",changecolor);
//when 'this' is used in a callback of event handler of something, it refers to that something

//Keyboard Events
let inp=document.querySelector("input");
inp.addEventListener("keydown",function (event){
    console.log(event);
    console.log("Key is pressed");
})
inp.addEventListener("kedown",function(event){
    console.log(event);
    console.log("key is released");
})
//event arg is object

//event -key or code
let inp2=document.querySelector("input");
inp2.addEventListener("keydown",function (event){
    console.log("Key is=",event.key);
    console.log("code is=",event.code);
    console.log("Key is pressed");
})

//more examples
let inp3=document.querySelector("input");
inp3.addEventListener("keypress",function(event){
    if(event.code=="ArrowUp"){
        console.log("Car moves upward");
    }else if(event.code=="ArrowDown"){
        console.log("Car moves downward");
    }else if(event.code=="ArrowLeft"){
        console.log("Car moves left");
    }else if(event.code=="ArrowRight"){
        console.log("car moves right");
    }
});

//Form Events
let form=document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();//this func will prevent from redirecting to actions
    alert("Form submitted");
})

//Extracting form Data***
let form2=document.querySelector("form");
form2.addEventListener("submit",function(event){
    event.preventDefault();//this func will prevent from redirecting to actions
    let inp=document.querySelector("input");
    console.dir(inp);
    console.log(inp.value);//will give the input text
})

//more example
let form3=document.querySelector("form");
form3.addEventListener("submit",function(event){
    event.preventDefault();//this func will prevent from redirecting to actions
    let user=document.querySelector("#user");
    let pswrd=document.querySelector("#pswrd");
    console.log(`${user.value} has password of ${pswrd.value}`);
})

//another way
let form4=document.querySelector("form");
form4.addEventListener("submit",function(event){
    event.preventDefault();//this func will prevent from redirecting to actions
    console.dir(form);
    let user=this.elements[0];
    let pswrd=this.elements[1]; 
    console.log(`${user.value} has password of ${pswrd.value}`);
})
 
//"change" events
//This will only track last and first change state
let form5=document.querySelector("form");
form5.addEventListener("change",function(event){
    event.preventDefault();
    console.log("Input is changed");
    console.log("final input=",this.value);
})

//"input" event
//triggers even with small changes
let form6=document.querySelector("form");
form6.addEventListener("input",function(event){
    event.preventDefault();
    console.log("Input is changed");
    console.log("final input=",this.value);
})

//Load event
window.addEventListener("load", (event) => {
  console.log("page is fully loaded");
});