# SearXNG MCP Server Setup - AI Context Documentation

## Project Overview

This is a **production-ready SearXNG metasearch engine** specifically configured for **MCP (Model Context Protocol) server integration** and optimized for **AI-driven content discovery and web scraping workflows**.

### What is SearXNG?
SearXNG is a privacy-respecting, open-source metasearch engine that aggregates results from multiple search engines (Google, Bing, DuckDuckGo, Brave, Wikipedia, etc.) without tracking users. It provides both web UI and JSON API endpoints.

### Why This Setup Exists
This SearXNG instance was created to serve as a **URL discovery engine** for AI tools that need to:
1. Find relevant URLs based on search queries
2. Pass those URLs to web scraping tools (like Firecrawl)
3. Extract content from discovered websites
4. Build comprehensive knowledge bases from web sources

## Architecture Overview

```
┌─────────────────┐    ┌──────────────┐    ┌─────────────────┐
│   AI/LLM Tool   │───▶│   SearXNG    │───▶│  Search Engines │
│                 │    │  (Port 8080) │    │ (Google, Bing,  │
└─────────────────┘    └──────────────┘    │  DuckDuckGo...) │
         │                      │          └─────────────────┘
         │              ┌──────────────┐
         │              │    Redis     │
         │              │  (Caching)   │
         │              └──────────────┘
         ▼
┌─────────────────┐
│   Firecrawl     │
│  (Web Scraper)  │
└─────────────────┘
```

## Key Components

### 1. Docker Services
- **SearXNG Container**: Main search engine service
- **Redis Container**: Caching and session management
- **Networks**: Isolated networking for security

### 2. Configuration Files
- `docker-compose.yml`: Service orchestration
- `searxng/settings.yml`: Core SearXNG configuration
- `.env`: Environment variables and secrets
- `.env.example`: Template for setup

## Configuration Details

### Performance Optimizations

#### Search Configuration
```yaml
search:
  max_page: 5              # Returns ~5x more results per search
  safe_search: 0           # Disabled for broader result coverage
  autocomplete: "google"   # Enhanced search suggestions
  default_lang: "en"       # English language preference
  formats: [html, json]    # Both web UI and API support
```

#### Timeout & Connection Settings
```yaml
outgoing:
  request_timeout: 30.0    # Extended timeout for slow sites
  max_request_timeout: 30.0
  pool_connections: 200    # High connection pool for concurrency
  pool_maxsize: 50
  retries: 1
  soft_max_redirects: 3
```

#### Enabled Search Engines
- **Google**: Primary comprehensive results
- **Bing**: Microsoft's search index
- **Brave**: Privacy-focused results
- **DuckDuckGo**: Alternative perspective
- **Startpage**: Google proxy with privacy
- **Wikipedia**: Knowledge base content

### Security Configuration
```yaml
server:
  secret_key: "[64-char-secure-key]"  # Cryptographically secure
  bind_address: "0.0.0.0"
  default_http_headers:
    X-Content-Type-Options: nosniff
    X-XSS-Protection: 1; mode=block
    X-Download-Options: noopen
    X-Robots-Tag: noindex, nofollow
    Referrer-Policy: no-referrer
```

## API Usage Examples

### Basic Search Query
```bash
curl "http://localhost:8080/search?q=python+tutorials&format=json"
```

### Response Structure
```json
{
  "query": "python tutorials",
  "number_of_results": 30,
  "results": [
    {
      "url": "https://www.w3schools.com/python/",
      "title": "Python Tutorial - W3Schools",
      "content": "Learn Python programming...",
      "engine": "google",
      "score": 9.0,
      "category": "general"
    }
  ]
}
```

### Extract URLs for Scraping
```bash
curl -s "http://localhost:8080/search?q=topic&format=json" | jq -r '.results[].url'
```

## Integration Patterns

### SearXNG + Firecrawl Workflow

1. **URL Discovery Phase**:
   ```python
   # Search for relevant URLs
   search_response = requests.get(
       "http://localhost:8080/search",
       params={"q": query, "format": "json"}
   )
   urls = [result["url"] for result in search_response.json()["results"]]
   ```

2. **Content Extraction Phase**:
   ```python
   # Scrape each URL with Firecrawl
   for url in urls:
       content = firecrawl_scrape(
           url=url,
           formats=["markdown"],
           onlyMainContent=True
       )
   ```

### MCP Tool Integration
This SearXNG instance is designed to work with MCP tools:
- **Input**: Search queries from AI/LLM
- **Output**: Structured URL lists for further processing
- **Chaining**: Results feed into Firecrawl MCP tools for content extraction

## Environment Variables Reference

```bash
# Core Configuration
SEARXNG_ENDPOINT=http://localhost:8080
SEARXNG_SECRET_KEY=[secure-key]

# Performance Tuning
SEARXNG_REQUEST_TIMEOUT=30.0
SEARXNG_POOL_CONNECTIONS=200
SEARXNG_POOL_MAXSIZE=50

# Search Behavior
SEARXNG_SAFE_SEARCH=0
SEARXNG_DEFAULT_LANG=en
SEARXNG_AUTOCOMPLETE=google

# UI Configuration
SEARXNG_INFINITE_SCROLL=true
SEARXNG_QUERY_IN_TITLE=true
SEARXNG_DEFAULT_THEME=simple

# Infrastructure
REDIS_URL=redis://redis:6379/0
COMPOSE_PROJECT_NAME=searxng
```

## Operational Commands

### Start Services
```bash
docker-compose up -d
```

### Check Status
```bash
docker-compose ps
curl -s -o /dev/null -w "%{http_code}" http://localhost:8080
```

### View Logs
```bash
docker-compose logs searxng
docker-compose logs redis
```

### Restart Services
```bash
docker-compose restart searxng
```

### Stop Services
```bash
docker-compose down
```

## Troubleshooting Guide

### Common Issues

#### 1. Secret Key Error
**Symptom**: Container keeps restarting with "secret_key not changed" error
**Solution**: Ensure `searxng/settings.yml` has a proper 64-character secret key

#### 2. No Search Results
**Symptom**: Empty results array in JSON response
**Solution**: Check if search engines are accessible and not blocked

#### 3. Timeout Errors
**Symptom**: Requests timing out
**Solution**: Verify timeout settings are appropriate for your network

#### 4. Redis Connection Issues
**Symptom**: SearXNG can't connect to Redis
**Solution**: Ensure Redis container is running and network connectivity

### Health Checks
```bash
# Test basic functionality
curl "http://localhost:8080/search?q=test&format=json" | jq '.results | length'

# Test specific engines
curl "http://localhost:8080/search?q=test&engines=google&format=json"

# Check Redis connection
docker exec redis redis-cli ping
```

## File Structure

```
SearXNG/
├── docker-compose.yml      # Docker services definition
├── .env                    # Environment configuration
├── .env.example           # Template for setup
├── README.md              # Basic setup instructions
├── AI_CONTEXT.md          # This file - comprehensive AI documentation
└── searxng/
    └── settings.yml       # SearXNG core configuration
```

## Performance Characteristics

- **Concurrent Requests**: Optimized for 200 concurrent connections
- **Search Coverage**: Up to 5 pages per search engine (significantly more results)
- **Response Time**: 30-second timeout accommodates slow sites
- **Caching**: Redis-based caching for improved performance
- **Engines**: 6 major search engines for comprehensive coverage

## Use Cases for AI/LLM

1. **Research Assistant**: Find academic papers, documentation, tutorials
2. **Content Aggregation**: Discover sources for knowledge base building
3. **Competitive Analysis**: Find industry-related websites and content
4. **News Monitoring**: Search for recent articles and updates
5. **Technical Documentation**: Locate API docs, guides, examples

## Security Considerations

- **No User Tracking**: SearXNG doesn't store search queries or user data
- **Secure Headers**: XSS protection, content type enforcement
- **Network Isolation**: Docker networks limit container communication
- **Secret Management**: Cryptographically secure secret key
- **Container Security**: Dropped capabilities, minimal permissions

## Maintenance

### Regular Tasks
- Monitor container health
- Check disk usage (logs are rotated automatically)
- Update SearXNG image periodically
- Verify search engine accessibility

### Configuration Updates
- Modify `searxng/settings.yml` for behavior changes
- Update `.env` for environment-specific settings
- Restart containers after configuration changes

## AI Integration Notes

This setup is specifically optimized for AI-driven workflows:
- **High result volume**: 5 pages per search for comprehensive coverage
- **Extended timeouts**: Reliable operation with slow sites
- **JSON API focus**: Structured data for programmatic consumption
- **Multi-engine diversity**: Reduced bias through diverse sources
- **Performance optimization**: Fast response for real-time AI queries

The configuration prioritizes **content discovery quality** over raw speed, making it ideal for AI tools that need comprehensive, reliable web search capabilities.