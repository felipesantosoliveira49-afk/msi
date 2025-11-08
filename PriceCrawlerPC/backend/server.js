const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Conexão com MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pricecrawlerpc', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Rotas
app.use('/api/products', require('../routes/posts')); // Reutilizando a estrutura de posts para produtos

// Rota padrão
app.get('/', (req, res) => {
  res.json({ message: 'PriceCrawlerPC API está funcionando!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});