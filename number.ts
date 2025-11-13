var num1:number=10;
var num2:number=30;

var total = num1+num2;

console.log(total);

var octal:number=0o10001;
var hexa:number=0b0001;
var binary:number=0x0001;

console.log(octal+10);

var item:number=100;
var item2="50";
// var item2Converted=Number(item2)
var item2Converted=+item2
console.log(item+ +item2Converted)