for(let i=0;i<=5;i++){
    console.log(i);
}
//Multiplication table
for(let i=1;i<=10;i++){
    console.log(`$5X${i}=${5*i}`);
}
//nested loops
for(let i=1;i<=5;i++)
    for(let j=1;j<=3;j++){
      console.log(j);
}
console.log("-"*10);
//while loops
let i=0;
while(i<=7){
    console.log(i);
    i++;
    if(i==5){
        break;
    }
}
//traversing in arrays
let girls=["shruti","jayanti","sanjana","preeti"];
for(let i=0;i<girls.length;i++){
    console.log(i,girls[i]);
}
//loops in arrays
let boys=[["ram","dilip","subham","kaushik"],["saurabh","deepjyoti"]];
for(let i=0;i<boys.length;i++){
    for(let j=0;j<boys[i].length;j++){
        if(boys.length-1==j){
            console.log("Another part of array");
        }
        console.log(boys[i][j]);
    }
}
console.log(10 * "q");
//for-of loops
for(i of girls){
    console.log(i);
}
for(char of "Kaushikkumar"){
    console.log(char);
}
for(i of boys){
    for(i of i){
        console.log(i);
    }
}