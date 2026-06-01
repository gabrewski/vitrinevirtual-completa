const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// conexão com o mongoDB
mongoose.connect('mongodb://127.0.0.1:27017/vitrine');

const ProdutoSchema = new mongoose.Schema({
  title: String,
  artist: String,
  price: String,
  date: String,
  imageUrl: String
});

const Produto = mongoose.model('Produto', ProdutoSchema);

// listar produtos
app.get('/api/produtos', async (req, res) => {
  const produtos = await Produto.find();
  res.json(produtos);
});

// buscar um produto pelo ID
app.get('/api/produtos/:id', async (req, res) => {
  const produto = await Produto.findById(req.params.id);
  res.json(produto);
});

// cadastrar produto
app.post('/api/produtos', async (req, res) => {
  const novoProduto = new Produto(req.body);
  await novoProduto.save();
  res.json(novoProduto);
});

app.listen(3001, () => {
  console.log('Servidor - porta 3001');
});