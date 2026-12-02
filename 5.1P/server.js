const express = require('express');
const path = require('path');
const booksRoutes = require('./routes/books.routes');

const app = express();
const PORT = 3000;

// The public folder contains the webpage.
app.use(express.static(path.join(__dirname, 'public')));

// All book requests go through the books router.
app.use('/api/books', booksRoutes);

app.listen(PORT, () => {
  console.log(`Books catalogue is running at http://localhost:${PORT}`);
});
