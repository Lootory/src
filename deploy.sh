#!/bin/bash

# LOOTORY Deployment Script
# This script helps deploy the LOOTORY platform to various environments

set -e

echo "🚀 LOOTORY Deployment Script"
echo "================================"

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ and try again.${NC}"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version 18+ is required. Current version: $(node -v)${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v) detected${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm $(npm -v) detected${NC}"

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}⚠️  .env.local not found. Copying from .env.example...${NC}"
    cp .env.example .env.local
    echo -e "${YELLOW}⚠️  Please configure your environment variables in .env.local${NC}"
fi

# Type check
echo -e "${BLUE}🔍 Running type check...${NC}"
npm run type-check

# Lint check
echo -e "${BLUE}🔍 Running linter...${NC}"
npm run lint

# Build the application
echo -e "${BLUE}🏗️  Building application...${NC}"
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build completed successfully!${NC}"
    echo -e "${GREEN}📁 Build files are in the 'dist' directory${NC}"
else
    echo -e "${RED}❌ Build failed. Please check the errors above.${NC}"
    exit 1
fi

# Preview option
echo ""
echo -e "${BLUE}Would you like to preview the build? (y/N):${NC}"
read -r preview

if [[ $preview =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}🔍 Starting preview server...${NC}"
    echo -e "${YELLOW}Press Ctrl+C to stop the preview server${NC}"
    npm run preview
fi

echo ""
echo -e "${GREEN}🎉 Deployment preparation complete!${NC}"
echo -e "${GREEN}📋 Next steps:${NC}"
echo -e "   • Configure your environment variables in .env.local"
echo -e "   • Set up your Supabase project"
echo -e "   • Configure GitHub OAuth app"
echo -e "   • Deploy the 'dist' folder to your hosting provider"
echo ""
echo -e "${BLUE}🔗 Useful commands:${NC}"
echo -e "   • ${YELLOW}npm run dev${NC}     - Start development server"
echo -e "   • ${YELLOW}npm run build${NC}   - Build for production"
echo -e "   • ${YELLOW}npm run preview${NC} - Preview production build"
echo -e "   • ${YELLOW}npm run lint${NC}    - Run linter"
echo ""
echo -e "${GREEN}🚀 Happy trading on LOOTORY!${NC}"