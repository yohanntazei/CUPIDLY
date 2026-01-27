const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/posts', (req, res) => {
  res.json([
    { id: 1, author: 'Alice', content: 'J’aime les idées qui bousculent.' },
    { id: 2, author: 'Bob', content: 'La philosophie est mon terrain de jeu.' }
  ]);
});

app.listen(5000, () => console.log('Backend running on port 5000'));