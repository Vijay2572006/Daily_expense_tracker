import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from './db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'xpense_super_secret_jwt_key_98765';
const COOKIE_NAME = 'xpense_session_token';

// Middleware to authenticate requests via HttpOnly cookie
export async function authenticateToken(req, res, next) {
  const token = req.cookies[COOKIE_NAME];
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required. No session token found.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Retrieve user from database
    const user = await db.get('SELECT id, username, tier, created_at FROM users WHERE id = ?', [decoded.userId]);
    if (!user) {
      res.clearCookie(COOKIE_NAME);
      return res.status(401).json({ error: 'User session invalid or expired.' });
    }

    req.user = user;
    next();
  } catch (err) {
    res.clearCookie(COOKIE_NAME);
    return res.status(401).json({ error: 'Session expired or token is invalid.' });
  }
}

// REGISTER ENDPOINT
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const cleanUsername = username.trim();
  if (cleanUsername.length < 3) {
    return res.status(400).json({ error: 'Username must be at least 3 characters long.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  try {
    // Check if user exists
    const existing = await db.get('SELECT id FROM users WHERE LOWER(username) = LOWER(?)', [cleanUsername]);
    if (existing) {
      return res.status(400).json({ error: 'Username is already taken.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const userId = 'usr_' + Math.random().toString(36).substr(2, 9);
    const createdAt = new Date().toISOString();

    // Insert user
    await db.run(
      'INSERT INTO users (id, username, password_hash, tier, created_at) VALUES (?, ?, ?, ?, ?)',
      [userId, cleanUsername, passwordHash, 'free', createdAt]
    );

    // Create JWT token
    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });

    // Set HttpOnly Cookie
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'lax'
    });

    res.status(201).json({
      id: userId,
      username: cleanUsername,
      tier: 'free'
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Database error occurred during registration.' });
  }
});

// LOGIN ENDPOINT
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  try {
    // Find user
    const user = await db.get('SELECT * FROM users WHERE LOWER(username) = LOWER(?)', [username.trim()]);
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    // Create token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

    // Set Cookie
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: 'lax'
    });

    res.json({
      id: user.id,
      username: user.username,
      tier: user.tier
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server database error during login.' });
  }
});

// LOGOUT ENDPOINT
router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ success: true, message: 'Logged out successfully.' });
});

// GET ME ENDPOINT
router.get('/me', async (req, res) => {
  const token = req.cookies[COOKIE_NAME];
  if (!token) {
    return res.json({ user: null });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await db.get('SELECT id, username, tier FROM users WHERE id = ?', [decoded.userId]);
    if (!user) {
      res.clearCookie(COOKIE_NAME);
      return res.json({ user: null });
    }
    res.json({ user });
  } catch (err) {
    res.clearCookie(COOKIE_NAME);
    res.json({ user: null });
  }
});

export default router;
