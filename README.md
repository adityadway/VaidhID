# VaidhID - Blockchain Digital Identity Prototype

<div align="center">

![VaidhID Logo](https://img.shields.io/badge/VaidhID-Blockchain%20Identity-blue?style=for-the-badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)

**🔐 Secure Digital Identity Solution for India**

A blockchain-based digital identity platform addressing data leak vulnerabilities in government apps like DigiLocker, CoWIN, and mParivahan.

[Features](#-key-features) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [Documentation](#-documentation)

</div>

---

## 🎯 Problem Statement

Current government apps face critical security issues:
- 🚨 **36%** of Google Play apps have security flaws
- 🔓 **Aadhaar/PAN** data leaks and privacy breaches
- 🦠 **Malware injection** via third-party SDKs
- ⚠️ **Permission misuse** and functional vulnerabilities

## 💡 Our Solution

**VaidhID** - A next-generation blockchain-based identity platform with:

| Feature | Description |
|---------|-------------|
| 🔄 **Dynamic ID Rotation** | IP-style blockchain ID security that changes periodically |
| 🔐 **Triple-layer Encryption** | Passcode + Biometric + System-level security |
| 📱 **Multi-factor Authentication** | Mobile + OTP + Biometric + Passcode verification |
| 📄 **Template-based Documents** | No PDFs stored - generated on-demand from encrypted data |
| 🏛️ **Authority-specific Access** | Police, Income Tax, Healthcare departments get only what they need |
| 📱 **Offline Verification** | Works without internet using local encrypted storage |

## 🚀 Quick Start

Get VaidhID running in 3 simple steps:

### Prerequisites
- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** or **yarn**
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- Same **WiFi network** for computer and phone

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID/VaidhID-Prototype

# Make startup script executable
chmod +x start-project.sh

# Run the startup script (installs everything and starts both servers)
./start-project.sh
```

The script will:
- ✅ Check prerequisites (Node.js, npm, Expo CLI)
- ✅ Install all dependencies (backend and frontend)
- ✅ Create `.env` configuration file
- ✅ Display your network IP address
- ✅ Start backend server (Port 3000)
- ✅ Start Expo frontend (Port 19000)
- ✅ Show QR code for mobile testing

**On your phone:**
1. Open **Expo Go** app
2. Scan the **QR code** shown in terminal
3. Wait for the app to load (1-2 minutes first time)
4. Start testing VaidhID! 🎉

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install
cd backend && npm install && cd ..

# 2. Setup environment variables
cp backend/.env.example backend/.env

# 3. Start backend (Terminal 1)
cd backend
npm start

# 4. Start frontend (Terminal 2)
npm start
```

### Stopping the Project

```bash
# Option 1: Using the stop script
./stop-project.sh

# Option 2: Manual
# Press Ctrl+C in each terminal window
```

## 🏗️ Architecture

### Frontend (React Native + Expo)
- Cross-platform mobile app
- QR code generation/scanning
- Biometric authentication
- Local encrypted storage

### Backend (Node.js + Express)
- REST APIs for authentication
- Authority management
- Document template service
- OTP service integration

### Blockchain Layer (Simulated Hyperledger)
- Dynamic ID rotation
- Encrypted data storage
- Immutable audit trails
- Smart contracts for verification

### Authority Dashboard (Web)
- Department-specific scanners
- Real-time verification
- Audit logging

## 🚀 Free Hosting Stack

- **Frontend**: Expo Go (development) + Netlify (web)
- **Backend**: Vercel (API hosting)
- **Database**: MongoDB Atlas (free tier)
- **Authentication**: Firebase Auth (free tier)
- **Storage**: Local device + Firebase Storage
- **Blockchain**: Local simulation (development)

## 📱 Key Features

### For Citizens:
- Secure document storage without PDFs
- One-time setup with government verification
- Offline access when internet is down
- Privacy-first design with minimal data exposure

### For Authorities:
- Department-specific data access
- Real-time verification without data exposure
- Audit trails for all access
- Works offline with cached verification

## 🛠️ Tech Stack

<div align="center">

### Frontend
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)](https://expo.dev/)
[![Redux](https://img.shields.io/badge/Redux-593D88?style=flat&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)

### Backend
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)

</div>

### 📱 Mobile App (React Native + Expo SDK 54)
- **React Native 0.81.4** - Cross-platform mobile framework
- **Expo 54** - Development platform and tooling
- **Redux Toolkit** - State management with Redux Persist
- **React Navigation** - Screen routing (Stack + Bottom Tabs)
- **Expo Camera** - QR code scanning
- **Expo SecureStore** - Encrypted local storage
- **Expo LocalAuthentication** - Biometric authentication
- **Axios** - HTTP client for API calls
- **Crypto-js** - Client-side encryption

### 🖥️ Backend Services (Node.js + Express)
- **Express 4.18** - Web application framework
- **JWT** - Stateless authentication tokens
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - API rate limiting
- **Crypto-js** - Server-side encryption
- **UUID** - Unique identifier generation

### ⛓️ Blockchain Layer (Simulated Hyperledger)
- **Custom Blockchain Implementation** - Hyperledger Fabric simulation
- **Block Mining** - Proof of Work (PoW) algorithm
- **Smart Contracts** - Document verification logic
- **Dynamic ID Rotation** - Time-based ID regeneration
- **Merkle Trees** - Transaction verification
- **Digital Signatures** - Data integrity

### 🗄️ Data & Storage
- **AsyncStorage** - Local key-value storage
- **SecureStore** - Encrypted credentials storage
- **In-memory storage** - Blockchain state (prototype)
- **Future:** MongoDB Atlas, Firebase, PostgreSQL

## 📱 Key Features

### For Citizens:
✅ **Secure Registration** - One-time setup with Aadhaar verification  
✅ **Document Storage** - Template-based, no PDFs stored  
✅ **QR Code Generation** - Dynamic blockchain ID in QR format  
✅ **Offline Access** - View documents without internet  
✅ **Privacy Control** - Choose what data to share  
✅ **Biometric Lock** - Fingerprint/Face ID protection  

### For Authorities:
✅ **Department Scanner** - Police, Income Tax, Healthcare scanners  
✅ **Filtered Data Access** - Get only relevant information  
✅ **Real-time Verification** - Instant blockchain validation  
✅ **Audit Trails** - All scans are logged immutably  
✅ **Offline Capability** - Cached verification when offline  
✅ **Jurisdiction Filtering** - State/district-level access control  

## 📊 Detailed Project Structure

```
VaidhID-Prototype/
├── 📱 Mobile App (React Native + Expo)
│   ├── App.js                          # Root component with navigation
│   ├── app.json                        # Expo configuration
│   ├── babel.config.js                 # Babel configuration
│   ├── package.json                    # Frontend dependencies
│   │
│   └── src/
│       ├── components/                 # Reusable UI components
│       ├── screens/                    # App screens
│       │   ├── WelcomeScreen.js       # Landing page
│       │   ├── LoginScreen.js         # User authentication
│       │   ├── RegisterScreen.js      # New user registration
│       │   ├── DashboardScreen.js     # User dashboard
│       │   ├── DocumentsScreen.js     # Document management
│       │   ├── QRScannerScreen.js     # Authority QR scanner
│       │   └── AuthorityDashboard.js  # Authority dashboard
│       │
│       ├── services/                   # Business logic
│       │   ├── api.js                 # API client
│       │   ├── blockchain.js          # Blockchain interactions
│       │   └── encryption.js          # Encryption utilities
│       │
│       └── store/                      # Redux state management
│           ├── store.js               # Redux store configuration
│           └── authSlice.js           # Authentication state
│
├── 🖥️ Backend (Node.js + Express)
│   └── backend/
│       ├── server.js                  # Express server entry point
│       ├── package.json               # Backend dependencies
│       ├── .env.example               # Environment variables template
│       │
│       └── routes/
│           ├── auth.js                # Authentication endpoints
│           └── blockchain.js          # Blockchain endpoints
│
├── ⛓️ Blockchain (Hyperledger Simulation)
│   └── blockchain/
│       ├── VaidhIDBlockchain.js       # Main blockchain class
│       ├── BlockchainService.js       # Service layer
│       ├── testBlockchain.js          # Blockchain tests
│       └── interactiveDemo.js         # Interactive demo script
│
├── 📚 Documentation
│   ├── README.md                      # This file
│   ├── CONTRIBUTING.md                # Contribution guidelines
│   ├── LICENSE                        # MIT License
│   ├── HACKATHON.md                   # Technical deep-dive
│   ├── TEST_CREDENTIALS.md            # Test user accounts
│   ├── AUTHORITY_SCANNER_GUIDE.md     # Authority scanner tutorial
│   ├── NETWORK_FIX.md                 # Network troubleshooting
│   ├── BLOCKCHAIN_TEST_GUIDE.md       # Blockchain testing guide
│   └── PROJECT_STATUS.md              # Development status
│
└── 🚀 Scripts
    ├── start-project.sh               # Automated startup script
    ├── stop-project.sh                # Stop all services
    └── setup.sh                       # Initial setup script
```

## 📋 API Documentation

### Authentication Endpoints

#### `POST /api/auth/register`
Register a new user with Aadhaar details.

```json
{
  "phoneNumber": "+919876543210",
  "passcode": "1234",
  "aadhaarNumber": "123456789012",
  "name": "John Doe",
  "dateOfBirth": "1990-01-01",
  "address": "123 Main St, Mumbai",
  "biometricEnabled": true
}
```

#### `POST /api/auth/login`
Authenticate user and receive JWT token.

```json
{
  "phoneNumber": "+919876543210",
  "passcode": "1234"
}
```

#### `POST /api/auth/verify-otp`
Verify OTP for registration (simulated in prototype).

```json
{
  "phoneNumber": "+919876543210",
  "otp": "123456"
}
```

### Blockchain Endpoints

#### `GET /api/blockchain/verify/:blockchainId`
Verify a blockchain ID and retrieve encrypted document data.

#### `POST /api/blockchain/rotate/:userId`
Rotate blockchain ID for a user (admin only).

#### `GET /api/blockchain/history/:userId`
Get blockchain transaction history for a user.

For complete API documentation, see [HACKATHON.md](./HACKATHON.md).

## 🧪 Testing

### Quick Test Credentials

Use these test accounts (created automatically):

| Role | Phone | Passcode | Department |
|------|-------|----------|------------|
| Citizen | +919876543210 | 1234 | - |
| Police | +919876543211 | 5678 | Police |
| Income Tax | +919876543212 | 5678 | Income Tax |

See [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md) for more test accounts and scenarios.

### Testing Workflows

1. **Registration Flow**
   ```bash
   # Start the app
   ./start-project.sh
   
   # In app: Welcome → Register → Enter details → Dashboard
   ```

2. **Authority Scanner**
   ```bash
   # In app: Login as citizen → Generate QR
   # Login as authority → Scan QR → View filtered data
   ```

3. **Blockchain Verification**
   ```bash
   # Test blockchain
   cd blockchain
   node testBlockchain.js
   node interactiveDemo.js
   ```

For detailed testing guides:
- [AUTHORITY_SCANNER_GUIDE.md](./AUTHORITY_SCANNER_GUIDE.md) - Authority scanner tutorial
- [BLOCKCHAIN_TEST_GUIDE.md](./BLOCKCHAIN_TEST_GUIDE.md) - Blockchain testing
- [NETWORK_FIX.md](./NETWORK_FIX.md) - Network troubleshooting

## 🎯 Prototype Scope

### ✅ Implemented Features
- ✅ User registration with phone + passcode
- ✅ JWT-based authentication
- ✅ Document data storage (Aadhaar format)
- ✅ QR code generation with encrypted blockchain ID
- ✅ Authority scanner with department-specific filtering
- ✅ Blockchain ID rotation algorithm
- ✅ Offline document access with SecureStore
- ✅ Template-based document display
- ✅ Redux state management with persistence
- ✅ CORS and network configuration for mobile
- ✅ Rate limiting and security headers

### 🔄 In Development
- 🔄 Real government API integration (UIDAI, DigiLocker)
- 🔄 Full Hyperledger Fabric network deployment
- 🔄 Production database (MongoDB Atlas)
- 🔄 OTP service (Twilio integration)
- 🔄 Multi-state document formats
- 🔄 Advanced biometric authentication

### 🎯 Planned Features
- 🎯 Cross-state verification network
- 🎯 Emergency access protocols
- 🎯 ML-based fraud detection
- 🎯 Government dashboard web app
- 🎯 International standards compliance (W3C DID)
- 🎯 Zero-knowledge proof verification
- 🎯 Multi-language support

## 🔒 Security Features

### Data Protection
- **AES-256 encryption** for local storage
- **RSA encryption** for blockchain data
- **Zero-knowledge proofs** for verification
- **Dynamic salt generation** for passwords

### Access Control
- **Role-based access** for authorities
- **Jurisdiction-based filtering** (state/district)
- **Time-limited verification tokens**
- **Audit trails** for all data access

### Privacy Protection
- **Minimal data exposure** to authorities
- **Selective disclosure** based on need
- **Anonymous verification** where possible
- **User consent** for all data sharing

## 📊 Project Structure

```
VaidhID-Prototype/
├── src/                    # React Native app source
│   ├── components/         # Reusable UI components
│   ├── screens/           # App screens
│   ├── services/          # API and blockchain services
│   ├── utils/             # Encryption and utilities
│   └── store/             # Redux store
├── backend/               # Node.js backend
│   ├── routes/            # API routes
│   ├── models/            # Database models
│   ├── middleware/        # Authentication middleware
│   └── services/          # Business logic
├── blockchain/            # Blockchain simulation
│   ├── contracts/         # Smart contracts
│   ├── network/           # Network configuration
│   └── utils/             # Blockchain utilities
├── authority-dashboard/   # Web dashboard for authorities
└── docs/                  # Documentation
```

## 🔧 Troubleshooting

### Common Issues

#### Backend Won't Start
```bash
# Check if port 3000 is already in use
lsof -i :3000
# Kill the process if needed
kill -9 <PID>
```

#### Expo Won't Start
```bash
# Clear Expo cache
expo start -c
# Or
rm -rf .expo node_modules package-lock.json
npm install
```

#### Can't Connect from Phone
1. Ensure phone and computer are on **same WiFi**
2. Check firewall settings
3. Try using tunnel: `expo start --tunnel`
4. See [NETWORK_FIX.md](./NETWORK_FIX.md) for detailed solutions

#### QR Code Not Scanning
1. Update Expo Go app to latest version
2. Use **LAN** connection instead of tunnel
3. Manually enter the connection URL in Expo Go

For more troubleshooting, see [NETWORK_FIX.md](./NETWORK_FIX.md).

## 🌐 Deployment (Future)

### Free Hosting Options

| Service | Component | Free Tier |
|---------|-----------|-----------|
| **Vercel** | Backend API | Unlimited |
| **Netlify** | Web Dashboard | 100GB bandwidth |
| **MongoDB Atlas** | Database | 512MB storage |
| **Firebase** | Auth + Storage | 1GB storage |
| **Expo** | Mobile App | Unlimited |

See [HACKATHON.md](./HACKATHON.md) for deployment guides.

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for:
- Code of Conduct
- Development setup
- Coding standards
- Pull request process
- Testing guidelines

Quick start for contributors:
```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID-Prototype

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and commit
git commit -m "Add amazing feature"

# Push and create PR
git push origin feature/amazing-feature
```

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### Third-Party Licenses
- React Native - MIT License
- Expo - MIT License
- Node.js - MIT License
- Express - MIT License

## 📞 Contact & Support

### Get Help
- 📧 **Email**: [your-email@example.com]
- 💬 **GitHub Issues**: For bug reports and feature requests
- 📖 **Documentation**: Check the `/docs` folder
- 💡 **Discussions**: Use GitHub Discussions for questions

### Social & Links
- 🌐 **Website**: [Coming Soon]
- 📺 **Demo Video**: [Coming Soon]
- 📑 **Presentation**: [Coming Soon]
- 👥 **LinkedIn**: [Your LinkedIn Profile]
- 🐙 **GitHub**: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

Special thanks to:
- **Hyperledger Foundation** - For blockchain framework and documentation
- **Government of India** - For digital identity initiatives and inspiration
- **React Native Community** - For amazing mobile development tools
- **Expo Team** - For simplifying React Native development
- **Open Source Contributors** - For security libraries and best practices
- **Hackathon Organizers** - For the opportunity to build this solution

## 🏆 Awards & Recognition

- 🥇 **[Hackathon Name]** - [Award/Recognition]
- ⭐ **Featured Project** - [Platform/Event]

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [HACKATHON.md](./HACKATHON.md) | Technical deep-dive and architecture |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute |
| [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md) | Test accounts and scenarios |
| [AUTHORITY_SCANNER_GUIDE.md](./AUTHORITY_SCANNER_GUIDE.md) | Authority scanner tutorial |
| [BLOCKCHAIN_TEST_GUIDE.md](./BLOCKCHAIN_TEST_GUIDE.md) | Blockchain testing guide |
| [NETWORK_FIX.md](./NETWORK_FIX.md) | Network troubleshooting |
| [PROJECT_STATUS.md](./PROJECT_STATUS.md) | Current development status |

## 🚀 Roadmap

### Phase 1 - Prototype (Current)
- [x] Basic blockchain implementation
- [x] Mobile app with Expo
- [x] Backend API
- [x] Authority scanner
- [x] Documentation

### Phase 2 - MVP (Q2 2024)
- [ ] Real Hyperledger Fabric network
- [ ] Government API integration
- [ ] Production database
- [ ] Web dashboard
- [ ] Security audit

### Phase 3 - Production (Q3 2024)
- [ ] Multi-state deployment
- [ ] ML fraud detection
- [ ] International compliance
- [ ] Government pilot program

### Phase 4 - Scale (Q4 2024)
- [ ] Nationwide rollout
- [ ] Cross-border verification
- [ ] AI-powered features
- [ ] Open platform for third-party services

## 📈 Project Stats

![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/VaidhID?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/VaidhID?style=social)
![GitHub issues](https://img.shields.io/github/issues/YOUR_USERNAME/VaidhID)
![GitHub pull requests](https://img.shields.io/github/issues-pr/YOUR_USERNAME/VaidhID)

---

<div align="center">

**⚠️ Important Disclaimer**

This is a **prototype for educational and demonstration purposes only**.

Not intended for production use without:
- Comprehensive security audits
- Government approvals and compliance
- Data protection certifications
- Legal framework integration
- Professional security review

**Built with ❤️ for a secure digital India**

[⭐ Star this repo](https://github.com/YOUR_USERNAME/VaidhID) • [🍴 Fork it](https://github.com/YOUR_USERNAME/VaidhID/fork) • [🐛 Report Bug](https://github.com/YOUR_USERNAME/VaidhID/issues) • [✨ Request Feature](https://github.com/YOUR_USERNAME/VaidhID/issues)

</div>
