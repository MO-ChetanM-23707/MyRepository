const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

let candidates = [];

// Get all candidates
app.get('/api/candidates', (req, res) => {
  res.json(candidates);
});

// Register a new candidate
app.post('/api/candidates', (req, res) => {
  const candidate = req.body;
  candidate.id = 'C' + (1000 + candidates.length);
  candidates.push(candidate);
  res.status(201).json(candidate);
});

// (Optional) Delete a candidate
app.delete('/api/candidates/:id', (req, res) => {
  const { id } = req.params;
  candidates = candidates.filter(c => c.id !== id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
