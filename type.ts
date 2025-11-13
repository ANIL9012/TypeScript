type DataType = { name: string; email: string };

// type b = { email: string }; // Union lagana ho toh type hi use karna padega interface use nahi kar sakte
// type a = { name: string }; // Union lagana ho toh type hi use karna padega interface use nahi kar sakte

// type c = a | b; // Union lagana ho toh type hi use karna padega interface use nahi kar sakte

interface b { email: string }; // interface ke sath extends  use kar sakte union use nahi kar sakte hai
interface a { name: string }; // interface ke sath extends  use kar sakte union use nahi kar sakte hai

type c = a | b; //

var empData1: DataType = {
  name: "Anil",
  email: "sam@gmail.com",
};

var studentData: { name: string; email: string } = {
  name: "sam",
  email: "sam@gmail.com",
};

console.log(studentData);
