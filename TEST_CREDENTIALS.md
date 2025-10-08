# 🔐 VaidhID Test Credentials Guide

## ✅ **CORRECT CREDENTIALS FOR TESTING**

### 📱 **For New User Registration:**

```
Step 1: Phone Number
└─ Enter: 9876543210

Step 2: OTP Verification  
└─ Enter: 123456
   (This is a test OTP that always works)

Step 3: Personal Details
├─ Full Name: Your Name (any name)
├─ Date of Birth: 15/08/1995 (or any date)
├─ State: Karnataka (or any state)
└─ City: Bangalore (or any city)

Step 4: Create Passcode
└─ Enter: 111111
   (6-digit numeric passcode)

Step 5: Confirm Passcode
└─ Re-enter: 111111
```

---

### 🔑 **For Existing User Login:**

```
Phone Number: 9876543210
Passcode: 111111
```

---

## 📄 **Sample Document Data for Upload:**

### **Aadhaar Card:**
```
Number: 1234-5678-9012
Name: Aditya Dwivedi (or your name)
Date of Birth: 15/08/1995
Gender: Male
Address: Bangalore, Karnataka
```

### **PAN Card:**
```
Number: ABCDE1234F
Name: Aditya Dwivedi (or your name)
Father's Name: Father Name
Date of Birth: 15/08/1995
```

### **Driving License:**
```
Number: KA1420110012345
Name: Aditya Dwivedi (or your name)
Date of Birth: 15/08/1995
Address: Bangalore, Karnataka
Vehicle Class: LMV
Issue Date: 20/06/2022
Expiry Date: 19/06/2042
```

---

## 🎯 **Complete Testing Flow:**

### **First Time User (Registration):**

1. Open VaidhID app
2. Tap **"Get Started"**
3. Enter phone: **9876543210**
4. Tap **"Send OTP"**
5. Enter OTP: **123456**
6. Tap **"Verify"**
7. Fill personal details
8. Create passcode: **111111**
9. Confirm passcode: **111111**
10. Tap **"Register"**

### **Returning User (Login):**

1. Open VaidhID app
2. Enter phone: **9876543210**
3. Enter passcode: **111111**
4. Tap **"Login"**

---

## 🔍 **Important Notes:**

### ✅ **What Works:**
- Phone: `9876543210` with OTP: `123456`
- Any valid 10-digit phone number starting with 6-9
- Test OTP `123456` works for ALL phone numbers in development

### ❌ **Common Mistakes:**
- Wrong OTP (use `123456` only)
- Passcode not 6 digits
- Phone number not starting with 6-9
- Phone number not exactly 10 digits

---

## 🐛 **If You Get "Invalid Credentials" Error:**

### **During Registration:**
- Make sure OTP is **123456**
- Passcode must be exactly **6 digits**
- Phone must be **10 digits** starting with **6-9**

### **During Login:**
- Make sure you completed registration first
- Use the SAME phone number: **9876543210**
- Use the SAME passcode: **111111**

---

## 🔄 **Backend API Endpoints:**

If testing with API directly:

### Request OTP:
```bash
POST http://localhost:3000/api/auth/request-otp
Body: {
  "phoneNumber": "9876543210"
}
```

### Verify OTP:
```bash
POST http://localhost:3000/api/auth/verify-otp
Body: {
  "phoneNumber": "9876543210",
  "otp": "123456"
}
```

### Login:
```bash
POST http://localhost:3000/api/auth/login
Body: {
  "phoneNumber": "9876543210",
  "passcode": "111111"
}
```

---

## 📊 **Quick Reference Card:**

```
╔══════════════════════════════════════╗
║   VAIDHID TEST CREDENTIALS          ║
╠══════════════════════════════════════╣
║ Phone:    9876543210                ║
║ OTP:      123456                    ║
║ Passcode: 111111                    ║
╠══════════════════════════════════════╣
║ Aadhaar:  1234-5678-9012            ║
║ PAN:      ABCDE1234F                ║
║ DL:       KA1420110012345           ║
╚══════════════════════════════════════╝
```

---

## ✅ **Success Indicators:**

After successful registration/login, you should see:
- ✅ Dashboard with your Blockchain ID
- ✅ Welcome message with your name
- ✅ Navigation tabs at bottom
- ✅ Documents section
- ✅ QR code option

---

## 🆘 **Still Having Issues?**

1. **Check Backend:** Make sure backend is running on port 3000
2. **Check Network:** Phone and computer on same WiFi
3. **Check Logs:** Look at terminal for error messages
4. **Restart App:** Shake phone → Reload
5. **Clear Cache:** Stop Expo → `npm start -- --clear`

---

**📱 Use these exact credentials and the app should work perfectly!**
