const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Article = require('../models/articleModel');

// [S4] Utility: sign a JWT valid for 1 day (payload = id + role)
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '1d'
  });
};

// POST /api/users/register (public)
const registerUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Nom , email et mot de passe requis' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({ message: 'Cet email est deja utilise' });
    }

    // Salted hash (cost factor = 10) -> password NEVER stored in clear
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // [S4 Exercise 2 - point 3] Privilege escalation guard:
    // a public registration can NEVER create an admin -> role is FORCED to 'user'.
    // The only legitimate way to become admin is PUT /api/users/:id/role
    // called by an existing admin.
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      role: 'user'
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/users/login (public)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email et mot de passe requis' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // Constant-time comparison against the stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users/profile (protected) - req.user was injected by "protect"
const getUserProfile = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users (admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// [S4 Exercise 1] PUT /api/users/update-password (protected)
const updateUserPassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: 'Ancien et nouveau mot de passe requis' });
    }

    // req.user excludes the password -> re-read the FULL document
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(401).json({ message: 'Non autorise , utilisateur introuvable' });
    }

    // Step 1: verify the old password against the stored hash
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Ancien mot de passe incorrect' });
    }

    // Step 2: new salt + new hash, then persist (save() runs schema validators,
    // so a too-short newPassword returns 400 automatically)
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.status(200).json({ message: 'Mot de passe mis a jour avec succes' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// [S4 Exercise 2 - point 4] PUT /api/users/:id/role (protect + adminOnly)
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Role invalide (user ou admin)' });
    }
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }
    user.role = role;
    await user.save();
    res.status(200).json({ message: `Role mis a jour : ${user.role}`, user });
  } catch (err) {
    if (err.name === 'CastError') {
      // [S3 Exercise 2] malformed ObjectId -> clean 400 instead of 500
      return res
        .status(400)
        .json({ message: 'Invalid resource identifier (ObjectId expected)' });
    }
    res.status(500).json({ message: err.message });
  }
};

// [S3 Exercise 1] DELETE /api/users/:id (protect + adminOnly)
// with a referential integrity guard: no deletion of an author who has articles
const deleteUser = async (req, res) => {
  try {
    const dependent = await Article.findOne({ author: req.params.id });
    if (dependent) {
      return res.status(400).json({
        message: 'Impossible to delete an author with published articles'
      });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully', id: req.params.id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res
        .status(400)
        .json({ message: 'Invalid resource identifier (ObjectId expected)' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  getAllUsers,
  updateUserPassword,
  updateUserRole,
  deleteUser
};
