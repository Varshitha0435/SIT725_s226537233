const app = require('./app');

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Book Budget Checker running at http://localhost:${port}`);
});
