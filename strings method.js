let msg="   Hello file  ";//for trimming white space in starting & ending
console.log(msg.trim());
//strings are immutable
new_msg=msg.trim();
console.log(new_msg);
msg=" Hi there   ";//changing is possible 

console.log(msg.toUpperCase());
console.log(msg.toLowerCase());//it is case sensitive
console.log(msg.indexOf('H'));
console.log(msg.indexOf('llo'));
console.log(msg.indexOf('there'));//will give index of first

//method chaining
let newmsg=msg.trim().toUpperCase();//executed left to right

//slice method
//str.slice(start,end) or str.slice(start)
let str="Ihateyou";
console.log(str.slice(5));
console.log(str.slice(0,4));
console.log(str.slice(-1));//indexing from behind

//Replace method
let new1=str.replace("hate","love");//only first occurence is replaced
console.log(new1);
let new2=str.replace("you","everyone");
console.log(new2);

//repeat method
let str3="Mango";
console.log(str3.repeat(3)); 

