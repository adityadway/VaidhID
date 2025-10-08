# 📱 VaidhID - Phone Testing Guide

## ✅ Backend is Running!

The backend server is now live at: **http://localhost:3000**

---

## 🚀 Quick Start Instructions

### **Option 1: Automatic Start (Recommended)**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
./start-project.sh
```

### **Option 2: Manual Start (Two Terminals)**

**Terminal 1 - Backend (Already Running! ✅):**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype/backend
npm start
```

**Terminal 2 - Frontend (Run this now):**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
npm start
```

---

## 📱 Using VaidhID on Your Phone

### **Prerequisites:**
1. ✅ Install **Expo Go** app from App Store/Play Store
2. ✅ Connect phone to **same WiFi** as your computer
3. ✅ Backend server running (DONE! ✅)
4. ⏳ Start frontend (run command above)

### **Steps:**

#### 1️⃣ **Start the Frontend**
In a new terminal, run:
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
npm start
```

You'll see:
- A QR code in the terminal
- Metro bundler information
- Server running on `exp://192.168.x.x:19000`

#### 2️⃣ **Open Expo Go on Your Phone**
- **iOS**: Open Camera app → Point at QR code → Tap notification
- **Android**: Open Expo Go app → Scan QR code

#### 3️⃣ **Wait for App to Load**
- First load takes 1-2 minutes
- You'll see "Building JavaScript bundle"
- Then VaidhID Welcome screen appears!

---

## 🎯 Testing Flow on Your Phone

### **Step 1: Register**
1. Tap **"Get Started"**
2. Enter phone: `9876543210`
3. Tap **"Send OTP"**
4. Enter OTP: `123456`
5. Fill registration:
   - Name: `Your Name`
   - DOB: `15/08/1995`
   - State: `Karnataka`
   - City: `Bangalore`
6. Set passcode: `111111`
7. Tap **"Register"**

### **Step 2: Upload Documents**
1. Go to **"Documents"** tab
2. Tap **"+ Add Document"**
3. Choose **"Aadhaar Card"**
4. Fill details:
   - Number: `1234-5678-9012`
   - Name: `Your Name`
   - DOB: `15/08/1995`
   - Address: `Bangalore, Karnataka`
5. Tap **"Upload to Blockchain"**
6. Repeat for PAN and Driving License

### **Step 3: View Dashboard**
1. Go to **"Dashboard"** tab
2. See your blockchain ID
3. View uploaded documents
4. Check blockchain statistics

### **Step 4: Generate QR Code**
1. Go to **"QR Code"** tab
2. Your unique QR code displays
3. Authorities can scan this for verification

### **Step 5: Authority Scanner** (Optional)
1. Go to **"Authority"** tab
2. Scan citizen QR codes
3. Verify documents instantly

---

## 🧪 API Testing (While App Runs)

Test backend APIs using curl or Postman:

### Health Check:
```bash
curl http://localhost:3000/health
```

### Request OTP:
```bash
curl -X POST http://localhost:3000/api/auth/request-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "9876543210"}'
```

### Register User:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "9876543210",
    "otp": "123456",
    "fullName": "Aditya Dwivedi",
    "dateOfBirth": "1995-08-15",
    "state": "Karnataka",
    "city": "Bangalore",
    "passcode": "111111"
  }'
```

### Create Blockchain Identity:
```bash
curl -X POST http://localhost:3000/api/blockchain/create-identity \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "9876543210",
    "userData": {
      "fullName": "Aditya Dwivedi",
      "dateOfBirth": "1995-08-15",
      "state": "Karnataka"
    }
  }'
```

---

## 🔍 Troubleshooting

### Frontend won't start:
```bash
# Clear cache and restart
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
expo start --clear
```

### Can't scan QR code:
```bash
# Use tunnel mode
expo start --tunnel
```

### Phone can't connect:
1. Check WiFi: Phone and computer on same network
2. Check firewall: Allow port 19000 and 19001
3. Try tunnel mode: `expo start --tunnel`
4. Manual entry: Type the URL shown in Expo Go app

### Backend errors:
```bash
# Restart backend
cd backend
npm start
```

### App crashes on phone:
1. Shake phone → Reload
2. Check backend is running
3. Check terminal for errors

---

## 📊 What You'll See

### **Welcome Screen:**
- VaidhID logo
- "Secure Digital Identity for India"
- Get Started button

### **Registration Screen:**
- Phone number input
- OTP verification
- Personal details form
- Passcode creation

### **Dashboard:**
- Blockchain ID display
- Document count
- Verification status
- Quick actions

### **Documents Screen:**
- List of uploaded documents
- Add document button
- Document status indicators

### **QR Code Screen:**
- Your unique QR code
- Share with authorities
- Verification information

### **Authority Scanner:**
- Camera view
- Scan citizen QR codes
- Instant verification results

---

## 🎬 Demo Scenario

Try this complete flow:

1. **Register** as Aditya Dwivedi (9876543210)
2. **Upload** Aadhaar, PAN, Driving License
3. **Generate** your QR code
4. **View** blockchain statistics
5. **Switch** to Authority mode
6. **Scan** your own QR code
7. **Verify** document validity

---

## 🌟 Success Indicators

### Backend Running:
```
🚀 VaidhID Backend running on port 3000 ✅
```

### Frontend Running:
```
› Metro waiting on exp://[IP]:19000 ✅
› Scan the QR code above ✅
```

### Phone Connected:
- App loads without errors ✅
- Can navigate between screens ✅
- Can interact with all features ✅

---

## 📞 Next Command to Run

**Open a NEW terminal and run:**
```bash
cd /Users/adityadway/project/VaidhID/VaidhID-Prototype
npm start
```

Then scan the QR code with Expo Go on your phone!

---

## 🎉 You're All Set!

**Backend**: ✅ Running on port 3000
**Frontend**: ⏳ Waiting for you to start
**Phone**: 📱 Ready to test

Run the npm start command above and start testing VaidhID on your phone! 🚀
