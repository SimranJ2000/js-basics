const hello = ()=>{
    console.log ("hey how are you. I am toh fine yar")

return "hi"
}
    function OnePlusAvg(x,y){
    //return Math.round( 1+ (x+y)/2) 
 return 1+(x+y)/2
}
// to round of the figure like 2.5 to 3 we will use Math.round  in js.
const sum=(p , q)=>{
//( p, q)=>{ ..this is called arrow function.
    return p+q
}
let a= 1;
let b = 2;
let c = 3;
//hello() this hello  function na koi value leta hai na koi value return krta hai
//now to make it return  we will write below- by let v now the return value comes under hello function 
let v =hello();
console.log(v)
 console.log("Average of a and b is " , OnePlusAvg(a,b))
 console.log("Average of b and c is " , OnePlusAvg(b,c))
 console.log("Average of c and a is " , OnePlusAvg(c,a))
 console.log(sum(9,7))
 // note -if we not invoke the function like -we are not giving console.log for it then it will not execute
// note- function can be make without argument as well.

