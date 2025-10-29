//when children element is clicked then parent element event also gets triggered
let first=document.querySelector("#first");
let second=document.querySelector("#second");
let list=document.querySelector("ul");

first.addEventListener("click",function(event){
    event.stopPropagation();//this will stop event bubbling
    console.log("first div is clicked");
})
second.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("second div is clicked");
})
list.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("first div is clicked");
})