# MCP Integration Examples for Claude Code

This document shows how to use the Zero-Cost AI Scraper's MCP tools directly in Claude Code.

## Available MCP Tools

The following 6 tools are available when the MCP server is running:

- `mcp__firecrawl-local__firecrawl_scrape` - Scrape single pages
- `mcp__firecrawl-local__firecrawl_extract` - Extract structured data with AI
- `mcp__firecrawl-local__firecrawl_similarity_search` - Vector similarity search
- `mcp__firecrawl-local__firecrawl_search` - Web search with scraping
- `mcp__firecrawl-local__firecrawl_crawl` - Multi-page crawling
- `mcp__firecrawl-local__firecrawl_map` - Website structure mapping

## Example 1: Basic Web Scraping

```javascript
// Scrape a webpage and automatically store embeddings
mcp__firecrawl-local__firecrawl_scrape({
  "url": "https://python.org/downloads",
  "formats": ["markdown"],
  "onlyMainContent": true,
  "timeout": 30000
})
```

**Result**: Content is scraped and embeddings are automatically generated and stored in the local Qdrant database for future similarity searches.

## Example 2: AI Data Extraction (Zero Cost)

```javascript
// Extract structured data using local Ollama LLM
mcp__firecrawl-local__firecrawl_extract({
  "urls": ["https://github.com/trending"],
  "prompt": "Extract the top 5 trending repositories with names, descriptions, stars, and programming languages",
  "schema": {
    "repositories": {
      "type": "array",
      "items": {
        "name": "string",
        "description": "string",
        "stars": "number",
        "language": "string",
        "url": "string"
      }
    }
  }
})
```

**Benefits**:
- Uses local Ollama model (qwen2.5-coder:7b)
- Zero external API costs
- Complete privacy (no data sent to external services)

## Example 3: Semantic Similarity Search

```javascript
// Search through all previously scraped content
mcp__firecrawl-local__firecrawl_similarity_search({
  "query": "python web scraping libraries and frameworks",
  "limit": 8
})
```

**Use Cases**:
- Find related content across scraped documents
- Build knowledge bases from web content
- Content discovery and research

## Example 4: Multi-page Crawling

```javascript
// Crawl multiple pages and build searchable knowledge base
mcp__firecrawl-local__firecrawl_crawl({
  "url": "https://docs.fastapi.tiangolo.com/",
  "limit": 10,
  "scrapeOptions": {
    "formats": ["markdown"],
    "onlyMainContent": true
  }
})
```

**Result**: All crawled pages are automatically embedded and indexed for similarity search.

## Example 5: Web Search Integration

```javascript
// Search the web and scrape relevant results
mcp__firecrawl-local__firecrawl_search({
  "query": "best practices API design 2024",
  "limit": 5,
  "scrapeOptions": {
    "formats": ["markdown"],
    "onlyMainContent": true
  }
})
```

**Benefits**:
- Uses privacy-focused SearXNG search engine
- Automatically scrapes and indexes found pages
- No tracking or data collection

## Example 6: Website Structure Mapping

```javascript
// Discover website structure and content
mcp__firecrawl-local__firecrawl_map({
  "url": "https://fastapi.tiangolo.com",
  "search": "tutorial",
  "limit": 15,
  "includeSubdomains": false
})
```

**Use Cases**:
- Content discovery and site analysis
- Planning comprehensive crawling strategies
- Understanding website architecture

## Workflow Examples

### Research Automation Workflow

1. **Map the site structure**:
```javascript
mcp__firecrawl-local__firecrawl_map({
  "url": "https://docs.anthropic.com",
  "limit": 20
})
```

2. **Crawl relevant sections**:
```javascript
mcp__firecrawl-local__firecrawl_crawl({
  "url": "https://docs.anthropic.com/claude/docs",
  "limit": 15,
  "scrapeOptions": {"formats": ["markdown"]}
})
```

3. **Extract specific information**:
```javascript
mcp__firecrawl-local__firecrawl_extract({
  "urls": ["https://docs.anthropic.com/claude/docs/api"],
  "prompt": "Extract API endpoints, parameters, and response formats",
  "schema": {
    "endpoints": {
      "type": "array",
      "items": {
        "method": "string",
        "path": "string",
        "parameters": "array",
        "response_format": "string"
      }
    }
  }
})
```

4. **Search across collected data**:
```javascript
mcp__firecrawl-local__firecrawl_similarity_search({
  "query": "rate limits and authentication requirements",
  "limit": 5
})
```

### Competitive Intelligence Workflow

1. **Gather competitor data**:
```javascript
mcp__firecrawl-local__firecrawl_extract({
  "urls": [
    "https://openai.com/pricing",
    "https://cohere.com/pricing",
    "https://huggingface.co/pricing"
  ],
  "prompt": "Extract pricing plans, features, and API limits",
  "schema": {
    "company": "string",
    "plans": {
      "type": "array",
      "items": {
        "name": "string",
        "price": "string",
        "features": "array",
        "limits": "object"
      }
    }
  }
})
```

2. **Search for similar pricing models**:
```javascript
mcp__firecrawl-local__firecrawl_similarity_search({
  "query": "API pricing per token usage based billing",
  "limit": 10
})
```

## Key Advantages

### 🔒 **Privacy First**
- All processing happens locally
- No data sent to external AI services
- Complete control over your data

### 💰 **Zero API Costs**
- Local Ollama for AI processing
- Local Qdrant for vector storage
- Local SearXNG for web search
- No subscription fees or usage limits

### ⚡ **High Performance**
- Optimized for batch processing
- Automatic embedding generation
- Persistent vector storage
- Fast similarity search

### 🔧 **Developer Friendly**
- Native MCP integration with Claude Code
- Comprehensive error handling
- Detailed response metadata
- Easy to extend and customize

## Getting Started

1. Ensure all services are running:
   ```bash
   ./scripts/health-check.sh
   ```

2. Test basic functionality:
   ```javascript
   mcp__firecrawl-local__firecrawl_scrape({
     "url": "https://example.com",
     "formats": ["markdown"]
   })
   ```

3. Start building your knowledge base with crawling and similarity search!

## Cost Comparison

| Operation | Our Solution | External APIs |
|-----------|--------------|---------------|
| Web Scraping | $0.00 | $0.01-0.10 per page |
| AI Extraction | $0.00 | $0.01-0.50 per request |
| Vector Storage | $0.00 | $0.10-2.00 per GB/month |
| Similarity Search | $0.00 | $0.001-0.01 per query |
| **Monthly Cost** | **$0.00** | **$50-500+** |

Start saving money while maintaining complete privacy and control over your data!