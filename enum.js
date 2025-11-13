"use strict";
// var who:string="student"
// who = "teacher"
Object.defineProperty(exports, "__esModule", { value: true });
var WhoType;
(function (WhoType) {
    WhoType["student"] = "student";
    WhoType["teacher"] = "teacher";
    WhoType["management"] = "management";
    WhoType["labStaff"] = "labStaff";
})(WhoType || (WhoType = {}));
var who = WhoType.teacher;
console.log(WhoType.teacher);
//# sourceMappingURL=enum.js.map