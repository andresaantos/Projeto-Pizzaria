const express = require('express');
const rotaCardapio = express.Router()
const pizzaController = require('../controllers/pizzaController');

rotaCardapio.get('/', pizzaController.listarPizzas);
rotaCardapio.get('/:id', pizzaController.buscarPorId);
rotaCardapio.delete('/:id', pizzaController.deletarPorId);
rotaCardapio.put('/:id', pizzaController.atualizarPorId);
rotaCardapio.post('/', pizzaController.adicionarPizza);

module.exports = rotaCardapio;