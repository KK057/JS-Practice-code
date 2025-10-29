let btn=document.querySelector("button");
btn.addEventListener("click",function(){
    let red=Math.floor(Math.random() *255);
    let blue=Math.floor(Math.random() *255);
    let green=Math.floor(Math.random() *255);
    let randomcolor=`rgb(${red},${green},${green})`;
    let div=document.querySelector("div");
    div.style.backgroundColor=randomcolor;
})