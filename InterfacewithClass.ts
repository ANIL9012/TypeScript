interface CollageDataType{
    name:string;
    displayTeacherName():void;
}


class collageData implements CollageDataType{
    name:string;
    constructor(cName:string){
        this.name=cName
    }
    displayTeacherName():void{
        console.log("Anil", "sam", "peter");
    }
    getStudentList(): string[]{
        return ["Anil", "sam", "bruce"]
    }
}

var collale1 = new collageData("IIT Dehli")
collale1.displayTeacherName();