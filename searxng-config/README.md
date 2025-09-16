# SearXNG Setup

A privacy-respecting, hackable metasearch engine.

## Quick Start

1. Start the services:
```bash
docker-compose up -d
```

2. Access SearXNG at: http://localhost:8080

3. The SEARXNG_ENDPOINT is configured as: `http://localhost:8080`

## Configuration

- Docker Compose: `docker-compose.yml`
- SearXNG Settings: `searxng/settings.yml`
- Environment Variables: `.env`

## Usage

Once running, you can:
- Use the web interface at http://localhost:8080
- Make API calls to http://localhost:8080/search?q=your+query&format=json

## Stopping

```bash
docker-compose down
```