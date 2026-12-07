const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  updateUserPassword,
  updateUserRole,
  deleteUser
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// ----- Public authentication routes -----
router.post('/register', registerUser);
router.post('/login', loginUser);

// ----- Private routes (JWT required) -----
router.get('/profile', protect, getUserProfile);
// [S4 Exercise 1] secure password renewal
router.put('/update-password', protect, updateUserPassword);

// [S4 Exercise 2 - point 4] admin-only role management
router.put('/:id/role', protect, adminOnly, updateUserRole);

// ----- Admin-only routes -----
router.get('/', protect, adminOnly, getAllUsers);
// [S3 Exercise 1] guarded user deletion (referential integrity inside)
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
