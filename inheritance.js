"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Auth = void 0;
class Auth {
    login(name, password) {
        if (name && password) {
            return "Student login";
        }
        else {
            return "Student is not login";
        }
    }
}
exports.Auth = Auth;
class Student extends Auth {
    result(marks) {
        if (marks > 33) {
            return "Pass";
        }
        else {
            return "Failed";
        }
    }
}
var s1 = new Student();
console.log(s1.result(60));
class Teacher extends Auth {
    subject(subject) {
        return "he teacher" + subject;
    }
}
var t1 = new Teacher();
console.log(t1.login("sam", "23454678"));
//# sourceMappingURL=inheritance.js.map