# 🚀 VaidhID Setup Guide

Complete step-by-step setup instructions for developers, reviewers, and AI models.

## 📋 Table of Contents
- [Prerequisites](#prerequisites)
- [Quick Setup](#quick-setup)
- [Detailed Setup](#detailed-setup)
- [Testing the Setup](#testing-the-setup)
- [Troubleshooting](#troubleshooting)
- [Next Steps](#next-steps)

---

## Prerequisites

### Required Software
| Software | Version | Download Link | Why Needed |
|----------|---------|---------------|------------|
| **Node.js** | 16+ | [nodejs.org](https://nodejs.org/) | JavaScript runtime |
| **npm** | 8+ | Included with Node.js | Package manager |
| **Expo Go** | Latest | [iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | Mobile testing |
| **Git** | Any | [git-scm.com](https://git-scm.com/) | Version control |

### Optional but Recommended
- **VS Code** - Code editor with great extensions
- **Postman** - API testing
- **MongoDB Compass** - Database GUI (for future features)

### System Requirements
- **OS**: macOS, Windows, or Linux
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space
- **Network**: WiFi connection (same network for phone and computer)

---

## Quick Setup

### For Reviewers & Quick Testing

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID/VaidhID-Prototype

# 2. Make startup script executable (Mac/Linux)
chmod +x start-project.sh

# 3. Run the automated setup
./start-project.sh
```

**That's it!** The script will:
- Install all dependencies
- Configure environment variables
- Start both backend and frontend
- Show a QR code to scan with Expo Go

**On your phone:**
1. Open Expo Go app
2. Scan the QR code
3. Wait for app to load
4. Start testing!

---

## Detailed Setup

### Step 1: Verify Prerequisites

```bash
# Check Node.js version
node --version
# Should show v16.x.x or higher

# Check npm version
npm --version
# Should show 8.x.x or higher

# Check if Expo CLI is installed globally
expo --version
# If not installed, run: npm install -g expo-cli
```

### Step 2: Clone and Navigate

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/VaidhID.git

# Navigate to project folder
cd VaidhID/VaidhID-Prototype

# Verify you're in the right place
ls -la
# You should see: package.json, backend/, src/, etc.
```

### Step 3: Install Dependencies

#### Option A: Automated (Recommended)
```bash
chmod +x start-project.sh
./start-project.sh
```

#### Option B: Manual
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 4: Configure Environment

The startup script creates `.env` automatically. If you need to customize:

```bash
# Copy example file
cp backend/.env.example backend/.env

# Edit with your values
nano backend/.env  # or use any text editor
```

**Key Configuration Values:**
```env
PORT=3000
JWT_SECRET=your_secret_key_here
BLOCKCHAIN_SALT=your_blockchain_salt
DOCUMENT_ENCRYPTION_KEY=your_encryption_key
```

### Step 5: Start the Application

#### Using Startup Script (Recommended)
```bash
./start-project.sh
```

#### Manual Start
```bash
# Terminal 1: Start backend
cd backend
npm start

# Terminal 2: Start frontend
# (in project root)
npm start
```

### Step 6: Connect Mobile Device

1. **Ensure Same WiFi Network**
   - Computer and phone must be on the same WiFi
   - Corporate/school networks may block connections

2. **Open Expo Go**
   - iOS: Open App Store, download "Expo Go"
   - Android: Open Play Store, download "Expo Go"

3. **Scan QR Code**
   - Look for QR code in terminal
   - Scan with Expo Go app
   - Wait for bundle to download (1-2 minutes first time)

4. **App Loads!**
   - You should see VaidhID welcome screen
   - If errors occur, see troubleshooting below

---

## Testing the Setup

### 1. Backend Health Check

```bash
# In a new terminal
curl http://localhost:3000/health

# Should return: {"status":"ok"}
```

### 2. Frontend Loading

```bash
# You should see in terminal:
# Metro waiting on exp://192.168.x.x:19000
# › Press a │ open Android
# › Press i │ open iOS simulator
# › Press w │ open web
```

### 3. Test Registration

1. Open app on phone
2. Tap "Get Started"
3. Tap "Register"
4. Enter test details:
   - Phone: +919876543210
   - Passcode: 1234
   - Name: Test User
   - Aadhaar: 123456789012
5. Should navigate to Dashboard

### 4. Test Blockchain

```bash
# In project root
cd blockchain
node testBlockchain.js

# Should show:
# ✅ Block mining test passed
# ✅ Chain validation test passed
# ✅ ID rotation test passed
```

---

## Troubleshooting

### Issue 1: "Cannot find module 'expo'"

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue 2: Backend won't start - Port 3000 in use

**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or use different port in backend/.env
PORT=3001
```

### Issue 3: "Unable to resolve module"

**Solution:**
```bash
# Clear Metro bundler cache
expo start -c

# Or manually
rm -rf .expo
npm start
```

### Issue 4: Can't connect from phone

**Solution:**
```bash
# 1. Check WiFi - must be same network
# Computer: ifconfig | grep "inet " (Mac) or ipconfig (Windows)
# Phone: Settings → WiFi → Check network name

# 2. Try tunnel mode (slower but works through firewalls)
expo start --tunnel

# 3. Check firewall settings
# Mac: System Preferences → Security → Firewall → Allow Node
# Windows: Windows Defender → Allow app
```

### Issue 5: QR code not working

**Solution:**
```bash
# 1. Update Expo Go to latest version

# 2. Manually enter URL in Expo Go
# Look for: exp://192.168.x.x:19000
# Enter in Expo Go under "Enter URL manually"

# 3. Try different connection type
expo start --lan  # Local network
expo start --tunnel  # Ngrok tunnel
```

### Issue 6: Build errors in Expo

**Solution:**
```bash
# Clear all caches
expo start -c
watchman watch-del-all  # If you have watchman
rm -rf $TMPDIR/react-*
rm -rf $TMPDIR/metro-*
npm start
```

### Issue 7: Backend API not responding

**Solution:**
```bash
# 1. Check backend is running
curl http://localhost:3000/health

# 2. Check backend logs in terminal
# Should show: "VaidhID Backend running on port 3000"

# 3. Restart backend
cd backend
npm start

# 4. Check CORS settings in backend/server.js
# Should allow: http://localhost:19006, exp://localhost:19000
```

---

## Next Steps

### After Setup is Complete

1. **Explore Test Accounts**
   - See [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md)
   - Try different user roles

2. **Test Authority Scanner**
   - See [AUTHORITY_SCANNER_GUIDE.md](./AUTHORITY_SCANNER_GUIDE.md)
   - Scan QR codes between accounts

3. **Test Blockchain**
   - See [BLOCKCHAIN_TEST_GUIDE.md](./BLOCKCHAIN_TEST_GUIDE.md)
   - Run interactive demos

4. **Read Technical Docs**
   - See [HACKATHON.md](./HACKATHON.md)
   - Understand architecture

5. **Check Network Setup**
   - See [NETWORK_FIX.md](./NETWORK_FIX.md)
   - Configure for your network

### For Developers

```bash
# Install recommended VS Code extensions
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension ms-vscode.vscode-typescript-next

# Setup Git hooks (optional)
npm install husky --save-dev
npx husky install

# Run tests
npm test

# Lint code
npm run lint
```

### For Contributors

See [CONTRIBUTING.md](./CONTRIBUTING.md) for:
- Code standards
- Pull request process
- Development workflow

---

## Video Guides (Coming Soon)

- 📹 Setup walkthrough (5 minutes)
- 📹 Authority scanner demo (3 minutes)
- 📹 Blockchain verification (4 minutes)
- 📹 Troubleshooting common issues (6 minutes)

---

## Getting Help

### Quick Help
1. Check this guide first
2. See [NETWORK_FIX.md](./NETWORK_FIX.md) for network issues
3. Search [GitHub Issues](https://github.com/YOUR_USERNAME/VaidhID/issues)

### Report Issues
1. Go to [GitHub Issues](https://github.com/YOUR_USERNAME/VaidhID/issues)
2. Click "New Issue"
3. Use the issue template
4. Provide:
   - Your OS and versions
   - Error messages
   - Steps to reproduce
   - Screenshots (if applicable)

### Community Support
- 💬 GitHub Discussions
- 📧 Email: [your-email@example.com]
- 📱 Discord: [Coming Soon]

---

## Summary Checklist

Before you start developing, ensure:

- [ ] Node.js 16+ installed
- [ ] npm 8+ installed
- [ ] Expo Go app on phone
- [ ] Git installed
- [ ] Same WiFi for phone and computer
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] .env file created
- [ ] Backend running on port 3000
- [ ] Frontend running on port 19000
- [ ] QR code visible in terminal
- [ ] App loads on phone
- [ ] Test registration works
- [ ] Test login works

---

**Need help?** Don't hesitate to open an issue or reach out!

**Happy coding! 🚀**
