//Looping through arrays- Arrays can be looped through using the classical javascript for loop or through
//some other methods discussed below.
let num = [3, 5, 1, 2, 4]
//for(let i=0; i<num.length; i++){
    //console.log(num[i])
//}
//output-3,5,1,2,4
//foreach loop - calls a function once for each array element
num.forEach((element) => {
    console.log(element* element)
})
//output- 9,25,1,4,16
//Array.from - used to create an object(array) from any other object
let Name = "Tahsin"
let arr = Array.from(Name)
console.log(arr)
//output- [ 'T', 'a', 'h', 's', 'i', 'n' ]

//for..of loop- it's a short cut of to access the array items ie short cut of 1st program above.
for (let item of num){
    console.log(item)
}
//output- 3,5,1,2,4

// for..in loop - used to get an keys from an array
for (let i in num){
    console.log(i)
}
//output- 0,1,2,3,4