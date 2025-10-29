let man=["manoj",33,"bipul",333,45,24,890];
console.log(man[2]);
console.log(man.length);
console.log(man[10]);//undefined
console.log(man[0][4])
// arrays in js are objects as type
console.log(typeof(man));

//empty array
let student=[];//length:0
console.log([2,4,66,43,6,90,6,8,0,0,9].length);

//arrays are mutable
man[0]="kaushik";
console.log(man);
man[20]="Saurabh";// it will increase the length to index+1 
console.log(man);

//Arrays method
let cars=["maruti","bmw","honda","ferrari"];
cars.push("audi");//adds at last
console.log(cars);
cars.pop();//it also return the value of last
cars.pop();
console.log(cars);
cars.unshift("toyota");//adds at start
console.log(cars);
cars.shift();//delete from starts
console.log(cars);

console.log(cars.indexOf("BMW"));//-1
console.log(cars.indexOf("bmw"));

console.log(cars.includes("bmw"));//checks for existence
console.log(cars.includes("BMw"));

//cancatenation
let prime=[1,2,3,5,7];
let non$prime=[4,6,8];
console.log(prime.concat(non$prime));
//it will change none's value just creates another array

//reverse method
console.log(cars.reverse());

//in slice if parameters are wrong it will return empty array

//splice method
//str.splice(start,deletecount,item0,..,itemN)
cars.splice(0,2,"mercedes","lamborghini","SUV");
console.log(cars);

//sort
console.log(cars.sort());//it changes first to string then sorts it
//might be wrong for number sorting

//constants
//there value gets fixed
const pie=3.148;
//pie=3040;//error
const book=["x8x6x","3j29","z18er"];
book[0]="MM123";//error

//Arrays methods

//1.forEach
let arr1=[1,2,3,4,5];
let print=function(el){
    console.log(el);
};
arr1.forEach(print);
//from arrow func
arr1.forEach((el)=>{
    console.log(el);
});
//for object
let arr2=[{
    name:"kaushik",
    marks:99,
},{
    name:"Rohit",
    marks:34,
},{
    name:"Aayush",
    marks:9,
}];
arr2.forEach((student)=>{
    console.log(student.marks);
});

//2.Map
let num=[1,2,3,4];
let double =num.map((el)=>{
    return el*2;
});
console.log(double);
//for object
let gpa=arr2.map((student)=>{
    return student.marks/10;
});
console.log(gpa);

//3.Filter
//If conditions satisfies then element added to new array
let after_filter=num.filter((el)=>{
    return el%2==0;//even->true,odd->false
});
console.log(after_filter);

//4.Every method
//returns true if every element gives true
let output1=[1,2,4,6,8].every((el)=>{
    return el%2==0;
});
console.log(output1);

//5.Some method
//if for any element ,it is true then it returns true
let output2=[1,2,4,6,8].some((el)=>{
    return el%2==0;
});
console.log(output2);

//6.reduce method
//reduces to signle value
let output3=[1,2,3,4].reduce((acc,el)=>(acc+el));
console.log(output3);//2 arg
//every returned value will be stored in acc
//finding maximum value 
let arr3=[3,456,775,3,36,885];
let maximum=arr3.reduce((max,el)=> {
    if (el>max){
        return el;
    }else{
        return max;
    }
});
console.log(maximum);

//Destructuring in Array
let names=[2,3,4,6,7,8,4,45,77,5];
let [id1,id2,id3]=names;//values will be stored in multiple values
console.log(id1);
console.log(id2);
let [id5,id6,...id7]=names;//id7 will store the rest elements in array
console.log(id7);
