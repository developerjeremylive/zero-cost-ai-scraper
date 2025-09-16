#!/bin/bash

# Quick Start Script for Zero-Cost AI Scraper
# Complete setup automation in one command

set -e

echo "🚀 Zero-Cost AI Scraper - Quick Start"
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  No .env file found. Creating from template...${NC}"
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo -e "${GREEN}✅ Created .env file from template${NC}"
        echo -e "${BLUE}💡 You can customize settings in .env file${NC}"
    else
        echo -e "${RED}❌ No .env.example found. Please create .env file manually.${NC}"
        exit 1
    fi
fi

# Check Docker
echo ""
echo -e "${BLUE}🔍 Checking prerequisites...${NC}"
if ! command -v docker >/dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
    exit 1
fi

if ! command -v docker-compose >/dev/null 2>&1; then
    echo -e "${RED}❌ Docker Compose is not installed. Please install Docker Compose first.${NC}"
    exit 1
fi

if ! docker info >/dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker first.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Docker is ready${NC}"

# Check system requirements
echo -e "${BLUE}📊 Checking system requirements...${NC}"
TOTAL_MEM=$(free -m | awk 'NR==2{printf "%.1f", $2/1024}' 2>/dev/null || echo "Unknown")
AVAILABLE_SPACE=$(df -h . | awk 'NR==2{print $4}' 2>/dev/null || echo "Unknown")

echo -e "${BLUE}  • Available RAM: ${TOTAL_MEM}GB${NC}"
echo -e "${BLUE}  • Available Disk: ${AVAILABLE_SPACE}${NC}"

if command -v bc >/dev/null 2>&1 && [ "$TOTAL_MEM" != "Unknown" ]; then
    if (( $(echo "$TOTAL_MEM < 8" | bc -l) )); then
        echo -e "${YELLOW}⚠️  Warning: Less than 8GB RAM available. Performance may be limited.${NC}"
    fi
fi

# Start services
echo ""
echo -e "${BLUE}🐳 Starting Docker services...${NC}"
docker-compose up -d

echo -e "${GREEN}✅ Services started${NC}"

# Wait for services to initialize
echo ""
echo -e "${BLUE}⏳ Waiting for services to initialize (60 seconds)...${NC}"
sleep 60

# Install models
echo ""
echo -e "${BLUE}📦 Installing AI models...${NC}"
./scripts/install-models.sh

# Run health check
echo ""
echo -e "${BLUE}🏥 Running health check...${NC}"
./scripts/health-check.sh

echo ""
echo "======================================"
echo -e "${GREEN}🎉 Setup Complete!${NC}"
echo "======================================"
echo ""
echo -e "${BLUE}🌟 Your Zero-Cost AI Scraper is ready!${NC}"
echo ""
echo -e "${GREEN}💰 Total Cost: $0.00/month${NC}"
echo -e "${GREEN}🔒 100% Local Processing${NC}"
echo -e "${GREEN}🚀 MCP Integration Ready${NC}"
echo ""
echo -e "${BLUE}Quick Test:${NC}"
echo "curl -X POST http://localhost:3002/v1/scrape \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -H 'Authorization: Bearer fc-da632a1d74e049d9a1dcfa17a9b06e8b' \\"
echo "  -d '{\"url\": \"https://example.com\", \"formats\": [\"markdown\"]}'"
echo ""
echo -e "${BLUE}Web Interfaces:${NC}"
echo "  • SearXNG Search: http://localhost:8080"
echo "  • Qdrant Dashboard: http://localhost:6333/dashboard"
echo ""
echo -e "${BLUE}Documentation:${NC}"
echo "  • README.md - Complete guide"
echo "  • examples/ - Usage examples"
echo "  • docs/ - Detailed documentation"
echo ""
echo -e "${GREEN}Happy scraping! 🕸️${NC}"