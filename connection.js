const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "24233291BeL@L",
  database: "retail_store",
  multipleStatements: true
});

db.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Connected to MySQL");
});

module.exports = db;