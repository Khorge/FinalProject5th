const mongoose = require('mongoose');
const User = require('./models/User'); 
require('dotenv').config();

const finalFix = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🔌 Connected...");

    const email = "student1@test.com";
    const plainPassword = "12345";

    // 1. Find Admin
    const user = await User.findOne({ email });
    if (!user) {
        console.log("❌ User not found.");
        process.exit();
    }

    // 2. SAVE PLAIN TEXT (Let the Model encrypt it!)
    // We do NOT use bcrypt here. We let User.js do its job.
    user.password = plainPassword; 
    
    await user.save(); 

    console.log("✅ FIXED! Password reset to: 12345");
    console.log("The User Model has now encrypted it exactly ONCE.");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

finalFix();