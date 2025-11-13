// type userDataType={
//     // mobile:number,
//     // id:number,
//     // marks:number,
//     // age:number

// }

type userDataType={
    name:string,
    id:number,
    mobile:number,
       readonly [key:string]:number|string
}

var userData7:userDataType={
    mobile:9999,
    id:10,
    marks:90,
    age:23,
    name:"Anil"
}
userData7.city="Noida"
