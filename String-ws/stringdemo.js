//string can be used as sigle and double quote Both.
let Name = "harry"
console.log(Name[2])
//console.log(Name.length)
let friend = 'prakash'
console.log(friend)
//Template literals - `` back tick it use instead of quotes
let boy1 = "promod"
let boy2 = "Nikhil"
//Nikhil is a friend of promod
let sentence = `${boy2}is a friend of ${boy1}`
// using $ we get output this- Nikhilis a friend of promod 
console.log(sentence)
// we can  insert variables  directly in template literals this is called string interpolation ex below
let a = ` this is {name}`
console.log(a)
//output -this is {name}

//Escape Sequence Characters
let fruit = 'Bana\'na'
console.log(fruit)
// we cannot  write like let fruit = 'Bana'na' JS will not understand this so we will use \' in place of that.
//basically single quote k andar sigke quote nh dal skte .
//output - Bana'na - here backslace  and single quote will work as single character.
//like if u try to find length of this varibale also we i will count like both as single character.
console.log(fruit.length)
//outpt= 7
// some note- \n will make new line from there.
let nut = 'cash\rew'
console.log(nut)
//output= ewsh .. so \r matches a carriage return character
let vegies = "Brin\tjal"
console.log(vegies)
//output = Brin    jal so  with \t we will  get space in betwwen like how we get when we use tab.
