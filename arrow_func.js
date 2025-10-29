const cube=(n) =>{
    return n*n*n;
};
let c=cube(4);
console.log(c);

const pow=(a,b) =>{
    return a**b;
};
let p=pow(3,4);
console.log(p);

//implicit return
const mul=(a,b) =>(a*b);
let m=mul(33,76);
console.log(m);