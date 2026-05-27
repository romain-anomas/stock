// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const SECRET_KEY = "your_secret_key"; // replace with env variable in production

app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // replace with your MySQL username
  password: '',       // replace with your MySQL password
  database: 'SMS'
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// -------------------- USER AUTH --------------------

// Register User
app.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO Users (username, password, role) VALUES (?, ?, ?)",
    [username, hashedPassword, role || 'manager'],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("User registered successfully");
    }
  );
});

// Login User
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query("SELECT * FROM Users WHERE username = ?", [username], async (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(401).send("User not found");

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(401).send("Invalid credentials");

    const token = jwt.sign({ id: user.userID, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
  });
});

// Middleware for protected routes
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// -------------------- PRODUCT CRUD --------------------
app.post('/products', authenticateToken, (req, res) => {
  const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = req.body;
  db.query(
    "INSERT INTO Product VALUES (?, ?, ?, ?, ?, ?, ?)",
    [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Product added successfully");
    }
  );
});

app.get('/products', authenticateToken, (req, res) => {
  db.query("SELECT * FROM Product", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// -------------------- WAREHOUSE CRUD --------------------
app.post('/warehouses', authenticateToken, (req, res) => {
  const { warehouseCode, warehouseName, warehouseLocation } = req.body;
  db.query(
    "INSERT INTO Warehouse VALUES (?, ?, ?)",
    [warehouseCode, warehouseName, warehouseLocation],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Warehouse added successfully");
    }
  );
});

app.get('/warehouses', authenticateToken, (req, res) => {
  db.query("SELECT * FROM Warehouse", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// -------------------- TRANSACTION CRUD --------------------
app.post('/transactions', authenticateToken, (req, res) => {
  const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode, userID } = req.body;
  db.query(
    "INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode, userID) VALUES (?, ?, ?, ?, ?, ?)",
    [transactionDate, quantityMoved, transactionType, productCode, warehouseCode, userID],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Transaction recorded successfully");
    }
  );
});

app.get('/transactions', authenticateToken, (req, res) => {
  db.query("SELECT * FROM StockTransaction", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.put('/transactions/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { quantityMoved, transactionType } = req.body;
  db.query(
    "UPDATE StockTransaction SET quantityMoved=?, transactionType=? WHERE transactionID=?",
    [quantityMoved, transactionType, id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Transaction updated successfully");
    }
  );
});

app.delete('/transactions/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM StockTransaction WHERE transactionID=?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Transaction deleted successfully");
  });
});

// -------------------- REPORTS --------------------
app.get('/reports/daily', authenticateToken, (req, res) => {
  db.query(
    "SELECT productCode, SUM(quantityMoved) AS totalMoved, transactionType FROM StockTransaction WHERE DATE(transactionDate) = CURDATE() GROUP BY productCode, transactionType",
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
});

app.get('/reports/weekly', authenticateToken, (req, res) => {
  db.query(
    "SELECT productCode, SUM(quantityMoved) AS totalMoved, transactionType FROM StockTransaction WHERE YEARWEEK(transactionDate) = YEARWEEK(CURDATE()) GROUP BY productCode, transactionType",
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
});

app.get('/reports/monthly', authenticateToken, (req, res) => {
  db.query(
    "SELECT productCode, SUM(quantityMoved) AS totalMoved, transactionType FROM StockTransaction WHERE MONTH(transactionDate) = MONTH(CURDATE()) AND YEAR(transactionDate) = YEAR(CURDATE()) GROUP BY productCode, transactionType",
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    }
  );
});

// -------------------- SERVER --------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
