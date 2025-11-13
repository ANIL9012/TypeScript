interface info{
    name:string,
    age:number,
    collage:string
}

interface teacherType extends info {
    subject:string
}

var studentObj:info = {
    name:"Anil Kumar",
    age:30,
    collage:"IET alwar"
}

var teacherObj:teacherType = {
    name:"sam",
    age:40,
    collage:"IET alwar",
    subject:"math"
}

console.log(teacherObj)
