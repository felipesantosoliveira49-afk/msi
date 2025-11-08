const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['processador', 'placa-video', 'memoria', 'armazenamento', 'outros']
  },
  store: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  priceFormatted: {
    type: String,
    required: true
  },
  priceChange: {
    type: Number,
    default: 0
  },
  specifications: {
    type: Map,
    of: String
  },
  storePrices: [{
    store: String,
    price: String,
    priceNumber: Number
  }],
  icon: {
    type: String,
    default: 'fas fa-microchip'
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

// Índices para melhor performance nas buscas
productSchema.index({ category: 1 });
productSchema.index({ name: 'text', store: 'text' });

module.exports = mongoose.model('Product', productSchema);