//Spreads
//expands an iterable into mutiple values
//These 3 dots is used for it 
let arr=[10,45,67,8,6,54,58,9,6789,];
console.log(Math.min(...arr));

console.log(..."walmart company");

//spread with array literals
let arr1=[1,2,34,4,5,6];
let newarr=[...arr1];//for copying it
let chars=[..."Superman"];
console.log(chars);

let odd=[1,3,5,7,9];
let even=[2,4,6,8];
let both=[...odd,...even];
console.log(both);

//spread with object Literals
const student={
    name:"Kaushik",
    email:"ajni@gmail..com",
    pswrd:"abcdse"
};
const datacopy={...student,id:2454};//for copying object literals
//comma separating the keys:values

obj1={..."helloworld"};//chars will become values
console.log(obj1)
arr2=[356,88,7643,678,75];
obj2={...arr2};
console.log(obj2);

//Rest
//allows a function to take an indefinite number of args and budle them in a Array
function sum(...args){
    return args.reduce((add,el)=>add+el);
}
console.log("Sum is",sum(2,34,56,6,2));
