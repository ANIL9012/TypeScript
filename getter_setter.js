"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class EmpInfo {
    _name = "Anil";
    _email = "anil@gmail.com";
    get name() {
        return "MR. " + this._name;
    }
    set name(val) {
        this._email = "emp" + val;
    }
}
var emp1 = new EmpInfo();
console.log(emp1._email);
//# sourceMappingURL=getter_setter.js.map