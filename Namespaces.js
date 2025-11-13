"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var UserNameSpace;
(function (UserNameSpace) {
    class Auth {
        login() {
            console.log("User Login function");
        }
    }
    UserNameSpace.Auth = Auth;
    function getList() {
        console.log("list of user", apiURL);
    }
    UserNameSpace.getList = getList;
    const apiURL = "www.com";
})(UserNameSpace || (UserNameSpace = {}));
var AdminNameSpace;
(function (AdminNameSpace) {
    class Auth {
        login() {
            console.log("User Login function");
        }
    }
    function getList() {
        console.log("list of user");
    }
})(AdminNameSpace || (AdminNameSpace = {}));
var user8 = new UserNameSpace.Auth();
user8.login();
UserNameSpace.getList();
//# sourceMappingURL=Namespaces.js.map