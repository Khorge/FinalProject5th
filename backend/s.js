const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const resetPass = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const email = "teacher@test.com"; // The email you are trying to use
    const newPassword = "12345";      // The password you want

    // 1. Find the user
    const user = await User.findOne({ email });
    
    if (!user) {
        console.log(`❌ Error: User ${email} does not exist in the database.`);
        console.log("Please run the 'seed_teacher.js' script I gave you earlier.");
        process.exit();
    }

    // 2. Hash the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 3. Update User
    user.password = hashedPassword;
    await user.save();

    console.log(`✅ Success! Password for ${email} has been reset.`);
    console.log(`Please login with password: ${newPassword}`);
    
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

resetPass();