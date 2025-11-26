const mongoose = require('mongoose');
const User = require('./models/User'); // Ensure path is correct
require('dotenv').config();

const createStudent = async () => {
  try {
    // 1. Connect to Database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔌 MongoDB Connected...');

    // 2. Define the Student Details
    const email = "Student1@test.com"; 
    const password = "12345";
    
    // 3. Clean up: Delete existing student if they exist (to avoid duplicates)
    await User.deleteOne({ email });

    // 4. Create the User Object
    // NOTE: We send the PLAIN TEXT password. 
    // The User Model middleware will encrypt it automatically.
    const user = new User({
      name: "Demo Student",
      email: email,
      password: password, 
      role: "student",
      studentId: "S2025001",     // Adding a Student ID for display
      classEnrolled: "OES116"    // Important: Matches the class in your Exam settings
    });

    // 5. Save to Database
    await user.save();

    console.log('✅ Student Created Successfully!');
    console.log('-----------------------------------');
    console.log(`📧 Email:    ${email}`);
    console.log(`🔑 Password: ${password}`);
    console.log(`🎓 Class:    OES116`);
    console.log('-----------------------------------');
    
    process.exit();
  } catch (err) {
    console.error("❌ Error creating student:", err);
    process.exit(1);
  }
};

createStudent();