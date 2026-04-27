const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const session = require('express-session');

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
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session middleware
app.use(session({
  secret: 'blood-bank-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true in production with HTTPS
}));

// Authentication middleware
function requireAuth(req, res, next) {
  if (req.session.userId) {
    return next();
  } else {
    res.redirect('/login.html');
  }
}

function requireAdmin(req, res, next) {
  if (req.session.role === 'admin') {
    return next();
  } else {
    res.status(403).json({ error: 'Admin access required' });
  }
}

// Authentication routes
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Validation
  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }
  
  db.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (results.length > 0) {
      req.session.userId = results[0].id;
      req.session.role = results[0].role;
      res.json({ success: true, role: results[0].role });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  });
});

app.post('/register', (req, res) => {
  const { username, password, confirmPassword } = req.body;
  
  // Validation
  if (!username || !password || !confirmPassword) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }
  
  if (password !== confirmPassword) {
    res.status(400).json({ error: 'Passwords do not match' });
    return;
  }
  
  if (username.length < 3) {
    res.status(400).json({ error: 'Username must be at least 3 characters' });
    return;
  }
  
  if (password.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters' });
    return;
  }
  
  // Check if user already exists
  db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    if (results.length > 0) {
      res.status(409).json({ error: 'Username already exists' });
      return;
    }
    
    // Insert new user
    db.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', 
      [username, password, 'user'], 
      (err, result) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({ success: true, message: 'Registration successful! Please log in.' });
      }
    );
  });
});

app.get('/api/user', requireAuth, (req, res) => {
  db.query('SELECT id, username, role, created_at FROM users WHERE id = ?', [req.session.userId], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (results.length > 0) {
      res.json(results[0]);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  });
});

app.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// Protect main routes
app.get('/', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/donors', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'donors.html'));
});

app.get('/inventory', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'inventory.html'));
});

app.get('/requests', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'requests.html'));
});

// API Routes
app.get('/api/donors', requireAuth, (req, res) => {
  db.query('SELECT * FROM donors', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/donors', requireAuth, (req, res) => {
  const { name, blood_type, contact } = req.body;
  db.query('INSERT INTO donors (name, blood_type, contact) VALUES (?, ?, ?)', [name, blood_type, contact], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.delete('/api/donors/:id', requireAuth, requireAdmin, (req, res) => {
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
app.get('/api/inventory', requireAuth, (req, res) => {
  db.query('SELECT * FROM blood_inventory', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/inventory', requireAuth, requireAdmin, (req, res) => {
  const { blood_type, quantity, expiry_date } = req.body;
  db.query('INSERT INTO blood_inventory (blood_type, quantity, expiry_date) VALUES (?, ?, ?)', [blood_type, quantity, expiry_date], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.put('/api/inventory/:id', requireAuth, requireAdmin, (req, res) => {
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

app.delete('/api/inventory/:id', requireAuth, requireAdmin, (req, res) => {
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
app.get('/api/requests', requireAuth, (req, res) => {
  db.query('SELECT * FROM blood_requests', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(results);
  });
});

app.post('/api/requests', requireAuth, (req, res) => {
  const { hospital_name, blood_type, quantity, contact } = req.body;
  db.query('INSERT INTO blood_requests (hospital_name, blood_type, quantity, contact) VALUES (?, ?, ?, ?)', [hospital_name, blood_type, quantity, contact], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: result.insertId });
  });
});

app.put('/api/requests/:id', requireAuth, requireAdmin, (req, res) => {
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

app.delete('/api/requests/:id', requireAuth, requireAdmin, (req, res) => {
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