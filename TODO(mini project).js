let btn=document.querySelector(".add");
let inp=document.querySelector("input");
let ul=document.querySelector("ul");
let item=document.createElement("li");
let deltbtn=document.createElement(".deltbtn");

btn.addEventListener("click",function(){
    item.innerText=inp.value;
    deltbtn.innerText="delete";
    dlt.classList.add("delete");

    item.appendChild(dlt);
    ul.appendChild(item);

    console.log(inp.value);
    inp.value="";//to empty the input text
})
deltbtn.addEventListener("click",function(){
    ul.removeChild(li);
    });
li.appendChild(deltbtn);

