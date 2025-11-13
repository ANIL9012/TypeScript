var headingEl = document.querySelector("h1");
var headingElCla = document.querySelector(".headingStyle")!;
console.log(headingEl?.textContent)
console.log(headingElCla.classList)

var anchorEl = document.querySelector("a");
var anchorClass = document.querySelector(".anchorStyle")! as HTMLAnchorElement;

console.log(anchorClass.classList)
console.log(anchorEl?.href)