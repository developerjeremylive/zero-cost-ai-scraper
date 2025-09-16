# Architecture Overview

## System Architecture

The Zero-Cost AI Scraper is built on a microservices architecture that runs entirely locally, eliminating external API dependencies and costs.

```
┌─────────────────────────────────────────────────────────────────┐
│                     External Interfaces                        │
├─────────────────┬─────────────────┬─────────────────────────────┤
│  Claude Code    │   Python SDK    │      Direct HTTP API       │
│   (via MCP)     │                 │                             │
└─────────────────┴─────────────────┴─────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    MCP Server Layer                            │
│  • 6 specialized tools for AI assistant integration           │
│  • Request/response formatting                                │
│  • Error handling and validation                              │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                  Firecrawl API Server                          │
│  • Web scraping orchestration                                 │
│  • Content processing pipeline                                │
│  • Auto-embedding generation                                  │
│  • RESTful API endpoints                                      │
└─────────────────────────────────────────────────────────────────┘
                            │
            ┌───────────────┼───────────────┐
            ▼               ▼               ▼
┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐
│   Web Crawler   │ │  AI Layer   │ │ Vector Storage  │
│                 │ │             │ │                 │
│ • Playwright    │ │ • Ollama    │ │ • Qdrant        │
│ • HTTP Client   │ │   - LLM     │ │ • Embeddings    │
│ • SearXNG       │ │   - Embed   │ │ • Search        │
└─────────────────┘ └─────────────┘ └─────────────────┘
            │               │               │
            ▼               ▼               ▼
┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐
│  Data Storage   │ │ Caching     │ │  Monitoring     │
│                 │ │             │ │                 │
│ • PostgreSQL    │ │ • Redis     │ │ • Health Checks │
│ • File System   │ │ • Memory    │ │ • Logs          │
└─────────────────┘ └─────────────┘ └─────────────────┘
```

## Component Breakdown

### 1. MCP Server Layer
**Purpose**: Provides AI assistant integration through Model Context Protocol

**Components**:
- 6 specialized tools for different scraping operations
- Request validation and response formatting
- Error handling and recovery
- Connection management to Firecrawl API

**Key Features**:
- Native Claude Code integration
- Type-safe tool definitions
- Comprehensive error reporting

### 2. Firecrawl API Server
**Purpose**: Core web scraping and content processing engine

**Modified Components**:
- **Qdrant Integration**: Automatic embedding storage
- **Ollama Integration**: Local AI processing
- **Similarity Search**: Vector-based content retrieval
- **Enhanced Routes**: New endpoints for local AI features

**Processing Pipeline**:
1. URL validation and preprocessing
2. Content extraction (Playwright/HTTP)
3. Content cleaning and formatting
4. AI processing (if requested)
5. Embedding generation and storage
6. Response formatting

### 3. AI Processing Layer (Ollama)
**Purpose**: Local LLM and embedding model serving

**Models**:
- **qwen2.5-coder:7b**: Primary LLM for extraction
- **nomic-embed-text**: Embedding model (768 dimensions)

**Capabilities**:
- Structured data extraction
- Content summarization
- Text analysis and classification
- Zero-cost processing

### 4. Vector Database (Qdrant)
**Purpose**: High-performance vector storage and similarity search

**Configuration**:
- Collection: `firecrawl_embeddings`
- Vector Size: 768 dimensions
- Distance Metric: Cosine similarity
- Storage: Persistent volumes

**Operations**:
- Automatic embedding storage
- Similarity search queries
- Vector filtering and metadata search

### 5. Web Search Layer (SearXNG)
**Purpose**: Privacy-focused meta search engine

**Search Engines**:
- DuckDuckGo, Brave, Startpage
- Academic: arXiv, Semantic Scholar
- Development: GitHub, StackOverflow
- News: Bing News

**Privacy Features**:
- No query logging
- No user tracking
- Result aggregation
- Local caching

### 6. Data Persistence
**Components**:
- **PostgreSQL**: Firecrawl's primary database
- **Redis (2 instances)**: Caching and session management
- **Qdrant**: Vector storage
- **Docker volumes**: Model storage and logs

## Data Flow

### Scraping Workflow
```
1. Request → MCP Server → Firecrawl API
2. URL Processing → Content Extraction
3. Content → Ollama (Embedding Generation)
4. Embeddings → Qdrant (Storage)
5. Response → MCP Server → Client
```

### Extraction Workflow
```
1. Extract Request → Firecrawl API
2. URL(s) → Content Scraping
3. Content + Prompt → Ollama LLM
4. Structured Data → Response
5. Auto-embedding storage in background
```

### Similarity Search Workflow
```
1. Search Query → Qdrant Client
2. Query → Ollama (Embedding)
3. Vector Search → Qdrant
4. Results + Metadata → Response
```

## Network Configuration

### Internal Network (Docker)
```yaml
Network: ai-stack (bridge)
Subnet: 172.20.0.0/16

Service Ports (Internal):
- firecrawl-api: 3002
- ollama: 11434
- qdrant: 6333, 6334
- searxng: 8080
- postgres: 5432
- redis-firecrawl: 6379
- redis-searxng: 6379
- playwright: 3000
```

### External Ports (Host)
```yaml
Exposed Services:
- 3002: Firecrawl API
- 8080: SearXNG Web UI
- 6333: Qdrant HTTP API
- 6334: Qdrant gRPC API
- 11434: Ollama API
```

## Security Architecture

### Network Security
- Isolated Docker network
- No external network access required (after setup)
- Service-to-service communication only

### Data Security
- All processing happens locally
- No data sent to external APIs
- Encrypted inter-service communication
- Volume-based persistent storage

### Authentication
- Bearer token authentication for API access
- Internal service-to-service auth
- No external authentication required

## Performance Characteristics

### Resource Requirements
```
Minimum:
- RAM: 8GB (for Ollama models)
- CPU: 4 cores
- Disk: 50GB (for models and data)

Recommended:
- RAM: 16GB+
- CPU: 8+ cores
- Disk: 100GB+ SSD
- GPU: Optional (CUDA/ROCm for faster inference)
```

### Throughput
```
Typical Performance:
- Web Scraping: 10-50 pages/minute
- AI Extraction: 2-5 pages/minute
- Similarity Search: 100+ queries/second
- Embedding Generation: 5-10 documents/minute
```

### Latency
```
Response Times:
- Basic scraping: 2-10 seconds
- AI extraction: 15-60 seconds
- Similarity search: <500ms
- Health checks: <100ms
```

## Scalability

### Horizontal Scaling
- Multiple Firecrawl instances behind load balancer
- Qdrant clustering for large datasets
- Redis clustering for high-throughput caching

### Vertical Scaling
- GPU acceleration for Ollama
- More RAM for larger models
- Faster storage for better I/O

### Optimization Points
- Model quantization for reduced memory usage
- Caching strategies for repeated content
- Batch processing for high-volume operations
- Connection pooling for database access

## Monitoring and Observability

### Health Checks
- Service availability monitoring
- Database connection health
- Model availability verification
- API endpoint responsiveness

### Logging
- Structured logging across all services
- Error tracking and alerting
- Performance metrics collection
- Request/response logging

### Metrics
- Processing times and throughput
- Error rates and success rates
- Resource utilization (CPU, RAM, disk)
- Queue lengths and processing delays

## Deployment Strategies

### Development
```bash
# Single-command setup
./scripts/quick-start.sh
```

### Production
```bash
# With monitoring and persistence
docker-compose --profile monitoring up -d
```

### High Availability
- Multiple service replicas
- Database replication
- Load balancing
- Backup and disaster recovery

This architecture ensures zero external API costs while providing enterprise-grade web scraping and AI processing capabilities.