//Q1- write a program to print the marks of a student in an object using for loop.
let marks ={
    harry: 90,
    subham: 9,
    lavish: 56,
    monika: 4
}
for(let i= 0; i<Object.keys(marks).length; i ++){
    console.log("The marks of " + Object.keys(marks)[i] + "are" +marks[Object.keys(marks)[i]])
}

//Q2- write the program in Q1 using for in loop.
for(let key in marks ){
    console.log("The marks of " + key + "are" + marks[key])
}

//Q3- write a program o print try again untill the user enters the correct number.


let cn = 43
let i 
while(i!= cn){
    alert("try again")
    i = prompt("enter a number")
}
alert("you have entered a correct number")
//Q4- write a function to find mean of 5 numbers.
const mean =(a , b , c , d) =>{
    return (a+b+c+d)/4

}
console.log(mean(4,5,6,7))

//output- 5.5
