//Actions that can be performed on an object
const calculator={
    num:55,
    add: function(a,b){
        return a+b;
    },
    sub: function(a,b){
        return a-b;
    },
    mult: function(a,b){
        return a*b;
    },
    divi: function(a,b){
        return a/b;
    }
};
console.log(calculator.add(34,4));
console.log(calculator.sub(34,15));
//shorthand
const calculator1={
    add(a,b){
        return a+b;
    },
    sub(a,b){
        return a-b;
    }
};