//Higher order array methods are map().Filter() and reduce()
//map()-create a new array by performing some operation on each array element.
let arr= [45, 23, 21]
console.log(arr)
let a= arr.map((value,index,array )=>{
   console.log(value, index, array)
    return value + 1
})
console.log(a)
//output- 
// 45 23 21
//[ 46, 24, 22 ]// without index and array but if we add index array with value all together .
//output will be below:
//45 0 [ 45, 23, 21 ]
//23 1 [ 45, 23, 21 ]
//21 2 [ 45, 23, 21 ]
//[ 46, 24, 22 ]

//filter()-filters an array with the values that passes a test creates a new array.
let arr2 = [45, 23, 21, 0, 3, 5]
let a2 = arr2.filter((a)=>{
   return a<10
})
console.log(a2)
//output- [ 0, 3, 5 ]
//Reduce() method-  Reduces an array to a single value.
let arr3= [1, 2, 3, 5, 2, 1]
let newarr3= arr3.reduce((h1 ,h2 )=>{
    return h1 + h2
})
console.log(newarr3)
//output-  14 

