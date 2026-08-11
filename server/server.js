const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Campus Event Discovery Portal REST API running cleanly.' });
});

// REST API Routers
app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  res.json({
    token: 'jwt-token-demo-xyz123',
    user: { id: 'usr-1', email, name: 'Aarav Sharma', role: 'student' }
  });
});

app.get('/api/events', (req, res) => {
  res.json({ success: true, count: 10, events: [] });
});

app.listen(PORT, () => {
  console.log(`Campus Event Discovery API Server running on port ${PORT}`);
});
