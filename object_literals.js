let delhi={
    city1:"gurgaon",
    city2:"chandni chowk"
};
//Every keys are treated as string by JS
//keys:value
const student={    //const fixes address
    name:"kaushik",
    roll:56,
    marks:99.99,
    state:"jharkhand",
    sub:["maths","English","Physics","CS"]
};
console.log(student);

// To get values
console.log(student["name"]);
console.log(student.sub);//both could be used
console.log(student.sub[2]);
console.log(student.marks);

//JS automatically coverts objects keys to strings
//Even it is a number
const obj={
    1:"a",
    2:"b",
    true:"c",
    null:"d",
    undefined:"e"
};
console.log(obj.true);//no error
console.log(obj.undefined);//no error
obj.undefined="Ram";//changing values
console.log(obj.undefined);
obj.gender="Male";//creating new keys 
console.log(obj.gender);
//delete
delete obj.gender;
delete obj.null;

//nested objects
const classroom={
    kaushik:{
        grade:"A",
        city:"Delhi"
    },
    Aman:{
        grade:"B",
        city:"Kolkata",
        room:"5"
    },
    Saurabh:{
        city:"Gurgaon"
    }
}
console.log(classroom.kaushik.city="Bokaro");

//Array of objects
const office=[
    {
        room:"48",
        work:"debugging",
        job:"Microsoft"
    },
    {
        room:"23",
        work:"Tester"
    },
    {
        room:"30"
    }
];
console.log(office[0]);
office[0].room="100";
console.log(office[0]);

//Math object
console.log(Math.PI);
console.log(Math.floor(-5.985));//GIF
console.log(Math.abs(-293.2));//absolute
console.log(Math.pow(2,5));//power
console.log(Math.ceil(4.4));//gives higher value
console.log(Math.ceil(-3.003));

//random
//random gives output in 0 to 1
console.log(Math.floor(Math.random()*10));//to extract an integer

//To generate number b/w 1 to 100
console.log(Math.floor(Math.random()*100 + 1));

//To generate number b/w 21 to 25
console.log(Math.floor(Math.random()*5 + 21));

//Destructuring in object
const client={
    name:"Karan",
    age:55,
    company:"Azure",
    gender:"M"
};
let {company:industry,gender:sex,age:years=33}=client;
console.log(industry);
console.log(years);
console.log(sex);


