// Q:1 Use  logical operators to find whether the age of a person lies between 10 and 20?
/*let age = prompt("what is your age?")
age = Number.parseInt(age)//converting string into integer.
if(age>10 && age <20){
    // console.log("your age lies between 10 and 20");// we will use alert instead of console.log
    // The reason alert and prompt are not working in the VS Code terminal is that these functions are part of the browser's JavaScript environment, not Node.js.
    //  The VS Code terminal runs Node.js, which doesn't support browser-specific functions like alert and prompt.
    alert("your age lies between 10 and 20")
    }
else{
    // console.log("your age does not lies between 10 and 20");
    alert("your age does not lies between 10 and 20");
}*/
//Q:2 Demonstrate the use of a switch case statement  in a javascript.
/*let age = prompt("what is your age");
switch(age){
case '12':
    alert("your age is 12");
    break;
   // console.log("your age is 12"); //again we are using alert instead of console 
case '13':
    alert("your age is 13");
    break;
case '14':    
     alert("your age is 14");;
     break;
case '15':    
      alert("your age is 15");
      break;
default:
    alert("your age is not special");
}*/
//Q:3 Write a javascript prpgram to find whether a number is divisible by 2 and 3.
/*let num = prompt("what is your age?")
num = Number.parseInt(num)//converting string into integer.
if (num %2 ==0 && num %3 ==0){
    alert("your number is divisible by 2  and 3");
}
else{
    alert("your number is not divisible by 2 and 3");
}*/
//Q:4 Write a javascript program to find whether a number is divisible by 2 or 3.
let number = prompt("Enter a number:");
    if (number % 2 === 0) {
        alert("This  is divisible by 2");
    } 
    else if (number % 3 === 0) {
        alert("This  is divisible by 3");
    } 
    else {
        alert("This is not divisible by 2 or 3");
    }
//Q:5 Print " you can drive" or "you cannot drive" based on age being greater than 18 using ternary operator
/*let age = 19;
let a = age >18? "you can drive" : "you cannot drive"
console.log(a);*/

