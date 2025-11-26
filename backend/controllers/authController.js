const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. REGISTER USER (Admin Only)
exports.registerUser = async (req, res) => {
  try {
    const { name, email, uniqueId, role, department, classEnrolled } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    // CRITICAL: We use the uniqueId (Student ID/Lecturer ID) as the password
    user = new User({
      name,
      email,
      password: uniqueId, // This gets hashed automatically by the Model
      role,
      studentId: role === 'student' ? uniqueId : undefined,
      lecturerId: role === 'lecturer' ? uniqueId : undefined,
      department,
      classEnrolled
    });

    await user.save();
    res.json({ msg: `${role} registered successfully. Credentials: ${email} / ${uniqueId}` });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// 2. LOGIN USER
exports.loginUser = async (req, res) => {
  const { email, password } = req.body; // Password here is the ID entered by user

  try {
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

    // Validate ID (Password)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

    // Create JWT Token with Role
    const payload = {
      user: {
        id: user.id,
        role: user.role,
        name: user.name,
        classEnrolled: user.classEnrolled // Useful for fetching exams later
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET, 
      { expiresIn: '4h' }, // Session expires in 4 hours
      (err, token) => {
        if (err) throw err;
        res.json({ token, role: user.role });
      }
    );

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};