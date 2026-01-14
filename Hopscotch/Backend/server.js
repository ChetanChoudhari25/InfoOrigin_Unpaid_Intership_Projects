const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const { listHistory, addHistory, deleteHisory, getProducts, addProduct, getUsers } = require('./models/history');
const app = express();
const { signup, login, authMiddleware } = require('./auth');
const port = 3000;



app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hoppscotch Backend');
});

app.post('/auth/signup', signup);
app.post('/auth/login', login);

app.get('/history', listHistory);
// Protect add-history route
app.post('/add-history', authMiddleware, addHistory);
app.delete('/history/:id', deleteHisory);
app.get('/products', getProducts);
app.post('/products/add', authMiddleware, addProduct);
app.get('/users', getUsers);

// server.js

app.post('/generate-token', async (req, res) => {
  const { tokenUrl, client_id, client_secret, scope } = req.body;

  if (!tokenUrl || !client_id || !client_secret || !scope) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id,
        client_secret,
        scope, // e.g. "read write"
      })
    });

    const text = await response.text();
    console.log("Response from Okta:", text);

    try {
      const data = JSON.parse(text);
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: 'Failed to parse JSON from Okta', raw: text });
    }

  } catch (err) {
    console.error('Error fetching OAuth token:', err);
    res.status(500).json({ error: 'Proxy request error' });
  }
});






app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
