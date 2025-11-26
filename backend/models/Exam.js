const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  type: { type: String, enum: ['MCQ', 'Descriptive'], required: true },
  options: [{ text: String, isCorrect: Boolean }], // For MCQs
  marks: { type: Number, required: true }
});

const ExamSchema = new mongoose.Schema({
  title: { type: String, required: true },
  instructions: { type: String, required: true }, // Mandatory reading
  durationMinutes: { type: Number, required: true },
  
  assignedToClass: { type: String, required: true }, // e.g., "CSA-2024"
  
  questions: [QuestionSchema], // Embedded questions
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Exam', ExamSchema);