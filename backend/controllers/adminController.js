const User = require('../models/User');
const Exam = require('../models/Exam');
const Submission = require('../models/Submission');
// You might need these models later if you separate them, 
// but for now we can infer counts from Users and Exams
// or create placeholder counts if models don't exist yet.

exports.getAdminStats = async (req, res) => {
  try {
    // 1. Count Users by Role
    const studentCount = await User.countDocuments({ role: 'student' });
    const lecturerCount = await User.countDocuments({ role: 'lecturer' });
    const adminCount = await User.countDocuments({ role: 'admin' });
    
    // 2. Count Exams & Questions
    const exams = await Exam.find(); 
    const examCount = exams.length;
    
    // Calculate total questions across all exams
    let questionCount = 0;
    exams.forEach(exam => {
        questionCount += exam.questions ? exam.questions.length : 0;
    });

    // 3. Count Results (Submissions that are Graded)
    const resultCount = await Submission.countDocuments({ status: 'Graded' });

    // 4. Placeholder Counts (Since we haven't built separate Department/Course models yet)
    // You can replace these with real DB queries later
    const departmentCount = 6; 
    const classCount = 8;
    const courseCount = 6;

    res.json({
      department: departmentCount,
      class: classCount,
      lecturer: lecturerCount,
      student: studentCount,
      course: courseCount,
      question: questionCount,
      result: resultCount,
      user: studentCount + lecturerCount + adminCount // Total System Users
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};