let a = prompt ("what is your age ?");
// let a= 45;
// let b = "what is your age ?";
// console.log(typeof a);
// console.log(typeof b);
a = Number.parseInt(a) // Converting a string to a integer
// console.log(typeof b)
if(a<0){
    alert("This is an invalid age");
}
else if(a<9){
    alert("you are kid and you cannot even think of driving");
}
else if(a<18 && a>9){
    alert("you are kid and you can think of driving after 18");
}
    else{
    alert("you can drive as you are above 18");
}
console.log("You can", a<18? "not drive":"drive");//ternary operator:? 
// it mean if a<18 it means it will print "not drive" 
// or if a is not less than 18 then it will print "drive"
