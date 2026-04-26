// ============================================================
//  server/middleware/auth.js  –  JWT Authentication Middleware
// ============================================================

const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// ──────────────────────────────────────────────────────────
// protect  –  Verifies JWT token for protected routes
// ──────────────────────────────────────────────────────────
const protect = async (req, res, next) => {
  let token;

  // JWT tokens are sent in the Authorization header as:
  //   "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]; // Extract the token part
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }

  try {
    // Verify the token with our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the logged-in user's data to the request object (excluding password)
    req.user = await User.findById(decoded.id).select('-password');

    next(); // Proceed to the next middleware / route handler
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, token is invalid or expired' });
  }
};

// ──────────────────────────────────────────────────────────
// adminOnly  –  Restricts access to admin users only
// ──────────────────────────────────────────────────────────
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Admins only' });
  }
};

module.exports = { protect, adminOnly };
