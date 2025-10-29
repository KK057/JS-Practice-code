let todo=[];
let req=prompt("please enter your request");
while(true){
    if(req=="quit"){
        console.log("quitting app");
        break;
    }
    if(req=="list"){
        console.log("-------------");
        for(let i=0;i<todo.length;i++){
            console.log(i,todo[i]);
        }
        console.log("----------");
    }
    else if(req=="add"){
        let task= prompt("please enter your task");
        todo.push(task);
        console.log("task added");
    }else if(req=="delete"){
        let ind=prompt("Enter index u want to dlt");
        todo.splice(ind,1);
        console.log("task deleted");
    }else{
        console.log("Wrong request");
    }
   req= prompt("Enter your next request");
}