interface CollageType{
    name:string,
    location:string,
    students:number,
    branch?:number
}
let collageData3:Partial<CollageType>={
    name:"IIT Delhi",
    location:"Delhi"
}

function getCollageData(data:Partial<CollageType>){
    return data
}
getCollageData({name:"iit Bombay", location:"bombay"})

function getCollageData2(data:Required<CollageType>){
    return data
}
getCollageData2({name:"iit Bombay",location:"Bombay",students:30,branch:3})

var collageData4:Readonly<CollageType>={
    name:"iit Delhi",
    location:"Delhi",
    students:400,
    branch:5
}
collageData4.name="iit gurgaon"

var collageData5:Pick<CollageType,"name"|"location">={
    name:"iit Delhi",
    location:"Delhi",
}
var collageData6:Omit<CollageType,"students"|"branch">={
    name:"iit Delhi",
    location:"Delhi",
}

type APIStatus="loading"|"error"|"pending"|"success";
var APICall:Exclude<APIStatus, 'pending'>="success";
APICall="loading"

var APICall12:Extract<APIStatus, "error" | "success">;
APICall12="error";

type RandomType=string|number|undefined|null|string[];
var randomData:NonNullable<RandomType>=20;

type SiteRole = "Admin"|"user"|"guest"
var siteRoleOption:SiteRole="Admin"

var RoleName:Record<SiteRole,String>={
    Admin:"Anil",
    user:"Kumar",
    guest:"peter"
}
