//Q1: Create a variable of type string and try to add a number to it.
let a = "Simran"
let b = 24
console.log( a + b);
//output =Simran24
//Q2:Use typeof operator to find datatype of the string in last question.
console.log(typeof (a + b))
//output  is- Simran24 , 2nd part - string.
console.log(typeof (b))
//output  is- Simran24 , 2nd part - string 3rd part- number.
//Q3: Create a const  object in javascript can you chnage it to hold a number later
const item = {
    name : "Simran"

}
//item = "54"; // This not possible assigning value to a constant variable . It will show
//  TypeError: Assignment to constant variable.//
//Q4: try to add a new key to a const object in problem 3 were you able to do it.?
item. name = "Tahsin";
item. age =27;
item. country= "Australia";
console.log(item);
//output- { name: 'Tahsin', age: 27, country: 'Australia' }//
//Q5:Write a program to create word meaning dictionary of 5 word
const dict={
    arrogant: "having or revealing an exaggerated sense of one's own importance or abilities.",
    beautiful:"pleasing the senses or mind aesthetically.",
    conscientious:"wishing to do ones work or duty well and thoroughly",
    Tahsin :"Acclaim; Appreciation; Beautification",
    Simran:"Meditation, Gift of God",
}
    console.log(dict.Simran);
    //output: Meditation, Gift of God //












