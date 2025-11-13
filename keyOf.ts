type PersonT ={
    name:string,
    age:number,
    isEmp:boolean
}

let personData:PersonT={
    name:"Anil",
    age:20,
    isEmp:true
}

type PersonX = keyof PersonT
// let PersonDataX:keyof PersonT
let PersonDataX:keyof PersonT
PersonDataX="name";
PersonDataX="age";
PersonDataX="isEmp";

let UserX:keyof typeof PersonDataX="name"
