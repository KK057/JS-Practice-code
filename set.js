 //setTimeout(function,timeout)
 console.log("Hi there!");
 setTimeout(()=>{
    console.log("Game loading..");
 },3000);// time in ms
 console.log("Please wait");

 //setInterval(function,timeout)
let id= setInterval(()=>{
    console.log("Be ready");
 },1000);//it will get repeated after 1sec

clearInterval(id);
//to stop it

//to print "Hello world" 5 times at intervals of 2s each
id=setInterval(()=>{
    console.log("Hello world");
},2000);
setTimeout(() => {
    clearInterval(id);
    console.log("Clear Interval ran");
},10000);