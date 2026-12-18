const express = require('express');
const books = require('./src/books');

const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Book Budget Checker',
    example: '/api/books?maxPrice=25'
  });
});

// GET /api/books shows the book list.
// An optional maxPrice filters the list to affordable books.
app.get('/api/books', (req, res) => {
  const input = req.query.maxPrice;

  if (input === undefined) {
    return res.status(200).json(books);
  }

  // Only accept a non-negative price with up to two decimal places.
  if (typeof input !== 'string' || !/^\d+(\.\d{1,2})?$/.test(input)) {
    return res.status(400).json({
      error: 'maxPrice must be zero or greater, with up to two decimal places'
    });
  }

  const maxPrice = Number(input);
  return res.status(200).json(books.filter(book => book.price <= maxPrice));
});

module.exports = app;
