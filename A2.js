// 1.
// const fun = () => {
//     console.log({
//         File: __filename,
//         Dir: __dirname
//     });
// }

// fun();


//2.
// const p = require("path")
// const fun = (path) => {
//     return p.basename(path)
// }
// console.log(fun("/user/files/report.pdf"))

//3.
// const p = require("path")
// const fun = (obj) => p.format(obj);
// console.log(fun({ dir: "/folder", name: "app", ext: ".js" }));

//4.
// const p = require("path")
// const fun = (path) => {
//     return p.extname(path);
// }
// console.log(fun("/docs/readme.md"));

//5.
// const p = require("path")
// const fun = (input) => {
//     return { Name: p.parse(input).name, Ext: p.parse(input).ext };
// }
// console.log(fun("/home/app/main.js"));

//6.
 const p = require('path')
// const fun = (a) => {
//     return p.isAbsolute(a);
// }
// console.log(fun("/home/user/file.txt"));

//7.
// const fun = (...inn) => {
//     return p.join(...inn);
// }
// console.log(fun("src","components","App.js"));

//8.
// const fun = (inn) => {
//     return p.resolve(inn);
// }
// console.log(fun("./index.js"));

//9.
// const fun = (p1, p2)=> {
//     return p.join(p1, p2);
// }
// console.log(fun("/folder1", "folder2/file.txt"));

//10. #I Used Chatgpt in this Question
const fs = require("fs");
// const fun = (path) => {
//     fs.unlink(path, (err) => {
//         if (err) return console.log(err);
//         console.log(`The ${p.basename(path)} is deleted.`);
//     });
// }
// fun("./file.txt");

//11.
// const create = (folder) =>{
//     fs.mkdirSync(folder, { recursive: true });
//     return "Success";
// }
// console.log(create("./newFolder"));

//12.
 const EventEmitter = require("events");
 const em = new EventEmitter();
// em.on("start", () => {
//     console.log("Welcome Belal");
// });
// em.emit("start");

//13.
// em.on("login", (name) => {
//     console.log(`User logged in: ${name}`);
// });
// em.emit("login", "Belal");

//14.
// const read = (p) => {
//     console.log("the file content is: ", fs.readFileSync(p, "utf8"));
// }
// read("./f.txt");

//15.
// const fun = (path, p) => {
//     fs.writeFile(path, p, (err) => {
//         if (err) return console.log(err);
//         console.log("Saved");
//     });
// }
// fun("./f.txt", "Async save");


//16.
// const fun = (p) => {
//     return fs.existsSync(p);
// }
// console.log(fun("./f.txt"));

//17. #Used AI
// const os = require("os");
// function getOSInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }
// console.log(getOSInfo());