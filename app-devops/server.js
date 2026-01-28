const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('🚀 App rodando na NUVEM via CI/CD!');
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
