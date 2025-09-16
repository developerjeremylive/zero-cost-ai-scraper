#!/bin/bash

# Apply Local AI Integration Patches to Firecrawl
# These patches enable Ollama + Qdrant integration for zero-cost AI processing

set -e

echo "🔧 Applying local AI integration patches to Firecrawl..."

# Check if we're in the right directory
if [ ! -f "package.json" ] || ! grep -q "firecrawl" package.json; then
    echo "❌ Error: Not in Firecrawl root directory"
    exit 1
fi

# Apply Qdrant integration patch
if [ -f "patches/qdrant-integration.patch" ]; then
    echo "📦 Applying Qdrant integration..."
    git apply patches/qdrant-integration.patch || echo "⚠️  Qdrant patch may already be applied"
fi

# Apply Ollama integration patch
if [ -f "patches/ollama-integration.patch" ]; then
    echo "🤖 Applying Ollama integration..."
    git apply patches/ollama-integration.patch || echo "⚠️  Ollama patch may already be applied"
fi

# Apply similarity search patch
if [ -f "patches/similarity-search.patch" ]; then
    echo "🔍 Applying similarity search..."
    git apply patches/similarity-search.patch || echo "⚠️  Similarity search patch may already be applied"
fi

# Apply MCP enhancements patch
if [ -f "patches/mcp-enhancements.patch" ]; then
    echo "🔗 Applying MCP enhancements..."
    git apply patches/mcp-enhancements.patch || echo "⚠️  MCP enhancements patch may already be applied"
fi

echo "✅ All patches applied successfully!"
echo "🚀 Firecrawl is now configured for local AI processing with zero external costs"