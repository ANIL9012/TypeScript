"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const inheritance = require("./inheritance");
var userInfo = {
    name: "Anil",
    age: 24,
    email: 'anil@gmail.com',
    password: "123@abc"
};
class User extends inheritance.Auth {
}
var user1 = new User();
user1.login(userInfo.name, userInfo.age);
console.log(userInfo);
//# sourceMappingURL=modules.js.map