const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// [S4] 1. protect: validates the JWT and injects req.user into the request
const protect = async (req, res, next) => {
  let token;

  // Check the presence of the standard "Authorization: Bearer <token>" header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      // Extract the token (everything after "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // Cryptographic verification of the signature with the secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the authenticated user WITHOUT the password hash
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res
          .status(401)
          .json({ message: 'Non autorise , utilisateur introuvable' });
      }
      return next(); // identity is safe -> continue to the controller
    } catch (err) {
      // [S4 Exercise 3] explicit handling of expired tokens
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          message: 'Votre session a expire , veuillez vous reconnecter'
        });
      }
      return res
        .status(401)
        .json({ message: 'Non autorise , token invalide ou expire' });
    }
  }

  // No Authorization header at all
  return res.status(401).json({ message: 'Non autorise , aucun token fourni' });
};

// [S4] 2. adminOnly: Role-Based Access Control (RBAC) - reserves routes to admins
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res
    .status(403)
    .json({ message: 'Acces refuse : droits administrateur requis' });
};

module.exports = { protect, adminOnly };
