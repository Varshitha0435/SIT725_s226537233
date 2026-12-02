const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number, required: true },
  genre: { type: String, required: true },
  summary: { type: String, required: true },
  price: {
    type: mongoose.Schema.Types.Decimal128,
    required: true,
    get: (value) => value == null ? value : value.toString()
  }
}, {
  versionKey: false,
  toJSON: {
    getters: true,
    transform: (_doc, result) => { delete result._id; return result; }
  }
});

module.exports = mongoose.model('Book', bookSchema);
