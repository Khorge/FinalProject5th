const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  createExam, 
  getLecturerExams, 
  getStudentExams, 
  getExamById 
} = require('../controllers/examController');

// @route   POST /api/exams
// @desc    Create Exam (Protected: Lecturers Only)
// Note: You can add a checkRole middleware here for extra security
router.post('/', auth, createExam);

// @route   GET /api/exams/lecturer
// @desc    Get all exams created by logged in lecturer
router.get('/lecturer', auth, getLecturerExams);

// @route   GET /api/exams/student
// @desc    Get available exams for the logged in student
router.get('/student', auth, getStudentExams);

// @route   GET /api/exams/:id
// @desc    Get specific exam details (Protected)
router.get('/:id', auth, getExamById);

module.exports = router;