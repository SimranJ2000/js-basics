let marks_class_12 = [91, 82, 63, 84, false , null, "Not Present"]
console.log(marks_class_12)
console.log(marks_class_12[0])  
console.log(marks_class_12[1])
console.log(marks_class_12[2])
console.log(marks_class_12[3])
console.log(marks_class_12[4])
console.log(marks_class_12[5])
console.log(marks_class_12[6])
console.log(marks_class_12[7]) //  will be undefined
console.log("The length of marks_class_12 is", marks_class_12.length)
/*output-[ 91, 82, 63, 84, false, null, 'Not Present' ]
91
82
63
84
false
null
Not Present 
undefined
The length of marks_class_12 is 7
*/
marks_class_12[7] = 89 //  we can do adding a new value to the array
marks_class_12[0] = 96 // we can do changing the elements of an array
console.log(marks_class_12)
// [ 96, 82, 63, 84, false, null, 'Not Present', 89 ]
//Arrays are mutuable it can be change but strings are immutable strings cannot be change.
// In Js arrays are object the type of operator on arrays return object. see ex below.
console.log (typeof marks_class_12)
//out- object
//Quiz- you have to print all the element of an array using for loop using .length also

for (let i = 0; i < marks_class_12.length; i++) {
    console.log(marks_class_12[i]);
}
console.log("The length of marks_class_12 is", marks_class_12.length);



  