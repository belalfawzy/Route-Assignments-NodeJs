const db = require("./connection");

function addSupplier(name, phone) {
  const sql = "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)";

  db.query(sql, [name, phone], (err, result) => {
    if (err) throw err;
    console.log("Supplier added with ID:", result.insertId);
  });
}

addSupplier("supplier1", "01012345670");
addSupplier("supplier1", "01012345671");
addSupplier("supplier1", "01012345672");
addSupplier("supplier1", "01012345673");


function addProduct(name, price, stock, supplierId) {
  const sql = `
  INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
  VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, price, stock, supplierId], (err, result) => {
    if (err) throw err;
    console.log("Product added:", result.insertId);
  });
}

addProduct("Milk", 25.5, 100, 1);
addProduct("Zabady", 10 , 150, 2);
addProduct("Tona", 30 , 50, 3);
addProduct("Chipsy", 15, 300, 1);

function recordSale(productId, quantity) {

  const sql = `
  INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
  VALUES (?, ?, CURDATE())
  `;

  db.query(sql, [productId, quantity], (err, result) => {
    if (err) throw err;
    console.log("Sale recorded");
  });
}

recordSale(1, 3);