const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  submitExam, 
  getSubmissionsForExam, 
  gradeSubmission,
  getAllResults 
} = require('../controllers/submissionController');

// Student submits exam
router.post('/', auth, submitExam);

// Lecturer views submissions for a specific exam
router.get('/exam/:examId', auth, getSubmissionsForExam);

// Lecturer grades a specific submission
router.put('/grade/:id', auth, gradeSubmission);

// Admin/Lecturer views all finalized results
router.get('/results', auth, getAllResults);

module.exports = router;