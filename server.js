const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = 3000;

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Change to your MySQL username
  password: 'ASH#84#BHARGAVA', // Change to your MySQL password
  database: 'blood_bank' // Create this database in MySQL Workbench
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.get('/api/donors', (req, res) => {
  db.query('SELECT * FROM donors', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/donors', (req, res) => {
  const { name, blood_type, contact } = req.body;
  db.query('INSERT INTO donors (name, blood_type, contact) VALUES (?, ?, ?)', [name, blood_type, contact], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.delete('/api/donors/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM donors WHERE id = ?', [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Donor deleted' });
  });
});

// Blood Inventory Routes
app.get('/api/inventory', (req, res) => {
  db.query('SELECT * FROM blood_inventory', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/inventory', (req, res) => {
  const { blood_type, quantity, expiry_date } = req.body;
  db.query('INSERT INTO blood_inventory (blood_type, quantity, expiry_date) VALUES (?, ?, ?)', [blood_type, quantity, expiry_date], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.put('/api/inventory/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  db.query('UPDATE blood_inventory SET quantity = ? WHERE id = ?', [quantity, id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Inventory updated' });
  });
});

app.delete('/api/inventory/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM blood_inventory WHERE id = ?', [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Inventory item deleted' });
  });
});

// Blood Requests Routes
app.get('/api/requests', (req, res) => {
  db.query('SELECT * FROM blood_requests', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/requests', (req, res) => {
  const { hospital_name, blood_type, quantity, contact } = req.body;
  db.query('INSERT INTO blood_requests (hospital_name, blood_type, quantity, contact) VALUES (?, ?, ?, ?)', [hospital_name, blood_type, quantity, contact], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.put('/api/requests/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  db.query('UPDATE blood_requests SET status = ? WHERE id = ?', [status, id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Request updated' });
  });
});

app.delete('/api/requests/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM blood_requests WHERE id = ?', [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Request deleted' });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});