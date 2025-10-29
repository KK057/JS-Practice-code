arr=[4,5,6,2,2,43,55,3,3,3,3,2,2,];
let num=2;
for(let i=0;i<=arr.length;i++){
    if(arr[i]==num){
        arr.splice(i,1);
    }
}
console.log(arr);

let number=424242;
let count=0;
while(true){
    number=Math.floor(number/10);
    count++;
    if(number==0){
        break;
    }
}
console.log(count);

let number2=2429830;
let sum=0;
let copy=number2;
while(copy>0){
    let digit=copy%10;
    sum+=digit;
    copy=Math.floor(copy/10);
}
console.log(sum);