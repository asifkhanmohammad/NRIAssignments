const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/auth');

// Register User
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const [existing] = await db.query('SELECT UserID FROM Users WHERE Email = ?', [email]);
    if (existing && existing.length > 0) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO Users (Name, Email, Phone, Password) VALUES (?, ?, ?, ?)',
      [name, email, phone || '', hashedPassword]
    );

    const token = jwt.sign(
      { id: result.insertId, email, role: 'User', name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: { id: result.insertId, name, email, phone, role: 'User' }
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const [users] = await db.query('SELECT * FROM Users WHERE Email = ?', [email]);
    if (!users || users.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.UserID, email: user.Email, role: 'User', name: user.Name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.UserID,
        name: user.Name,
        email: user.Email,
        phone: user.Phone,
        profileImage: user.ProfileImage,
        role: 'User'
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// Admin Login
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const [admins] = await db.query('SELECT * FROM Admins WHERE Email = ?', [email]);
    if (!admins || admins.length === 0) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const admin = admins[0];
    const isMatch = await bcrypt.compare(password, admin.Password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const token = jwt.sign(
      { id: admin.AdminID, email: admin.Email, role: admin.Role || 'Admin', name: admin.Name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Admin login successful',
      token,
      user: {
        id: admin.AdminID,
        name: admin.Name,
        email: admin.Email,
        role: admin.Role || 'Admin'
      }
    });
  } catch (err) {
    console.error('Admin Login error:', err);
    res.status(500).json({ message: 'Server error during admin login' });
  }
};

// Forgot Password
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  // Mock password reset link logic
  const resetToken = jwt.sign({ email }, JWT_SECRET, { expiresIn: '15m' });
  res.json({
    message: 'Password reset link sent to your email (simulated)',
    resetToken
  });
};

// Reset Password
exports.resetPassword = async (req, res) => {
  const { resetToken, newPassword } = req.body;
  if (!resetToken || !newPassword) {
    return res.status(400).json({ message: 'Token and new password required' });
  }

  try {
    const decoded = jwt.verify(resetToken, JWT_SECRET);
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.query('UPDATE Users SET Password = ? WHERE Email = ?', [hashedPassword, decoded.email]);
    res.json({ message: 'Password reset successfully. You can now login.' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid or expired password reset token' });
  }
};

// Get Profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const [users] = await db.query('SELECT UserID, Name, Email, Phone, ProfileImage, CreatedAt FROM Users WHERE UserID = ?', [userId]);
    if (!users || users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(users[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving profile' });
  }
};

// Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone } = req.body;
    let profileImage = req.file ? `/uploads/${req.file.filename}` : undefined;

    let sql = 'UPDATE Users SET Name = ?, Phone = ?';
    let params = [name, phone];

    if (profileImage) {
      sql += ', ProfileImage = ?';
      params.push(profileImage);
    }
    sql += ' WHERE UserID = ?';
    params.push(userId);

    await db.query(sql, params);

    const [updated] = await db.query('SELECT UserID, Name, Email, Phone, ProfileImage FROM Users WHERE UserID = ?', [userId]);
    res.json({ message: 'Profile updated successfully', user: updated[0] });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile' });
  }
};
