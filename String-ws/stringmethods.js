let Name = "Harry"
console.log(Name.length)

console.log(Name.toUpperCase())
console.log(Name.toLowerCase())
console.log(Name.slice(2,4))
console.log(Name.slice(2))
console.log(Name.replace("Har" , "Per"))
// (2,4) means 0 se  count krk 2 tak jake waha se dikhaya  jayega aur fir 2 se 3 tak 4 or end  include nh hoga .
//output - rr
//but if (2) rahega so it will show till end from 2 . output-rry
let friend = "Naman"
let enemy = "harish"
console.log(friend.concat(" is a friend  of a ",enemy , " OK "))
// by concat method we can add string together.
//output-Naman is a friend  of a harish
let enemy2 = "              Meena"
console.log(enemy2)
//output-               Meena  it will print with space only .
//so to remove the space we use trim method
console.log(enemy2.trim())
let fr = "Shivika"
console.log(fr[0])
console.log(fr[1])
console.log(fr[2])
console.log(fr[3])
//output-
// S
//h
//i
//v
//Quik quiz : use a for loop to print a string.
let str = ""
for(i=0; i<fr.length ; i ++){
str += fr[i]
}
    console.log(str)
// not - strings are immutable we cannot change but can make new string but cannot change  orignal will be same .




