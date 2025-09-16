# Firecrawl Local AI Integration Patches

This directory contains patches that modify Firecrawl to work with local AI services (Ollama + Qdrant) instead of external APIs.

## What These Patches Do

### 1. Qdrant Integration (`qdrant-integration.patch`)
- Adds Qdrant client for vector storage
- Enables automatic embedding generation and storage
- Supports semantic similarity search

### 2. Ollama Integration (`ollama-integration.patch`)
- Configures Firecrawl to use local Ollama instead of OpenAI
- Sets up embedding model routing
- Enables local LLM processing for extractions

### 3. Similarity Search (`similarity-search.patch`)
- Adds `/v1/similarity-search` endpoint
- Enables vector-based content retrieval
- Uses local embeddings for search

### 4. MCP Enhancements (`mcp-enhancements.patch`)
- Optimizes responses for MCP integration
- Adds structured data formats
- Enables seamless Claude Code integration

## Environment Variables Required

These patches expect the following environment variables:
- `OLLAMA_BASE_URL` - Ollama API endpoint (e.g., http://ollama:11434/api)
- `MODEL_NAME` - LLM model for extraction (e.g., qwen2.5-coder:7b)
- `MODEL_EMBEDDING_NAME` - Embedding model (e.g., nomic-embed-text)
- `QDRANT_URL` - Qdrant endpoint (e.g., http://qdrant:6333)

## License Compliance

These patches are derivative works of Firecrawl (AGPL v3) and must be distributed under compatible terms.
The patches themselves are provided under AGPL v3 to ensure compliance.

## Usage

The patches are automatically applied during Docker build via `apply-patches.sh`.
No manual intervention required when using the provided Docker setup.