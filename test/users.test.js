const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../app');

describe('Challenge 2 - Integration Tests: /api/users', () => {

  // Test 1: GET all users
  it('should return all users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
    expect(res.body.data).to.be.an('array');
    expect(res.body.data.length).to.be.greaterThan(0);
  });

  // Test 2: GET single user (valid)
  it('should return a single user by id', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.property('id', 1);
    expect(res.body.data).to.have.property('name');
    expect(res.body.data).to.have.property('email');
  });

  // Test 3: GET single user (invalid)
  it('should return 404 for non-existing user', async () => {
    const res = await request(app).get('/api/users/999');
    expect(res.status).to.equal(404);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('User not found');
  });

  // Test 4: POST register user (valid)
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ name: 'Charlie', email: 'charlie@example.com' });
    expect(res.status).to.equal(201);
    expect(res.body.success).to.be.true;
    expect(res.body.data.name).to.equal('Charlie');
    expect(res.body.data.email).to.equal('charlie@example.com');
  });

  // Test 5: POST register user (missing fields)
  it('should return 400 if name or email is missing', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ name: 'NoEmail' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Name and email required');
  });

  // Test 6: DELETE user (valid)
  it('should delete a user by id', async () => {
    const res = await request(app).delete('/api/users/2');
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
    expect(res.body.message).to.equal('User deleted');
  });

  // Test 7: DELETE user (invalid)
  it('should return 404 when deleting non-existing user', async () => {
    const res = await request(app).delete('/api/users/999');
    expect(res.status).to.equal(404);
    expect(res.body.success).to.be.false;
  });

  // Test 8: Status route
  it('GET /status should return App is live', async () => {
    const res = await request(app).get('/status');
    expect(res.status).to.equal(200);
    expect(res.body.message).to.equal('App is live');
  });

});