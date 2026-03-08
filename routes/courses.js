const express = require('express');
const router = express.Router();

let courses = [
  { id: 1, title: 'Node.js Basics', duration: '4h' },
  { id: 2, title: 'React Advanced', duration: '6h' },
];

// GET all courses
router.get('/', (req, res) => {
  res.status(200).json({ success: true, data: courses });
});

// GET single course
router.get('/:id', (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
  res.status(200).json({ success: true, data: course });
});

// POST create course
router.post('/', (req, res) => {
  const { title, duration } = req.body;
  if (!title || !duration)
    return res.status(400).json({ success: false, message: 'Title and duration required' });
  const newCourse = { id: courses.length + 1, title, duration };
  courses.push(newCourse);
  res.status(201).json({ success: true, data: newCourse });
});

// DELETE course
router.delete('/:id', (req, res) => {
  const index = courses.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1)
    return res.status(404).json({ success: false, message: 'Course not found' });
  courses.splice(index, 1);
  res.status(200).json({ success: true, message: 'Course deleted' });
});

module.exports = router;