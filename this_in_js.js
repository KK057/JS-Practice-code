const student={
    name:"Kaushik",
    phy:34,
    chem:31,
    maths:89,
    getAvg(){
        console.log(this);
        let avg=(this.phy + this.chem + this.maths)/3;
        console.log(`${this.name} got avg marks=${avg}`);
    }
}
student.getAvg();

function getAvg(){
    console.log(this);//Will give window object(highest type of object)
}
getAvg();

