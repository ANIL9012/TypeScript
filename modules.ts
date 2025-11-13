import inheritance = require("./inheritance");
import type UserInfoType = require("./Module_Export_interface/type");

var userInfo:UserInfoType={
    name:"Anil",
    age:24,
    email:'anil@gmail.com',
    password:"123@abc"
}


class User extends inheritance.Auth{

}

var user1 = new User();

user1.login(userInfo.name,userInfo.age)
console.log(userInfo)
