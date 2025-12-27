// Q1 
//     1.
// const fs = require("fs");

// const getData = fs.createReadStream("./big.txt", {
//   encoding: "utf8"
// });

// getData.on("data", (chunk) => {
//   console.log(chunk);
// });

// getData.on("end", () => {
//   console.log("Mission Completed!!");
// });

//    2.
// const fs = require("fs");

// const getData = fs.createReadStream("./source.txt");
// const SetData = fs.createWriteStream("./dest.txt");

// getData.pipe(SetData);

// SetData.on("finish", () => {
//   console.log("Mission Completed");
// });

//    3.
// const fs = require("fs");
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// const source = fs.createReadStream("./data.txt");
// const destination = fs.createWriteStream("./data.txt.gz");
// const gzip = zlib.createGzip();

// pipeline(
//   source,
//   gzip,
//   destination,
//   (err) => {
//     if (err) {
//       console.error("Pipeline failed:", err);
//     } else {
//       console.log("File compressed successfully");
//     }
//   }
// );

//Q3
// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// function writeUsers(data) {
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
// }

// const server = http.createServer((req, res) => {
//   res.setHeader("Content-Type", "application/json");

//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";

//     req.on("data", chunk => body += chunk);
//     req.on("end", () => {
//       const newUser = JSON.parse(body);
//       const data = readUsers();

//       const emailExists = data.users.find(
//         u => u.email === newUser.email
//       );

//       if (emailExists) {
//         res.end(JSON.stringify({ message: "Email already exists." }));
//         return;
//       }

//       const id = data.users.length
//         ? data.users[data.users.length - 1].id + 1
//         : 1;

//       data.users.push({ id, ...newUser });
//       writeUsers(data);

//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });
//   }

//   else if (req.method === "PATCH" && req.url.startsWith("/user/")) {
//     const id = Number(req.url.split("/")[2]);
//     let body = "";

//     req.on("data", chunk => body += chunk);
//     req.on("end", () => {
//       const updates = JSON.parse(body);
//       const data = readUsers();

//       const user = data.users.find(u => u.id === id);

//       if (!user) {
//         res.end(JSON.stringify({ message: "User ID not found." }));
//         return;
//       }

//       Object.assign(user, updates);
//       writeUsers(data);

//       res.end(JSON.stringify({ message: "User updated successfully." }));
//     });
//   }

//   else if (req.method === "DELETE" && req.url.startsWith("/user/")) {
//     const id = Number(req.url.split("/")[2]);
//     const data = readUsers();

//     const index = data.users.findIndex(u => u.id === id);

//     if (index === -1) {
//       res.end(JSON.stringify({ message: "User ID not found." }));
//       return;
//     }

//     data.users.splice(index, 1);
//     writeUsers(data);

//     res.end(JSON.stringify({ message: "User deleted successfully." }));
//   }

//   else if (req.method === "GET" && req.url === "/user") {
//     const data = readUsers();
//     res.end(JSON.stringify(data.users));
//   }

//   else if (req.method === "GET" && req.url.startsWith("/user/")) {
//     const id = Number(req.url.split("/")[2]);
//     const data = readUsers();

//     const user = data.users.find(u => u.id === id);

//     if (!user) {
//       res.end(JSON.stringify({ message: "User not found." }));
//       return;
//     }

//     res.end(JSON.stringify(user));
//   }
//   else {
//     res.statusCode = 404;
//     res.end(JSON.stringify({ message: "not found" }));
//   }
// });

// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });


// Q3
// 1. Event Loop is a system that allows Node.js to run many tasks at the same time,
// It checks if a task is finished and then executes it,
// This helps Node.js work without stopping while waiting for slow operations.

// 2. Libuv is a library used inside Node.js,
// It manages asynchronous operations like file system,
// timers, and network requests.
// Libuv also controls the Event Loop and helps Node.js run tasks in the background.

// 3. Node.js sends slow operations to Libuv to run in the background.
// When the operation is finished, the result is added to the Event Queue.
// The Event Loop then sends it to the Call Stack to be executed.

// 4. The Call Stack runs the current code line by line. 
// The Event Queue stores completed asynchronous tasks.
// The Event Loop moves tasks from the Event Queue to the Call Stack when it is empty.

// 5. The Node.js Thread Pool is used to run heavy tasks like file reading and encryption.
// The default size is four threads. 
// The size can be changed by setting the UV_THREADPOOL_SIZE environment variable.

// 6. Blocking code stops the program until it finishes.
// Non-blocking code runs without stopping the program. 
// Node.js mainly uses non-blocking code to improve performance and handle many requests.