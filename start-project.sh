#!/bin/bash

echo "🚀 VaidhID Project Startup Script"
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if in correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the VaidhID-Prototype directory"
    exit 1
fi

echo "${BLUE}📋 Pre-flight Checklist${NC}"
echo "======================="
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    echo "${GREEN}✅ Node.js installed:${NC} $(node --version)"
else
    echo "❌ Node.js not found. Please install Node.js first."
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    echo "${GREEN}✅ npm installed:${NC} $(npm --version)"
else
    echo "❌ npm not found. Please install npm first."
    exit 1
fi

# Check Expo CLI
if command -v expo &> /dev/null; then
    echo "${GREEN}✅ Expo CLI installed${NC}"
else
    echo "${YELLOW}⚠️  Expo CLI not found. Installing...${NC}"
    npm install -g expo-cli
fi

echo ""
echo "${BLUE}📦 Installing Dependencies${NC}"
echo "========================="
echo ""

# Install backend dependencies
echo "${YELLOW}Installing backend dependencies...${NC}"
cd backend
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Backend dependencies already installed"
fi
cd ..

# Install frontend dependencies
echo "${YELLOW}Installing frontend dependencies...${NC}"
if [ ! -d "node_modules" ]; then
    npm install
else
    echo "Frontend dependencies already installed"
fi

echo ""
echo "${GREEN}✅ All dependencies installed!${NC}"
echo ""

# Get IP address
echo "${BLUE}🌐 Network Information${NC}"
echo "====================="
echo ""
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
else
    # Linux
    IP=$(hostname -I | awk '{print $1}')
fi
echo "Your computer's IP address: ${GREEN}$IP${NC}"
echo "Make sure your phone is on the same WiFi network!"
echo ""

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "${YELLOW}Creating backend .env file...${NC}"
    cat > backend/.env << EOF
PORT=3000
NODE_ENV=development
JWT_SECRET=vaidhid_jwt_secret_key_2024
BLOCKCHAIN_SALT=vaidhid_blockchain_salt_2024
DOCUMENT_ENCRYPTION_KEY=vaidhid_encryption_key_2024
CORS_ORIGIN=http://localhost:19006,exp://localhost:19000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
EOF
    echo "${GREEN}✅ .env file created${NC}"
fi

echo ""
echo "${BLUE}🚀 Starting VaidhID Project${NC}"
echo "==========================="
echo ""
echo "${YELLOW}This will open TWO terminal windows:${NC}"
echo "  1️⃣  Backend Server (Port 3000)"
echo "  2️⃣  Expo Frontend (Port 19000)"
echo ""
echo "${GREEN}Instructions for your phone:${NC}"
echo "  📱 Open Expo Go app"
echo "  📷 Scan the QR code that appears"
echo "  🎉 VaidhID app will load!"
echo ""
read -p "Press ENTER to start..."

# Start backend in new terminal
echo ""
echo "${YELLOW}Starting backend server...${NC}"
osascript <<EOF
tell application "Terminal"
    do script "cd '$(pwd)/backend' && echo '🚀 Starting VaidhID Backend...' && echo '' && npm start"
    activate
end tell
EOF

# Wait a bit for backend to start
sleep 3

# Start frontend in new terminal
echo "${YELLOW}Starting Expo frontend...${NC}"
osascript <<EOF
tell application "Terminal"
    do script "cd '$(pwd)' && echo '📱 Starting VaidhID Frontend...' && echo '' && npm start"
    activate
end tell
EOF

echo ""
echo "${GREEN}✅ VaidhID is starting!${NC}"
echo ""
echo "Check the new terminal windows that just opened:"
echo "  🔹 Backend should show: 'VaidhID Backend running on port 3000'"
echo "  🔹 Frontend should show a QR code"
echo ""
echo "${BLUE}📱 Next Steps:${NC}"
echo "  1. Open Expo Go app on your phone"
echo "  2. Scan the QR code from the frontend terminal"
echo "  3. Wait for the app to load (may take 1-2 minutes first time)"
echo "  4. Start testing VaidhID!"
echo ""
echo "${GREEN}Happy Testing! 🎉${NC}"
echo ""
echo "To stop the servers: Press Ctrl+C in each terminal window"
