let name=prompt("Enter your name: ");
let birthyear=prompt("Enter your birth year: ");
let city=prompt("Enter your city: ");

let currentyear =new Date().getFullYear();
let age = currentyear-birthyear;
if(age>=18)
{
    alert("You are"+ " "+ age +" "+ "year old,You are eligible");
}
else{
    alert("Not eligible");
}
let hour = new Date().getHours();
if(hour<12)
{
    greeting="good morning";
}
else if(hour<18)
{
    greeting="good afternoon";
}
else{
    greeting="good evening";
}

alert(`${greeting},${name || "student"}! time to step forward!!!`);
let num1=Number(prompt("Enter a number: "));
let num2=Number(prompt("Enter your number: "));
let operator=prompt("choose any operator:\n +\n -\n *");
let result;
switch(operator)
{
    case "+":
       result=num1+num2;
       break;
    case "-":
        result=num1-num2;
        break;
    case "*":
        result=num1*num2;
        break;
    default:
        result="invalid operator";
        break;    
}
    alert("Result: "+result);

let quotes=["Dream big nothing can stop you.\nMistakes are step towards success.\n"]
let quote=quotes[Math.floor(Math.random()*quotes.length)];
alert("motivation:\n"+quote);

const myjson=`{"name" : "dharani", "birthyear" : "2008","city" : "tiruppur"}`;
const x=JSON.stringify(myjson);
const y=JSON.parse(myjson);
console.log(x);
console.log(y);