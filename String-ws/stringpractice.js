//Q1-what will the following print in javascript? for below console
//console.log("har \" .length")
let str ="Har\""
console.log(str.length)
//ans: 4
//Q2- explore the includes , starts with & ends with function of a string.

//.includes basically return true or false.
const sentence = "The quick brown fox jumps over the lazy dog.";
const word = "fox";
console.log(sentence.includes(word))
console.log(`The word "${word}" ${sentence.includes(word) ? "is" : "is not"} in the sentence`);

//starts with
const str1 = "Saturday night plans";
console.log(str1.startsWith("Sat"));
// Expected output: true
console.log(str1.startsWith("Sat", 3));
// Expected output: false

//ends with
const str2 = "Cats are the best!";
//total 18 characters are there in sentence including spaces and ! .

console.log(str2.endsWith("best!"));
// Expected output: true

console.log(str2.endsWith("best", 17));
// Expected output: true

const str3 = "Is this a question?";

console.log(str3.endsWith("question"));
// here it is ends with question with ? and in console it is inly question without ? so it is false.
// Expected output: false

//Q3- write a program to convert a given string into lowercase.
let Name = "Simran Jahan"
console.log(Name.toLowerCase())
//Q4- Extract the amount out of this string. below
//  "Please give Rs 1000"
let str4 = "Please give Rs 1000"
//let amount = str4.slice("Please give Rs".length)
//or by counting the character of string
let amount = str4.slice(15)
console.log(amount)
//Q5- Try to change 4rth character of given string were you able to do it//
let friend = "Deepak"
friend[3] = "s"
console.log(friend)
// it will not give error it will give Deepak only in output of vs code.
//Ans- NO because string is immutable
