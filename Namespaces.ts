namespace UserNameSpace {
  export class Auth {
    login() {
      console.log("User Login function");
    }
  }
  export function getList() {
    console.log("list of user",apiURL);
  }
  const apiURL="www.com"
}

namespace AdminNameSpace {
  class Auth {
    login() {
      console.log("User Login function");
    }
  }
  function getList() {
    console.log("list of user");
  }
}
var user8=new UserNameSpace.Auth()
user8.login()
UserNameSpace.getList()