const { expect } = require('chai');
const request = require('supertest');
const app = require('../app');

describe('Book listing API', function () {
  it('returns all five books when no budget is supplied', async function () {
    const response = await request(app).get('/api/books');
    expect(response.status).to.equal(200);
    expect(response.body).to.be.an('array').with.lengthOf(5);
  });

  it('shows only the two books costing $22 or less', async function () {
    const response = await request(app).get('/api/books?maxPrice=22');
    expect(response.status).to.equal(200);
    expect(response.body.map(book => book.title)).to.deep.equal([
      'Jane Eyre', 'Pride and Prejudice'
    ]);
  });

  it('rejects a budget that contains letters', async function () {
    const response = await request(app).get('/api/books?maxPrice=hello');
    expect(response.status).to.equal(400);
    expect(response.body).to.have.property('error');
  });

  it('rejects a negative budget', async function () {
    const response = await request(app).get('/api/books?maxPrice=-1');
    expect(response.status).to.equal(400);
  });

  it('returns an empty list for the boundary budget of $0', async function () {
    const response = await request(app).get('/api/books?maxPrice=0');
    expect(response.status).to.equal(200);
    expect(response.body).to.deep.equal([]);
  });
});
