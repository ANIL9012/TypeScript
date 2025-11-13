class EmpInfo{
    _name:string="Anil";
    _email:string="anil@gmail.com";

    get name():string{
        return "MR. " +this._name
    }

    set name(val:string){
        this._email="emp" + val
    }
}

var emp1 = new EmpInfo();

console.log(emp1._email)
