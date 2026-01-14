const db = require("../database/db");

const listHistory = (req, res) => {
  db.query('SELECT * FROM history', (err, results) => {
    if (err) {
      console.error('Query error:', err);
      return res.status(500).send('Server error');
    }
    res.json(results);
  });
};

const addHistory = (req, res) => {
  const { request, api_link } = req.body;

  if (!request || !api_link) {
    return res.status(400).send('Both "request" and "api_link" are required');
  }

  const query = 'INSERT INTO history (request, api_link) VALUES (?, ?)';
  const values = [request, api_link];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Insert error:', err);
      return res.status(500).send('Insert failed');
    }
    res.send('Single entry inserted successfully');
  });
};

const deleteHisory = (req, res) => {
  const id = req.params.id;
  const query = 'DELETE FROM history WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('Delete error:', err);
      return res.status(500).send('Delete failed');
    }
    res.send('Deleted successfully');
  });
}

const getProducts = (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) return res.status(500).send('Server error');
    if (result.length === 0) return res.status(404).send('No products found');
    res.status(201).json(result);
  });
}

const addProduct = (req, res) => {
  const { title, price } = req.body;
  if (!title || !price) {
    return res.status(400).send("Title and price are required");
  }

  db.query(
    "INSERT INTO products (title, price) VALUES (?, ?)",
    [title, price],
    (err, result) => {
      if (err) {
        console.error("Insert error:", err);
        return res.status(500).send("Insert failed");
      }
      res.send("Product added successfully");
    }
  );
};

const getUsers = (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) return res.status(500).send('Server error');
    if (result.length === 0) return res.status(404).send('No users found');
    res.status(201).json(result);
  });
}

module.exports = { listHistory, addHistory, deleteHisory, getProducts, addProduct, getUsers };
