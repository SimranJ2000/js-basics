// 7 types of primitive  data types are there in JS- 
//  nn bb ss u -> null, number. Boolean  , BigInt . String , Symbol .Undefined.
let a = null; // for null we have to declaire it's value  null to get print.
let b = 345;
let c = true; // can be false also.
let d = BigInt("567") + BigInt("6")
let e = "Simran"
let f = Symbol(" I am a nice symbol")
let g = undefined // if we are declairing like let g  without giving anything after that then also it will show undefined.
console.log(a, b, c, d, e, f, g)
console.log(typeof d)
//Objects in Js- it's a non primitive data type
const item = {
    "Simran": true,
    "Tahsin": false,
    "Tahsin": true, // the last value assigned to property will be printed ex:
    // "Tahsin": false,
    //"Tahsin": true, so it will overrride the previous one with current value so it will print the current one //
    "Gungun": undefined,
    "Shaan": 18,

}
console.log(item["Tahsin"])
// so if we giving something which is not present like : console.log(item["hjhscs"]) then also it will print undefined.
