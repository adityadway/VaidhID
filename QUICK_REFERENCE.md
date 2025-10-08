# 🚀 VaidhID Quick Reference

Quick commands and reference for developers working with VaidhID.

## 📦 Installation & Setup

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID/VaidhID-Prototype

# Quick start (automated)
chmod +x start-project.sh
./start-project.sh

# Manual setup
npm install
cd backend && npm install && cd ..
```

## 🎮 Running the Project

```bash
# Start everything (recommended)
./start-project.sh

# Start backend only
cd backend && npm start

# Start frontend only
npm start

# Start with cache clear
expo start -c

# Start with tunnel (for firewall issues)
expo start --tunnel

# Stop everything
./stop-project.sh
```

## 🛠️ Development Commands

```bash
# Install dependencies
npm install                    # Frontend
cd backend && npm install      # Backend

# Run tests
npm test                       # All tests
npm test -- --watch            # Watch mode

# Linting
npm run lint                   # Check for issues
npm run lint -- --fix          # Auto-fix issues

# Code formatting
npm run format                 # Format all files

# Type checking (if using TypeScript)
npm run type-check
```

## 📱 Mobile Development

```bash
# Start Expo
npm start                      # Open menu
npm run android                # Open on Android
npm run ios                    # Open on iOS
npm run web                    # Open in browser

# Clear cache
expo start -c                  # Clear Expo cache
watchman watch-del-all         # Clear watchman (Mac)

# Build for production (future)
expo build:android
expo build:ios
```

## 🔧 Backend Commands

```bash
# Start backend
cd backend
npm start                      # Production mode
npm run dev                    # Development with nodemon

# Test backend API
curl http://localhost:3000/health
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber":"+919876543210","passcode":"1234"}'

# Check backend logs
tail -f backend/logs/app.log   # If logging is enabled
```

## ⛓️ Blockchain Commands

```bash
# Test blockchain
cd blockchain
node testBlockchain.js         # Run blockchain tests
node interactiveDemo.js        # Interactive demo

# Test specific features
node -e "const BC = require('./VaidhIDBlockchain'); const bc = new BC(); console.log(bc.getChain());"
```

## 🐛 Debugging

```bash
# Clear all caches
rm -rf node_modules backend/node_modules
rm -rf .expo .expo-shared
rm package-lock.json backend/package-lock.json
npm install
cd backend && npm install && cd ..

# Kill processes on ports
lsof -ti:3000 | xargs kill -9   # Backend
lsof -ti:19000 | xargs kill -9  # Expo Metro
lsof -ti:8081 | xargs kill -9   # React Native

# Check what's using a port
lsof -i :3000
lsof -i :19000

# View logs
expo start --dev-client         # Detailed logs
```

## 📊 Git Commands

```bash
# Initial commit
git init
git add .
git commit -m "Initial commit: VaidhID prototype"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/VaidhID.git
git branch -M main
git push -u origin main

# Create feature branch
git checkout -b feature/my-feature
git add .
git commit -m "Add my feature"
git push origin feature/my-feature

# Update from main
git checkout main
git pull origin main
git checkout feature/my-feature
git merge main

# Tag a release
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

## 🔍 Useful One-Liners

```bash
# Find all TODO comments
grep -r "TODO" src/ backend/ --exclude-dir=node_modules

# Count lines of code
find src backend blockchain -name "*.js" | xargs wc -l

# Find large files
find . -type f -size +1M -not -path "*/node_modules/*"

# Check network IP
ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}'

# List all installed npm packages
npm list --depth=0
cd backend && npm list --depth=0

# Check outdated packages
npm outdated
cd backend && npm outdated

# Update packages
npm update
cd backend && npm update
```

## 🧪 Testing Endpoints

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "+919876543210",
    "passcode": "1234",
    "aadhaarNumber": "123456789012",
    "name": "Test User",
    "dateOfBirth": "1990-01-01",
    "address": "123 Test St"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "+919876543210",
    "passcode": "1234"
  }'
```

### Verify Blockchain ID
```bash
curl http://localhost:3000/api/blockchain/verify/BLOCKCHAIN_ID_HERE
```

## 📝 Environment Variables

### Backend (.env)
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your_secret_key
BLOCKCHAIN_SALT=your_salt
DOCUMENT_ENCRYPTION_KEY=your_encryption_key
CORS_ORIGIN=http://localhost:19006,exp://localhost:19000
```

## 📱 Test Credentials

| Phone | Passcode | Role |
|-------|----------|------|
| +919876543210 | 1234 | Citizen |
| +919876543211 | 5678 | Police |
| +919876543212 | 5678 | Income Tax |

## 🔗 Important URLs

- Frontend (Expo): http://localhost:19006
- Backend API: http://localhost:3000
- API Health: http://localhost:3000/health

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| [README.md](./README.md) | Project overview |
| [SETUP.md](./SETUP.md) | Detailed setup guide |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contribution guidelines |
| [HACKATHON.md](./HACKATHON.md) | Technical deep-dive |
| [TEST_CREDENTIALS.md](./TEST_CREDENTIALS.md) | Test accounts |
| [AUTHORITY_SCANNER_GUIDE.md](./AUTHORITY_SCANNER_GUIDE.md) | Scanner guide |
| [BLOCKCHAIN_TEST_GUIDE.md](./BLOCKCHAIN_TEST_GUIDE.md) | Blockchain testing |
| [NETWORK_FIX.md](./NETWORK_FIX.md) | Network troubleshooting |

## 🆘 Quick Troubleshooting

### Can't connect from phone?
```bash
# 1. Check same WiFi
# 2. Get your IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# 3. Try tunnel mode
expo start --tunnel
```

### Backend won't start?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
cd backend && npm start
```

### Expo errors?
```bash
# Clear cache and restart
expo start -c
```

### Module not found?
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 💡 Pro Tips

1. **Use the startup script**: `./start-project.sh` handles everything
2. **Check logs**: Both terminal windows show important info
3. **Same WiFi**: Phone and computer must be on same network
4. **Clear cache**: When in doubt, `expo start -c`
5. **Read docs**: Check the documentation files for detailed info

## 🎯 Common Workflows

### 1. First Time Setup
```bash
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID/VaidhID-Prototype
./start-project.sh
# Scan QR with Expo Go
```

### 2. Daily Development
```bash
cd VaidhID/VaidhID-Prototype
./start-project.sh
# Code changes auto-reload
```

### 3. Testing New Feature
```bash
# Create branch
git checkout -b feature/my-feature

# Make changes
# Test on phone
npm test  # Run tests

# Commit
git add .
git commit -m "Add my feature"
git push origin feature/my-feature
```

### 4. Before Pushing to GitHub
```bash
# Check everything works
./start-project.sh
# Test all features

# Check git status
git status

# Commit and push
git add .
git commit -m "Your message"
git push
```

## 🚀 Quick Deploy Checklist

- [ ] All tests pass
- [ ] No console.log in code
- [ ] Documentation updated
- [ ] .env not committed
- [ ] Scripts are executable
- [ ] README is complete
- [ ] Git history is clean

---

**Need more help?** Check:
- [SETUP.md](./SETUP.md) for detailed setup
- [NETWORK_FIX.md](./NETWORK_FIX.md) for network issues
- [GitHub Issues](https://github.com/YOUR_USERNAME/VaidhID/issues) for support

**Keep this file handy for quick reference! 📌**
