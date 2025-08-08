/*for (let i =0; i<34; i ++){
   console.log(i)//
}*/
// logic : for (let i =0; i<34; i ++) yaha  0 se 33 tak print hoga.if  console.log(i) hai toh.
//but console.log(i+1 ) hai to it will start printing from 1 and will goes till 34.
// Program to add first n natural numbers usin for loop.
/*let sum =0;
let n= prompt("enter the value of n")
n = Number.parseInt(n)
for (let i = 0;  i < n ; i++){
    sum += (i+1)
    console.log((i+1) , "+")
}
alert("Sum of first" + n + "natural number is " + sum); */
/* we will use alert  in place of console.log because we have used prompt and in vs code it will not run in terminal without html.*/
  //using for in loop  The for...in loop iterates over the properties of an object.
  /*let obj={
    harry:90,
    subh:45,
    shivika:56,
    ritika:57,
    shiv: 23,
  }
  for (let a in obj){
    console.log("marks of " +a+ " are " + obj[a])
}*/
  // output
/*marks of harry are 90
marks of subh are 45
marks of shivika are 56
marks of ritika are 57
marks of shiv are 23*/
  //using for of loop
  /*for (let b of "shivika"){
    console.log(b)
}*/
 // output in for of loop the object  should be iterable for - for of loop ek ek karke sari value ko print krega
 //The for...of loop iterates over iterable objects like strings, maps, sets, etc.//
 //output//
/*
 s
h
i
v
i
k
a 
*/
//while loop- pehle condition check hoti fir block run hota 
/*let n= prompt("enter the value of n")
n= Number.parseInt(n)
let i =0;
while(i<n){
   alert(i)
    i++;
}*/
//let n= 3 so it will print like 0,1,2.
//if we are not giving i++ after alert or console.log for while loop our browser can crash 
// because value will never become false so it will go on.never stop//
//Do while loop - pehle block run hota fir condition check hota hai
// do while execute alteast one time for sure.
/*let n= prompt("enter the value of n")
n= Number.parseInt(n)
let i =0;
do{
    alert(i)
    i++;  
}while (i<n)
*/
