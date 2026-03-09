const cardapioPizzas = require('../models/pizzasModel');

const listarPizzas = (req, res) => {
  res.json(cardapioPizzas)
}

const buscarPorId = (req, res) => {
  const idDaRota = parseInt(req.params.id);
  const pizzaAchada = cardapioPizzas.find(e => e.id === idDaRota);
  if(pizzaAchada){
    res.json(pizzaAchada);
  } else{
      res.status(404).json({erro: "Pizza não encontrada!"});
  }
}

const deletarPorId = (req, res) => {
  const idDaRota = parseInt(req.params.id);
  const pizzaAchada = cardapioPizzas.findIndex(e => e.id === idDaRota);
  if(pizzaAchada != -1){
    const nomePizza = cardapioPizzas[pizzaAchada].name;
    cardapioPizzas.splice(pizzaAchada, 1);
    res.json({mensagem: `A pizza de ${nomePizza} foi removida com sucesso!`});
  } else{
    res.status(404).json({erro: "Pizza não encontrada"});
  }
}

const atualizarPorId = (req, res) => {
  const idDaRota = parseInt(req.params.id);
  const pizzaAchada = cardapioPizzas.findIndex(e => e.id === idDaRota);

  if(pizzaAchada != -1){
    const novosDados = req.body;
    cardapioPizzas[pizzaAchada].name = novosDados.name;
    cardapioPizzas[pizzaAchada].ingredients = novosDados.ingredients;
    res.json({mensagem: "Pizza atualizada!"});
  } else{
    res.status(404).json({erro: "Pizza não encontrada!"});
  }

}

const adicionarPizza = (req, res) => {
  const idDaNovaPizza = req.body.id;
  const pizzaAchada = cardapioPizzas.findIndex(e => e.id === idDaNovaPizza)
  if(pizzaAchada === -1){
    const novaPizza = req.body
    cardapioPizzas.push(novaPizza);
    const nomePizza = novaPizza.name;
    res.json({mensagem: `Pizza de ${nomePizza} adicionado!`})
  } else{
    res.status(400).json({ erro: "Já existe uma pizza com esse ID no cardápio!" });
  }

}

module.exports = {
  listarPizzas,
  buscarPorId,
  deletarPorId,
  atualizarPorId,
  adicionarPizza
};