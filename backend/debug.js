const mongoose = require('mongoose');
const User = require('./models/User'); 
require('dotenv').config();

const checkUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('--- Current Users in Database ---');
    
    const users = await User.find({});
    
    if (users.length === 0) {
        console.log("❌ The database is EMPTY.");
    } else {
        users.forEach(u => {
            console.log(`Email: ${u.email} | Role: ${u.role}`);
            console.log(`Password Hash starts with: ${u.password.substring(0, 10)}...`);
            console.log('--------------------------------');
        });
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkUsers();