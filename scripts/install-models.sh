#!/bin/bash

# Install Ollama Models for Zero-Cost AI Scraper
# Downloads and configures the required models for local AI processing

set -e

echo "🚀 Installing Ollama Models for Zero-Cost AI Processing"
echo "============================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Load environment variables
if [ -f .env ]; then
    source .env
fi

# Default models if not specified in .env
LLM_MODEL=${OLLAMA_LLM_MODEL:-"qwen2.5-coder:7b"}
EMBEDDING_MODEL=${OLLAMA_EMBEDDING_MODEL:-"nomic-embed-text"}

echo -e "${BLUE}📋 Models to install:${NC}"
echo -e "  • LLM Model: ${LLM_MODEL}"
echo -e "  • Embedding Model: ${EMBEDDING_MODEL}"
echo ""

# Check if Docker is running
if ! docker info >/dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker first.${NC}"
    exit 1
fi

# Check if Ollama container is running
if ! docker-compose ps ollama | grep -q "Up"; then
    echo -e "${YELLOW}⚠️  Ollama container not running. Starting services...${NC}"
    docker-compose up -d ollama
    echo -e "${BLUE}⏳ Waiting for Ollama to start...${NC}"
    sleep 10
fi

# Wait for Ollama to be ready
echo -e "${BLUE}🔍 Checking Ollama status...${NC}"
RETRY_COUNT=0
MAX_RETRIES=30

while ! curl -s http://localhost:${OLLAMA_PORT:-11434}/api/version >/dev/null 2>&1; do
    if [ $RETRY_COUNT -ge $MAX_RETRIES ]; then
        echo -e "${RED}❌ Ollama failed to start after $MAX_RETRIES attempts${NC}"
        exit 1
    fi
    echo -e "${YELLOW}⏳ Waiting for Ollama to be ready... (attempt $((RETRY_COUNT + 1))/$MAX_RETRIES)${NC}"
    sleep 5
    ((RETRY_COUNT++))
done

echo -e "${GREEN}✅ Ollama is ready!${NC}"
echo ""

# Function to install a model
install_model() {
    local model_name=$1
    local model_description=$2

    echo -e "${BLUE}📦 Installing ${model_description}: ${model_name}${NC}"

    # Check if model is already installed
    if docker-compose exec -T ollama ollama list | grep -q "$model_name"; then
        echo -e "${GREEN}✅ Model ${model_name} is already installed${NC}"
        return 0
    fi

    echo -e "${YELLOW}⬇️  Downloading ${model_name}... This may take 15-30 minutes${NC}"

    # Pull the model
    if docker-compose exec -T ollama ollama pull "$model_name"; then
        echo -e "${GREEN}✅ Successfully installed ${model_name}${NC}"
    else
        echo -e "${RED}❌ Failed to install ${model_name}${NC}"
        return 1
    fi
}

# Install LLM model
install_model "$LLM_MODEL" "LLM Model"
echo ""

# Install embedding model
install_model "$EMBEDDING_MODEL" "Embedding Model"
echo ""

# Verify installations
echo -e "${BLUE}🔍 Verifying installed models:${NC}"
docker-compose exec -T ollama ollama list

echo ""
echo -e "${GREEN}🎉 Model installation completed!${NC}"
echo ""
echo -e "${BLUE}📊 Model Information:${NC}"
echo -e "  • ${LLM_MODEL}: Used for AI extraction and data processing"
echo -e "  • ${EMBEDDING_MODEL}: Used for generating vector embeddings"
echo ""
echo -e "${GREEN}💰 Cost: $0.00 (everything runs locally)${NC}"
echo -e "${GREEN}🔧 Ready for zero-cost AI web scraping!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "  1. Run ./scripts/health-check.sh to verify all services"
echo "  2. Test the system with MCP tools"
echo "  3. Check the documentation for usage examples"