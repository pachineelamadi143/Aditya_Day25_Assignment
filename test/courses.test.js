const request = require('supertest');
const chai = require('chai');
const expect = chai.expect;
const app = require('../app');

describe('Challenge 1 - Unit Tests: /api/courses', () => {

  // Test 1: GET all courses
  it('should return all courses', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
    expect(res.body.data).to.be.an('array');
  });

  // Test 2: GET single course (valid)
  it('should return a single course by id', async () => {
    const res = await request(app).get('/api/courses/1');
    expect(res.status).to.equal(200);
    expect(res.body.data).to.have.property('id', 1);
    expect(res.body.data).to.have.property('title');
    expect(res.body.data).to.have.property('duration');
  });

  // Test 3: GET single course (invalid)
  it('should return 404 for non-existing course', async () => {
    const res = await request(app).get('/api/courses/999');
    expect(res.status).to.equal(404);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Course not found');
  });

  // Test 4: POST create course (valid)
  it('should create a new course', async () => {
    const res = await request(app)
      .post('/api/courses')
      .send({ title: 'Vue.js Basics', duration: '3h' });
    expect(res.status).to.equal(201);
    expect(res.body.success).to.be.true;
    expect(res.body.data.title).to.equal('Vue.js Basics');
  });

  // Test 5: POST create course (missing fields)
  it('should return 400 if title or duration is missing', async () => {
    const res = await request(app)
      .post('/api/courses')
      .send({ title: 'Incomplete Course' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
    expect(res.body.message).to.equal('Title and duration required');
  });

  // Test 6: DELETE course (valid)
  it('should delete a course by id', async () => {
    const res = await request(app).delete('/api/courses/1');
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
    expect(res.body.message).to.equal('Course deleted');
  });

  // Test 7: DELETE course (invalid)
  it('should return 404 when deleting non-existing course', async () => {
    const res = await request(app).delete('/api/courses/999');
    expect(res.status).to.equal(404);
    expect(res.body.success).to.be.false;
  });

});