// function fruits<T>(name:T):T{
//     return name
// }

// let onlyFruit=fruits("apple");
// let onlyNum=fruits(10);
// let onlyBo=fruits(true)

// function fruitany(name:any):any{
//     return name
// }

// let stringAny = fruitany("aple");
// let numberAny = fruitany(20);
// let BoolAny = fruitany(true);


function userData44<T>(data:T[]):T {
    console.log(data[0])
}

let userCollection = userData44(["Anil","24"])
