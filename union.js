"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fruitsData() {
    var item = 1;
    if (item > 1) {
        return ["apple", "banana"];
    }
    else {
        return "apple";
    }
}
console.log(fruitsData);
function studentInfo(name) {
    if (typeof name == "string") {
        return name;
    }
    if (typeof name == "number") {
        return name;
    }
}
console.log(studentInfo("Anil Kuamr"));
console.log(studentInfo(576890));
//# sourceMappingURL=union.js.map