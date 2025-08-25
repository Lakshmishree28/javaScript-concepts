console.log("This is console mesege on JS");
console.log("This is an Error");
console.log("Warning message");
console.log("Information messages");
console.log("debugging details...");
//object
const student=[
    {sname: "sonu", Grade: "A"},
    {sname: "harsha", Grade: "B"},
];
console.table(student);
console.group("Group Logs")
console.log("Message-1");
console.log("mesage-2");
console.groupEnd();

console.groupCollapsed("collapsed GRoup")
console.log(("Mwssage inside collapsed group"));
console.groupEnd();
let isAdult=false;
console.assert(isAdult,"this person is not adult!..")