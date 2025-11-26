const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// --- MODELS ---
// 1. User Model (Admin, Lecturer, Student)
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'lecturer', 'student'], required: true },
  studentId: String, // NIP or NIM
  classEnrolled: String,
  department: String
}, { timestamps: true });

// 2. Academic Models (Master Data)
const DepartmentSchema = new mongoose.Schema({ name: String }, { timestamps: true });
const ClassSchema = new mongoose.Schema({ name: String, department: String }, { timestamps: true });
const CourseSchema = new mongoose.Schema({ name: String }, { timestamps: true });

// 3. Exam System Models
const ExamSchema = new mongoose.Schema({
  title: String,
  instructions: String,
  durationMinutes: Number,
  assignedToClass: String,
  questions: [{ text: String, type: String, options: [{ text: String, isCorrect: Boolean }], marks: Number }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

const SubmissionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam' },
  answers: Array,
  totalScore: { type: Number, default: 0 },
  isEvaluated: { type: Boolean, default: false },
  status: { type: String, default: 'Submitted' }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Department = mongoose.model('Department', DepartmentSchema);
const Class = mongoose.model('Class', ClassSchema);
const Course = mongoose.model('Course', CourseSchema);
const Exam = mongoose.model('Exam', ExamSchema);
const Submission = mongoose.model('Submission', SubmissionSchema);

// --- SETUP ---
const app = express();
const connectDB = async () => {
  try { await mongoose.connect(process.env.MONGO_URI); console.log('✅ MongoDB Connected'); } 
  catch (err) { console.error(err); }
};
connectDB();
app.use(express.json());
app.use(cors());

// --- MIDDLEWARE ---
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) { res.status(401).json({ msg: 'Invalid token' }); }
};

// ================= ROUTES ================= //

// AUTH
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'User not found' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Wrong Password' });
    const token = jwt.sign({ user: { id: user.id, role: user.role } }, process.env.JWT_SECRET, { expiresIn: '4h' });
    res.json({ token, role: user.role });
  } catch (err) { res.status(500).send('Server Error'); }
});

// MASTER DATA: DEPARTMENTS
app.get('/api/departments', async (req, res) => res.json(await Department.find()));
app.post('/api/departments', async (req, res) => {
  await new Department(req.body).save();
  res.json({ msg: 'Saved' });
});
app.delete('/api/departments/:id', async (req, res) => {
  await Department.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

// MASTER DATA: CLASSES
app.get('/api/classes', async (req, res) => res.json(await Class.find()));
app.post('/api/classes', async (req, res) => {
  await new Class(req.body).save();
  res.json({ msg: 'Saved' });
});
app.delete('/api/classes/:id', async (req, res) => {
  await Class.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

// MASTER DATA: COURSES
app.get('/api/courses', async (req, res) => res.json(await Course.find()));
app.post('/api/courses', async (req, res) => {
  await new Course(req.body).save();
  res.json({ msg: 'Saved' });
});
app.delete('/api/courses/:id', async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

// MASTER DATA: USERS (Lecturer/Student)
app.get('/api/users/:role', async (req, res) => {
  res.json(await User.find({ role: req.params.role }));
});
app.delete('/api/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

// ADMIN STATS
app.get('/api/admin/stats', async (req, res) => {
  res.json({
    department: await Department.countDocuments(),
    class: await Class.countDocuments(),
    course: await Course.countDocuments(),
    lecturer: await User.countDocuments({ role: 'lecturer' }),
    student: await User.countDocuments({ role: 'student' }),
    user: await User.countDocuments()
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));