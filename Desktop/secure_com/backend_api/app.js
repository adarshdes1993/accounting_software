// Minimal Express backend for secure data storage
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const { isSuperAdmin } = require('./superadmin');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory store for demonstration (replace with cloud DB in production)
const users = {
  'user1': { password: 'secure', data: 'Sensitive cloud data' }
};

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (users[username] && users[username].password === password) {
    res.json({ success: true, data: users[username].data });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Example super admin-only route
app.post('/superadmin/update', isSuperAdmin, (req, res) => {
  // Only Prince can access this route
  res.json({ success: true, message: 'Super admin access granted. You can update code/features.' });
});

app.listen(4000, () => {
  console.log('Backend API running on http://localhost:4000');
});
