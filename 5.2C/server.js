const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
// The assignment asks for the localhost MongoDB URI directly in server.js.
const MONGO_URI = 'mongodb://127.0.0.1:27017/sit725_books_5_2c';

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use('/api/books', require('./routes/books.routes'));

app.use((err, req, res, next) => {
  console.error('Request failed:', err);
  res.status(500).json({ statusCode: 500, message: 'An unexpected server error occurred.' });
});

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Books Catalogue running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message);
    process.exitCode = 1;
  }
}

startServer();
