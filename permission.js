const db = require("./connection");

db.query(`
CREATE USER 'store_manager'@'localhost'
IDENTIFIED BY '1234'
`);

db.query(`
GRANT SELECT, INSERT, UPDATE
ON retail_store.*
TO 'store_manager'@'localhost'
`);

db.query(`
REVOKE UPDATE
ON retail_store.*
FROM 'store_manager'@'localhost'
`);

db.query(`
GRANT DELETE
ON retail_store.Sales
TO 'store_manager'@'localhost'
`);

console.log("Permissions configured");