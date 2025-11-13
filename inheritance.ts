export class Auth{
       login(name:string,password:string){
        if(name && password){
            return "Student login"
        }else{
            return "Student is not login"
        }
    }
}

class Student extends Auth{
    result(marks:number){
        if(marks > 33){
            return "Pass"
        }else{
            return "Failed"
        }
    }
   
}

var s1 = new Student();
console.log(s1.result(60))

class Teacher extends Auth{
     subject(subject:number){
        return "he teacher" + subject
    }
}

var t1 = new Teacher();
console.log(t1.login("sam","23454678"))

