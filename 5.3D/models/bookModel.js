const mongoose = require('mongoose');

// A book may be published this year, but not in a future year.
const thisYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema({
  id: {
    type: String,
    required: [true, 'Book ID is required.'],
    unique: true,
    immutable: true,
    trim: true,
    match: [/^b\d+$/, 'Book ID must start with b followed by numbers (for example, b6).']
  },
  title: {
    type: String,
    required: [true, 'Title is required.'],
    trim: true,
    minlength: [2, 'Title must contain at least 2 characters.'],
    maxlength: [150, 'Title must not exceed 150 characters.']
  },
  author: {
    type: String,
    required: [true, 'Author is required.'],
    trim: true,
    minlength: [2, 'Author must contain at least 2 characters.'],
    maxlength: [100, 'Author must not exceed 100 characters.']
  },
  year: {
    type: Number,
    required: [true, 'Publication year is required.'],
    min: [1450, 'Publication year must be 1450 or later.'],
    max: [thisYear, 'Publication year cannot be in the future.'],
    validate: {
      validator: Number.isInteger,
      message: 'Publication year must be a whole number.'
    }
  },
  genre: {
    type: String,
    required: [true, 'Genre is required.'],
    trim: true,
    minlength: [3, 'Genre must contain at least 3 characters.'],
    maxlength: [60, 'Genre must not exceed 60 characters.']
  },
  summary: {
    type: String,
    required: [true, 'Summary is required.'],
    trim: true,
    minlength: [20, 'Summary must contain at least 20 characters.'],
    maxlength: [1000, 'Summary must not exceed 1000 characters.']
  },
  price: {
    type: mongoose.Schema.Types.Decimal128,
    required: [true, 'Price in AUD is required.'],
    validate: {
      validator(value) {
        if (value == null) return false;
        const amount = value.toString();
        // Only a positive AUD value with zero, one or two decimal places.
        return /^\d+(?:\.\d{1,2})?$/.test(amount) && Number(amount) > 0;
      },
      message: 'Price must be greater than 0 AUD with no more than 2 decimal places.'
    },
    get: (value) => value == null ? value : value.toString()
  }
}, {
  versionKey: false,
  toJSON: {
    getters: true,
    transform: (_doc, result) => {
      delete result._id;
      return result;
    }
  }
});

module.exports = mongoose.model('Book', bookSchema);
