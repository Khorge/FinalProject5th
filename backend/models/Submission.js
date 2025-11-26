const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  
  answers: [{
    questionId: { type: mongoose.Schema.Types.ObjectId }, // Link to question
    questionText: String, // Store snapshot of question text
    answerText: String,   // Student's answer
    obtainedMarks: { type: Number, default: 0 }, // Lecturer fills this
    comments: { type: String, default: "" }      // Lecturer fills this
  }],

  totalScore: { type: Number, default: 0 },
  isEvaluated: { type: Boolean, default: false }, // Status flag
  status: { type: String, enum: ['Submitted', 'Graded'], default: 'Submitted' }
}, { timestamps: true });

module.exports = mongoose.model('Submission', SubmissionSchema);