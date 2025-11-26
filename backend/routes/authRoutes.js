const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Route: POST /api/auth/register
// Note: You should add middleware here later to ensure only Admin can access this
router.post('/register', registerUser);

// Route: POST /api/auth/login
router.post('/login', loginUser);

module.exports = router;