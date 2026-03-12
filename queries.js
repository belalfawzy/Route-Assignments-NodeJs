const db = require("./connection");

db.query(`
SELECT ProductID, SUM(QuantitySold) AS TotalSold
FROM Sales
GROUP BY ProductID
`, console.log);

db.query(`
SELECT *
FROM Products
ORDER BY StockQuantity DESC
LIMIT 1
`, console.log);

db.query(`
SELECT *
FROM Suppliers
WHERE SupplierName LIKE 'F%'
`, console.log);

db.query(`
SELECT *
FROM Products
WHERE ProductID NOT IN (SELECT ProductID FROM Sales)
`, console.log);

db.query(`
SELECT Products.ProductName, Sales.SaleDate
FROM Sales
JOIN Products ON Sales.ProductID = Products.ProductID
`, console.log);