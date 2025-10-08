#!/bin/bash

echo "🚀 Starting VaidhID Prototype Setup..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 VaidhID - Blockchain Digital Identity Prototype${NC}"
echo -e "${BLUE}=================================================${NC}"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the VaidhID-Prototype directory.${NC}"
    exit 1
fi

# Check Node.js
echo -e "${YELLOW}🔍 Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js found: $NODE_VERSION${NC}"
else
    echo -e "${RED}❌ Node.js not found. Please install Node.js first.${NC}"
    exit 1
fi

# Check npm packages
echo -e "${YELLOW}📦 Checking dependencies...${NC}"
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ Dependencies installed${NC}"
else
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install --legacy-peer-deps
fi

# Check backend dependencies
echo -e "${YELLOW}🔧 Checking backend dependencies...${NC}"
if [ -d "backend/node_modules" ]; then
    echo -e "${GREEN}✅ Backend dependencies installed${NC}"
else
    echo -e "${YELLOW}📦 Installing backend dependencies...${NC}"
    cd backend && npm install && cd ..
fi

# Display available commands
echo -e "${BLUE}🎯 Available Commands:${NC}"
echo -e "${GREEN}Frontend (React Native):${NC}"
echo "  npm start           - Start Expo development server"
echo "  npm run ios         - Start iOS simulator"
echo "  npm run android     - Start Android emulator"
echo "  npm run web         - Start web version"
echo ""
echo -e "${GREEN}Backend (Node.js):${NC}"
echo "  npm run backend     - Start backend server"
echo "  npm run backend-dev - Start backend with nodemon"
echo ""
echo -e "${GREEN}Testing:${NC}"
echo "  npm test            - Run tests"
echo ""

# Display project info
echo -e "${BLUE}📱 Project Features:${NC}"
echo "  🔐 Blockchain-based identity storage"
echo "  📱 Multi-factor authentication"
echo "  🔄 Dynamic blockchain ID rotation"
echo "  📄 Template-based document generation"
echo "  👮 Authority-specific verification"
echo "  📱 Offline verification support"
echo ""

# Display next steps
echo -e "${YELLOW}🚀 Next Steps:${NC}"
echo "1. Start the backend server:"
echo "   cd backend && node server.js"
echo ""
echo "2. In a new terminal, start the frontend:"
echo "   npm start"
echo ""
echo "3. Scan QR code with Expo Go app or press 'w' for web"
echo ""

echo -e "${GREEN}✅ Setup complete! Ready to start development.${NC}"
echo ""
echo -e "${BLUE}📖 For more information, check the README.md file.${NC}"
