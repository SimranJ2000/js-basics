//Array methods
//toString()- is used to change the array into string.
let num = [1, 2, 3, 4]
let a = num.toString() // a is now a string
console.log(a)
console.log(typeof a)
//output-
// 1,2,3,4
//string
//join() - joins all the array operators using separator .
let b = num.join(" and ") 
//output- 1 and 2 and 3 and 4
// //similarly we can use _ also inplace of and to  make print like 
//1 _ 2 _ 3 _ 4 
console.log (b, typeof b)
// - 1 and 2 and 3 and 4 string
//pop() - remove last element from an array,update the orignal array and can return the popped value.
//num.pop()
//console.log(num) //output - [ 1, 2, 3 ]
//if we want to return that pop out element as well we can write
//let r = num.pop()
//console.log (num,r)
// [ 1, 2, 3 ] 4
//push()- add a new element at the end of the array. 
// it will modify the orignal array and return the new array length.
//let r = num.push(56)
//console.log(num,r)
// [ 1, 2, 3, 4, 56 ] 5
// shift()- it remove first element of an array and return it
//let r = num.shift()
//console.log(num,r)
//[ 2, 3, 4 ] 1
//unshift()-add element to begining and return new array length.
let r = num.unshift(78)
console.log(num,r)
// [ 78, 1, 2, 3, 4 ] 5



