// Calculate the total cost of buying a number of copies of a book.
function calculateBookTotal(price, quantity) {
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    throw new Error('Price must be a non-negative number');
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error('Quantity must be a positive whole number');
  }

  return Number((price * quantity).toFixed(2));
}

module.exports = calculateBookTotal;
