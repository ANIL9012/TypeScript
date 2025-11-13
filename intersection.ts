// type personTA = {name:string}
// type personTB = {age:number}
// type personC = personTA & personTB

interface personTA {name:string}
interface personTB {age:number}
type personC = personTA & personTB

var personDataA:personTA={name:"Anil"};
var personDataB:personTB={age:24};

var personDataC:personC = {name:"Rishabh",age:2}

console.log(personDataC)