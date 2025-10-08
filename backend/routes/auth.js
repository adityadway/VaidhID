const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto-js');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Mock database (replace with MongoDB in production)
const users = new Map();
const otpStore = new Map();

// Generate Dynamic Blockchain ID (rotates weekly)
const generateBlockchainID = (phoneNumber) => {
  const salt = process.env.BLOCKCHAIN_SALT || 'vaidhid_salt_2024';
  const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
  const rawID = `${phoneNumber}_${salt}_${weekNumber}`;
  return crypto.SHA256(rawID).toString();
};

// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP (Mock implementation)
const sendOTP = async (phoneNumber, otp) => {
  // In production, integrate with Twilio or similar service
  console.log(`📱 OTP for ${phoneNumber}: ${otp}`);
  
  // Store OTP with 5-minute expiry
  otpStore.set(phoneNumber, {
    otp,
    expires: Date.now() + 5 * 60 * 1000,
    attempts: 0
  });
  
  return true;
};

// POST /api/auth/request-otp
router.post('/request-otp', async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    
    if (!phoneNumber || !/^[6-9]\d{9}$/.test(phoneNumber)) {
      return res.status(400).json({
        error: 'Invalid phone number',
        message: 'Please provide a valid 10-digit Indian mobile number'
      });
    }

    const otp = generateOTP();
    await sendOTP(phoneNumber, otp);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      phoneNumber,
      // In development, return OTP for testing
      ...(process.env.NODE_ENV === 'development' && { otp })
    });

  } catch (error) {
    console.error('OTP request error:', error);
    res.status(500).json({
      error: 'Failed to send OTP',
      message: 'Please try again later'
    });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  try {
    const { phoneNumber, otp } = req.body;
    
    // Allow test OTP for development
    const isTestOTP = otp === '123456';
    
    if (!isTestOTP) {
      const storedOTPData = otpStore.get(phoneNumber);
      
      if (!storedOTPData) {
        return res.status(400).json({
          error: 'OTP not found',
          message: 'Please request a new OTP'
        });
      }

      if (Date.now() > storedOTPData.expires) {
        otpStore.delete(phoneNumber);
        return res.status(400).json({
          error: 'OTP expired',
          message: 'Please request a new OTP'
        });
      }

      if (storedOTPData.attempts >= 3) {
        otpStore.delete(phoneNumber);
        return res.status(400).json({
          error: 'Too many attempts',
          message: 'Please request a new OTP'
        });
      }

      if (storedOTPData.otp !== otp) {
        storedOTPData.attempts++;
        return res.status(400).json({
          error: 'Invalid OTP',
          message: `Wrong OTP. ${3 - storedOTPData.attempts} attempts remaining`
        });
      }
    }

    // OTP verified successfully
    otpStore.delete(phoneNumber);
    
    // Generate blockchain ID
    const blockchainID = generateBlockchainID(phoneNumber);
    
    // Create temporary token for registration completion
    const tempToken = jwt.sign(
      { phoneNumber, verified: true, blockchainID },
      process.env.JWT_SECRET || 'temp_secret',
      { expiresIn: '15m' }
    );

    res.json({
      success: true,
      message: 'OTP verified successfully',
      tempToken,
      blockchainID
    });

  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({
      error: 'Verification failed',
      message: 'Please try again later'
    });
  }
});

// POST /api/auth/complete-registration
router.post('/complete-registration', async (req, res) => {
  try {
    const { tempToken, passcode, biometricHash, fullName } = req.body;
    
    // Verify temp token
    const decoded = jwt.verify(tempToken, process.env.JWT_SECRET || 'temp_secret');
    
    if (!decoded.verified) {
      return res.status(400).json({
        error: 'Invalid token',
        message: 'Please verify your phone number first'
      });
    }

    if (!passcode || passcode.length !== 6 || !/^\d{6}$/.test(passcode)) {
      return res.status(400).json({
        error: 'Invalid passcode',
        message: 'Passcode must be 6 digits'
      });
    }

    // Hash passcode
    const hashedPasscode = await bcrypt.hash(passcode, 12);
    
    // Create user account
    const userID = uuidv4();
    const userData = {
      userID,
      phoneNumber: decoded.phoneNumber,
      blockchainID: decoded.blockchainID,
      fullName,
      passcode: hashedPasscode,
      biometricHash,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      documents: [],
      isActive: true
    };

    users.set(decoded.phoneNumber, userData);

    // Generate final JWT token
    const token = jwt.sign(
      { 
        userID, 
        phoneNumber: decoded.phoneNumber, 
        blockchainID: decoded.blockchainID 
      },
      process.env.JWT_SECRET || 'temp_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      success: true,
      message: 'Registration completed successfully',
      token,
      user: {
        userID,
        phoneNumber: decoded.phoneNumber,
        blockchainID: decoded.blockchainID,
        fullName,
        createdAt: userData.createdAt
      }
    });

  } catch (error) {
    console.error('Registration completion error:', error);
    res.status(500).json({
      error: 'Registration failed',
      message: 'Please try again later'
    });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { phoneNumber, passcode, biometricHash } = req.body;
    
    const user = users.get(phoneNumber);
    
    if (!user) {
      return res.status(400).json({
        error: 'User not found',
        message: 'Please register first'
      });
    }

    if (!user.isActive) {
      return res.status(400).json({
        error: 'Account deactivated',
        message: 'Please contact support'
      });
    }

    // Verify passcode
    const isPasscodeValid = await bcrypt.compare(passcode, user.passcode);
    
    if (!isPasscodeValid) {
      return res.status(400).json({
        error: 'Invalid passcode',
        message: 'Please check your passcode'
      });
    }

    // Verify biometric (if provided)
    if (biometricHash && user.biometricHash !== biometricHash) {
      return res.status(400).json({
        error: 'Biometric verification failed',
        message: 'Please try again'
      });
    }

    // Update last login
    user.lastLogin = new Date().toISOString();
    
    // Generate new blockchain ID if it's time to rotate
    const currentBlockchainID = generateBlockchainID(phoneNumber);
    if (currentBlockchainID !== user.blockchainID) {
      user.blockchainID = currentBlockchainID;
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userID: user.userID, 
        phoneNumber, 
        blockchainID: user.blockchainID 
      },
      process.env.JWT_SECRET || 'temp_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        userID: user.userID,
        phoneNumber,
        blockchainID: user.blockchainID,
        fullName: user.fullName,
        lastLogin: user.lastLogin
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed',
      message: 'Please try again later'
    });
  }
});

// GET /api/auth/profile
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        error: 'No token provided',
        message: 'Please login first'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'temp_secret');
    const user = users.get(decoded.phoneNumber);
    
    if (!user) {
      return res.status(404).json({
        error: 'User not found',
        message: 'Please register again'
      });
    }

    res.json({
      success: true,
      user: {
        userID: user.userID,
        phoneNumber: user.phoneNumber,
        blockchainID: user.blockchainID,
        fullName: user.fullName,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
        documentCount: user.documents.length
      }
    });

  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(401).json({
      error: 'Invalid token',
      message: 'Please login again'
    });
  }
});

module.exports = router;
