const Exam = require('../models/Exam');
const User = require('../models/User');

// @desc    Create a new Exam
// @route   POST /api/exams
// @access  Lecturer/Admin
exports.createExam = async (req, res) => {
  try {
    const { title, instructions, durationMinutes, assignedToClass, questions } = req.body;

    // Validation: Ensure questions exist
    if (!questions || questions.length === 0) {
      return res.status(400).json({ msg: "Exam must have at least one question." });
    }

    const newExam = new Exam({
      title,
      instructions,
      durationMinutes,
      assignedToClass, // e.g., "CSA-2024"
      questions, // Array of objects: { text, type, options, marks }
      createdBy: req.user.id // From JWT Middleware
    });

    const savedExam = await newExam.save();
    res.json(savedExam);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get All Exams (For Lecturer Dashboard)
// @route   GET /api/exams/lecturer
// @access  Lecturer/Admin
exports.getLecturerExams = async (req, res) => {
  try {
    // Lecturers see exams they created
    const exams = await Exam.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.json(exams);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get Exams for Student
// @route   GET /api/exams/student
// @access  Student
exports.getStudentExams = async (req, res) => {
  try {
    // 1. Get the Student's Class from their profile
    const student = await User.findById(req.user.id);
    if (!student) return res.status(404).json({ msg: "Student not found" });

    // 2. Find exams assigned to this specific class
    // CRITICAL: We use .select() to EXCLUDE the correct answers ("options.isCorrect")
    // Use projection to hide sensitive data
    const exams = await Exam.find({ assignedToClass: student.classEnrolled })
      .select('-questions.options.isCorrect') 
      .sort({ createdAt: -1 });

    res.json(exams);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get Single Exam Details (For attempting the exam)
// @route   GET /api/exams/:id
// @access  Student
exports.getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ msg: 'Exam not found' });

    // Security Check: If user is student, strip answers
    if (req.user.role === 'student') {
      const examObj = exam.toObject();
      
      // Remove 'isCorrect' flag from MCQs so they can't inspect element to find answers
      examObj.questions.forEach(q => {
        if (q.type === 'MCQ') {
          q.options.forEach(opt => delete opt.isCorrect);
        }
      });
      
      return res.json(examObj);
    }

    // If Lecturer, return full exam (with answers)
    res.json(exam);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};