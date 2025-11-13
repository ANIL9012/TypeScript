"use strict";
// let userData20:number|string|boolean = "Anil Kumar";
Object.defineProperty(exports, "__esModule", { value: true });
var userData22;
userData22 = {
    name: "Anil Kumar",
    city: "Rampur"
};
var userData21 = {
    id: 100,
    email: "kumar@gmail.com"
};
function checkUserInfo(data) {
    if (data.name != undefined) {
        console.log("This is a userData");
    }
    else {
        console.log("This is a userInfo");
    }
}
checkUserInfo(userData21);
//# sourceMappingURL=typeGurad.js.map