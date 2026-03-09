const express = require('express');
const app = express();
const porta = 3000;
const cardapioRouter = require('./src/routes/cardapio');

app.use(express.json());
app.use('/cardapio', cardapioRouter)

app.listen(3000, () => {
  console.log(`Servidor rodando em: http://localhost:${porta}`);
})