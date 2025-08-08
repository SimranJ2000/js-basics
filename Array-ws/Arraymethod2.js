//delete is operator not method
 let num = [1, 2, 3, 4, 5, 6, 7, 8, 9]
delete num[0]
console.log(num)
console.log(num.length) 
//output-[ <1 empty item>, 2, 3, 4, 5, 6, 7, 8, 9 ]
//9
// note- after using deleting operator according to 1st output 1 will be deleted 
// but still the count before delete operator or after it willl be same 9 it will not change .
//concat() - used to join arrays to the given array.return a new array but doesnot change an existing array.
 let num1 = [1, 2, 3, 4, 5, 6, 7, 8, 9]
 let num2 = [11, 12, 13, 14, 15, 16, 17, 18, 19]
 let num3 = [211, 212, 213, 414, 425, 436, 447, 458, 469]
 let newArray = num1.concat(num2 , num3)
 console.log(newArray)
 console.log(num1 , num2 , num3)
 //sort() - this method used to sort an array alphabetically.
 let num4 = [551, 22, 3, 14, 5, 6, 7, 8, 229]
 num4.sort()
 console.log(num4)
 //output- /*14, 22, 229, 3, 5,
  //551,  6,  7, 8. - these sorting done via word or u can say alphabetically, 
  //like starting from number 1 so first will be 14 and so on..
  //if we want to sort  the above sort into ascending order instead of just alphabetically sort. we use compare function.
  let compare=(a , b)=>{
    return  a-b // for ascending
    // for descending we will use b-a
  }
  let num5= [551, 22, 3, 14, 5, 6, 7, 8, 229]
  num5.sort(compare)
  num5.reverse()
  console.log(num5)
  //out- 3,  5,   6,   7, 8,
  //14, 22, 229, 551
  //for reverse()-  it will reverse the element of an source array.
  // //551, 229, 22, 14, 8,
    //7,   6,  5,  3
    //splice() - it can be used to add new item to an array
    let num6 = [551, 22, 3, 14, 5, 6, 7, 8, 229]
    num6.splice(2 , 3, 1021, 1022, 1023)
    // returns deleted items , modifies the array.(positon to add , no of elements to remove , elements to be added)        
    console.log(num6)
    //output-  551, 22, 1021, 1022,
  //1023,  6,    7,    8, 229 
  // if u want deleted items of an array
  let deletedValues = num6.splice(2 , 3, 1021, 1022, 1023)
   console.log(deletedValues)
   //output- [ 3, 14, 5 ]
  // slice() - slice out a piece from an array. it create a new array. it will not modify orignal array.
  let newNum = num6.slice(3)
  console.log(newNum)
  //output-[ 14, 5, 6, 7, 8, 229 ]
  // so starting from 3 index we will get all numbers.



  




 
