const mongoose = require('mongoose');
const User = require('./models/User'); 
require('dotenv').config();

const fixTeacher = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔌 Connected...");

    const email = "teacher@test.com";
    const plainPassword = "12345";

    // 1. Find Teacher
    const user = await User.findOne({ email });
    if (!user) {
        console.log("❌ Teacher not found. Run the seed script first.");
        process.exit();
    }

    // 2. SAVE PLAIN TEXT (Let the Model encrypt it!)
    // We send "12345". The User Model middleware catches it -> Encrypts it -> Saves it.
    user.password = plainPassword; 
    
    await user.save(); 

    console.log("✅ FIXED! Teacher password reset to: 12345");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixTeacher();