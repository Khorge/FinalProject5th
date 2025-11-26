const Submission = require('../models/Submission');
const Exam = require('../models/Exam');

// @desc    Submit an Exam (Student)
// @route   POST /api/submissions
// @access  Student
exports.submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body; // answers = [{ questionId, questionText, answerText }]

    // 1. Check if student already submitted
    const existingSubmission = await Submission.findOne({ 
      student: req.user.id, 
      exam: examId 
    });
    
    if (existingSubmission) {
      return res.status(400).json({ msg: "You have already submitted this exam." });
    }

    // 2. Create Submission
    const newSubmission = new Submission({
      student: req.user.id,
      exam: examId,
      answers: answers,
      isEvaluated: false,
      status: 'Submitted'
    });

    await newSubmission.save();
    res.json({ msg: "Exam submitted successfully!" });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get Submissions for a specific Exam (Lecturer)
// @route   GET /api/submissions/exam/:examId
// @access  Lecturer
exports.getSubmissionsForExam = async (req, res) => {
  try {
    // 1. Verify the exam belongs to this lecturer (Security)
    const exam = await Exam.findById(req.params.examId);
    if (!exam) return res.status(404).json({ msg: "Exam not found" });

    if (exam.createdBy.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized to view these submissions" });
    }

    // 2. Fetch submissions and populate Student details (Name/Email)
    const submissions = await Submission.find({ exam: req.params.examId })
      .populate('student', 'name email studentId')
      .sort({ createdAt: -1 });

    res.json(submissions);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Grade a Submission (Manual Marking)
// @route   PUT /api/submissions/grade/:id
// @access  Lecturer
exports.gradeSubmission = async (req, res) => {
  try {
    // req.body should look like: 
    // { gradedAnswers: [{ questionId, obtainedMarks, comments }] }
    const { gradedAnswers } = req.body; 

    let submission = await Submission.findById(req.params.id);
    if (!submission) return res.status(404).json({ msg: "Submission not found" });

    let totalScore = 0;

    // Loop through the submitted answers and update marks
    submission.answers.forEach(answer => {
      // Find the grading data for this specific question
      const gradeData = gradedAnswers.find(
        g => g.questionId === answer.questionId.toString()
      );

      if (gradeData) {
        answer.obtainedMarks = gradeData.obtainedMarks;
        answer.comments = gradeData.comments || "";
      }
      
      // Add to total
      totalScore += answer.obtainedMarks;
    });

    submission.totalScore = totalScore;
    submission.isEvaluated = true;
    submission.status = 'Graded';

    await submission.save();
    res.json({ msg: "Grading saved successfully", totalScore });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get Student Results (For Admin/Lecturer viewing)
// @route   GET /api/submissions/results
// @access  Admin, Lecturer
exports.getAllResults = async (req, res) => {
  try {
    const results = await Submission.find({ isEvaluated: true })
      .populate('student', 'name classEnrolled')
      .populate('exam', 'title totalMarks')
      .sort({ createdAt: -1 });
      
    res.json(results);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};