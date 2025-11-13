// let userData20:number|string|boolean = "Anil Kumar";

// userData20 = true;

// if(typeof userData20 === "boolean"){
//     console.log("This is a boolean value")
// }else if(typeof userData20 === "string"){
//     console.log("This is a string value")
// }else{
//     console.log("This is a Number value")
// }

// function checkDataType(data:number|string){
//     if(typeof data == "number"){
//         console.log("This is a Number")
//     }else{
//         console.log("This is a string");
//     }
// }

// checkDataType(29);

// class Product21{

// }

// var p1 = new Product21();

// class Order21{

// }

// var O2 = new Order21();

// function checkDetails(data:Order21|Product21){
//     if(data instanceof Order21){
//         console.log("This is a Order")
//     }else{
//         console.log("This is a Product")
//     }
// }

// checkDetails(O2)


interface userData{
    name:string,
    city:string
}

interface userInfo{
    id:number,
    email:string
}


var userData22:userData | userInfo

userData22 = {
    name:"Anil Kumar",
    city:"Rampur"
}

var userData21:userData | userInfo={
    id:100,
    email:"kumar@gmail.com"
}

function checkUserInfo(data:userData|userInfo){
    if((data as userData).name !=undefined){
        console.log("This is a userData")
    }else{
        console.log("This is a userInfo")
    }
}

checkUserInfo(userData21)
