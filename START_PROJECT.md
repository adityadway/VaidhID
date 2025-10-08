# 🚀 VaidhID - Complete Startup Guide

## Prerequisites Checklist
- ✅ Node.js installed (v14 or higher)
- ✅ npm installed
- ✅ Expo CLI installed globally (`npm install -g expo-cli`)
- ✅ Expo Go app installed on your phone
- ✅ Backend dependencies installed (`cd backend && npm install`)
- ✅ Frontend dependencies installed (`npm install`)

---

## 🎯 Quick Start (3 Steps)

### **Step 1: Start Backend Server** (Terminal 1)
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype/backend
npm start
```
✅ Backend will run on: **http://localhost:3000**

### **Step 2: Start Frontend (Expo)** (Terminal 2)
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
npm start
```
✅ Expo will show a QR code in the terminal

### **Step 3: Open on Your Phone**
1. Open **Expo Go** app on your phone
2. Scan the QR code from Terminal 2
3. The VaidhID app will load on your phone!

---

## 📱 Using VaidhID on Your Phone

### **Registration Flow:**
1. Open app → Click **"Get Started"**
2. Enter phone number: `9876543210`
3. Enter OTP: `123456` (mock OTP for testing)
4. Fill registration form:
   - Full Name: Your name
   - Date of Birth: DD/MM/YYYY
   - State: Your state
   - City: Your city
5. Set 6-digit passcode
6. Click **"Register"**

### **Upload Documents:**
1. Go to **"Documents"** tab
2. Click **"Add Document"**
3. Select document type (Aadhaar/PAN/DL)
4. Fill document details
5. Click **"Upload to Blockchain"**

### **Authority Verification:**
1. Go to **"QR Scanner"** tab
2. Show your QR code to authorities
3. Or scan authority's QR for verification

---

## 🔧 Backend API Endpoints

Base URL: `http://localhost:3000`

### Authentication
- `POST /api/auth/request-otp` - Request OTP
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Blockchain
- `POST /api/blockchain/create-identity` - Create blockchain ID
- `POST /api/blockchain/store-document` - Store document
- `POST /api/blockchain/verify-document` - Verify document
- `GET /api/blockchain/stats` - Get blockchain statistics

---

## 🧪 Testing the Project

### Test Backend API:
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype/backend
npm test
```

### Test Blockchain:
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
node blockchain/testBlockchain.js
```

### Run Complete Demo:
```bash
node completeDemo.js
```

---

## 📱 Connecting Phone to Backend

### Option 1: Same WiFi Network (Recommended)
1. Ensure phone and laptop are on same WiFi
2. Find your computer's IP address:
   - Mac: System Preferences → Network
   - Or run: `ifconfig | grep "inet " | grep -v 127.0.0.1`
3. Update backend URL in app (if needed)

### Option 2: ngrok (Remote Access)
```bash
# Install ngrok
brew install ngrok

# Run ngrok
ngrok http 3000

# Use the https URL provided in your app
```

---

## 🎬 Demo Credentials

### Test User:
- Phone: `9876543210`
- OTP: `123456`
- Passcode: `111111`

### Test Documents:
- **Aadhaar**: `1234-5678-9012`
- **PAN**: `ABCDE1234F`
- **DL**: `KA1420110012345`

---

## 🛠️ Troubleshooting

### Backend won't start:
```bash
cd backend
rm -rf node_modules
npm install
npm start
```

### Frontend won't start:
```bash
rm -rf node_modules
npm install
expo start --clear
```

### Can't connect to backend from phone:
1. Check if backend is running: `curl http://localhost:3000/health`
2. Update API URL in frontend to your computer's IP
3. Make sure firewall allows connections

### Expo QR code not working:
- Try `expo start --tunnel`
- Or manually type the URL in Expo Go app

---

## 📊 Project Structure

```
VaidhID-Prototype/
├── backend/              # Node.js backend server
│   ├── server.js        # Main server file
│   ├── routes/          # API routes
│   └── package.json     # Backend dependencies
├── blockchain/          # Blockchain implementation
│   ├── VaidhIDBlockchain.js
│   └── BlockchainService.js
├── src/                 # React Native frontend
│   ├── screens/        # App screens
│   ├── components/     # Reusable components
│   └── store/          # Redux store
├── App.js              # Main app entry
└── package.json        # Frontend dependencies
```

---

## ✅ Success Indicators

### Backend Running:
```
🚀 VaidhID Backend running on port 3000
📅 Started at: [timestamp]
🌍 Environment: development
🔗 Health Check: http://localhost:3000/health
```

### Frontend Running:
```
› Metro waiting on exp://[your-ip]:19000
› Scan the QR code above with Expo Go (Android) or Camera (iOS)
```

### Phone Connected:
- App loads on phone
- Welcome screen appears
- Can navigate through screens

---

## 🎯 What to Test on Your Phone

1. **Registration Flow**: Complete user registration
2. **Document Upload**: Upload Aadhaar, PAN, DL
3. **QR Code**: Generate and display QR code
4. **Dashboard**: View blockchain statistics
5. **Authority View**: Test authority scanner
6. **Navigation**: Test all tabs and screens

---

## 🚀 Ready to Launch!

Run these commands in separate terminals:

**Terminal 1 (Backend):**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype/backend && npm start
```

**Terminal 2 (Frontend):**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype && npm start
```

**Your Phone:**
- Open Expo Go app
- Scan QR code
- Start using VaidhID!

---

## 📞 Support

If you encounter any issues:
1. Check terminal logs for errors
2. Verify all dependencies are installed
3. Ensure backend is running before starting frontend
4. Make sure phone and computer are on same network

**Happy Testing! 🎉**
