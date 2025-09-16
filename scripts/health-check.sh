#!/bin/bash

# Health Check Script for Zero-Cost AI Scraper
# Verifies that all services are running correctly

set -e

echo "🏥 Zero-Cost AI Scraper Health Check"
echo "====================================="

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

# Default ports
OLLAMA_PORT=${OLLAMA_PORT:-11434}
QDRANT_PORT=${QDRANT_PORT:-6333}
SEARXNG_PORT=${SEARXNG_PORT:-8080}
FIRECRAWL_PORT=${FIRECRAWL_PORT:-3002}

# Test counters
PASS=0
FAIL=0

test_passed() {
    echo -e "${GREEN}✅ $1${NC}"
    ((PASS++))
}

test_failed() {
    echo -e "${RED}❌ $1${NC}"
    ((FAIL++))
}

test_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

test_warn() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Check Docker
echo ""
echo "=== Docker Status ==="
if docker info >/dev/null 2>&1; then
    test_passed "Docker is running"
else
    test_failed "Docker is not running"
    exit 1
fi

# Check Docker Compose services
echo ""
echo "=== Container Status ==="
SERVICES=("ollama" "qdrant" "searxng" "firecrawl-api" "postgres" "redis-firecrawl" "redis-searxng")

for service in "${SERVICES[@]}"; do
    if docker-compose ps "$service" 2>/dev/null | grep -q "Up"; then
        test_passed "$service container is running"
    else
        test_failed "$service container is not running"
    fi
done

# Wait a moment for services to fully initialize
echo ""
echo "=== Service Health Checks ==="
sleep 2

# Test Ollama API
echo -e "${BLUE}Testing Ollama API...${NC}"
if curl -s -m 5 "http://localhost:$OLLAMA_PORT/api/version" >/dev/null 2>&1; then
    test_passed "Ollama API responding on port $OLLAMA_PORT"

    # Test models
    MODELS=$(curl -s "http://localhost:$OLLAMA_PORT/api/tags" 2>/dev/null | jq -r '.models[].name' 2>/dev/null || echo "")
    if echo "$MODELS" | grep -q "nomic-embed-text"; then
        test_passed "Embedding model (nomic-embed-text) installed"
    else
        test_warn "Embedding model not found - run ./scripts/install-models.sh"
    fi

    if echo "$MODELS" | grep -q "qwen2.5-coder"; then
        test_passed "LLM model (qwen2.5-coder) installed"
    else
        test_warn "LLM model not found - run ./scripts/install-models.sh"
    fi
else
    test_failed "Ollama API not responding on port $OLLAMA_PORT"
fi

# Test Qdrant
echo -e "${BLUE}Testing Qdrant...${NC}"
if curl -s -m 5 "http://localhost:$QDRANT_PORT/health" >/dev/null 2>&1; then
    test_passed "Qdrant responding on port $QDRANT_PORT"

    # Check collections
    COLLECTIONS=$(curl -s "http://localhost:$QDRANT_PORT/collections" 2>/dev/null | jq -r '.result.collections[].name' 2>/dev/null || echo "")
    if echo "$COLLECTIONS" | grep -q "firecrawl_embeddings"; then
        test_passed "Firecrawl embeddings collection exists"
    else
        test_info "Embeddings collection will be created on first use"
    fi
else
    test_failed "Qdrant not responding on port $QDRANT_PORT"
fi

# Test SearXNG
echo -e "${BLUE}Testing SearXNG...${NC}"
if curl -s -m 10 "http://localhost:$SEARXNG_PORT/search?q=test&format=json" >/dev/null 2>&1; then
    test_passed "SearXNG responding on port $SEARXNG_PORT"
else
    test_failed "SearXNG not responding on port $SEARXNG_PORT"
fi

# Test Firecrawl API
echo -e "${BLUE}Testing Firecrawl API...${NC}"
if curl -s -m 5 "http://localhost:$FIRECRAWL_PORT/health" >/dev/null 2>&1; then
    test_passed "Firecrawl API responding on port $FIRECRAWL_PORT"
else
    test_failed "Firecrawl API not responding on port $FIRECRAWL_PORT"
fi

# Test PostgreSQL
echo -e "${BLUE}Testing PostgreSQL...${NC}"
if docker-compose exec -T postgres pg_isready -U firecrawl >/dev/null 2>&1; then
    test_passed "PostgreSQL database is ready"
else
    test_failed "PostgreSQL database is not ready"
fi

# Test Redis instances
echo -e "${BLUE}Testing Redis instances...${NC}"
if docker-compose exec -T redis-firecrawl redis-cli ping >/dev/null 2>&1; then
    test_passed "Redis (Firecrawl) is responding"
else
    test_failed "Redis (Firecrawl) is not responding"
fi

if docker-compose exec -T redis-searxng redis-cli ping >/dev/null 2>&1; then
    test_passed "Redis (SearXNG) is responding"
else
    test_failed "Redis (SearXNG) is not responding"
fi

# Test MCP Server
echo -e "${BLUE}Testing MCP Server...${NC}"
if docker-compose ps mcp-server | grep -q "Up"; then
    test_passed "MCP server container is running"
else
    test_failed "MCP server container is not running"
fi

# Summary
echo ""
echo "====================================="
echo -e "${BLUE}Health Check Summary${NC}"
echo "====================================="
echo -e "Tests passed: ${GREEN}$PASS${NC}"
echo -e "Tests failed: ${RED}$FAIL${NC}"

if [ $FAIL -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 All systems operational!${NC}"
    echo -e "${GREEN}💰 Zero external API costs - everything running locally${NC}"
    echo ""
    echo -e "${BLUE}Available Services:${NC}"
    echo "  • Firecrawl API: http://localhost:$FIRECRAWL_PORT"
    echo "  • SearXNG Web UI: http://localhost:$SEARXNG_PORT"
    echo "  • Qdrant Dashboard: http://localhost:$QDRANT_PORT/dashboard"
    echo "  • Ollama API: http://localhost:$OLLAMA_PORT"
    echo ""
    echo -e "${BLUE}MCP Tools Available:${NC}"
    echo "  • firecrawl_scrape"
    echo "  • firecrawl_extract"
    echo "  • firecrawl_similarity_search"
    echo "  • firecrawl_search"
    echo "  • firecrawl_crawl"
    echo "  • firecrawl_map"
    echo ""
    echo -e "${GREEN}🚀 Ready for zero-cost AI web scraping!${NC}"
else
    echo ""
    echo -e "${RED}⚠️  Some services are not working correctly.${NC}"
    echo -e "${YELLOW}💡 Try:${NC}"
    echo "  1. docker-compose down && docker-compose up -d"
    echo "  2. ./scripts/install-models.sh"
    echo "  3. Check logs: docker-compose logs [service-name]"
    exit 1
fi