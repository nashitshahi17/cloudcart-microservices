const express = require('express');
const app = express();

app.get('/users', (req, res) => {
  res.json([{name: 'Nashit'}]);
});

app.listen(3001, () => {
  console.log('User service running');
});