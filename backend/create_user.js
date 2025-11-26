const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Ensure this path points to your User model
require('dotenv').config();

const createUser = async () => {
  try {
    // 1. Connect to Database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // 2. Define the User Details
    const email = "admin@test.com"; // <--- You will use this to login
    const password = "12345";       // <--- You will use this as password
    
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log('User already exists!');
      process.exit();
    }

    // 3. Hash the Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Save to Database
    const user = new User({
      name: "System Admin",
      email: email,
      password: hashedPassword, 
      role: "admin" // Can be 'lecturer' or 'student' too
    });

    await user.save();
    console.log('✅ User Created Successfully!');
    console.log('-----------------------------------');
    console.log(`📧 Email:    ${email}`);
    console.log(`🔑 Password: ${password}`);
    console.log('-----------------------------------');
    
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

createUser();