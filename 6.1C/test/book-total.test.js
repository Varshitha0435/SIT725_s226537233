const { expect } = require('chai');
const calculateBookTotal = require('../src/calculateBookTotal');

describe('Book total calculation', function () {
  it('calculates the total for three $20 books', function () {
    expect(calculateBookTotal(20, 3)).to.equal(60);
  });

  it('rounds a normal decimal-price total to two places', function () {
    expect(calculateBookTotal(19.95, 2)).to.equal(39.90);
  });

  it('allows a free book as an edge case', function () {
    expect(calculateBookTotal(0, 1)).to.equal(0);
  });

  it('rejects a quantity of zero', function () {
    expect(() => calculateBookTotal(20, 0)).to.throw('Quantity');
  });

  it('rejects a negative price', function () {
    expect(() => calculateBookTotal(-5, 2)).to.throw('Price');
  });

  it('rejects part of a book as a quantity', function () {
    expect(() => calculateBookTotal(20, 1.5)).to.throw('Quantity');
  });
});
