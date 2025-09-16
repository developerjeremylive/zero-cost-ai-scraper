# Zero-Cost AI Scraper - Firecrawl Build
# This Dockerfile builds Firecrawl from source with local AI integrations
FROM node:18-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    build-essential \
    python3 \
    python3-pip \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Clone Firecrawl from GitHub
ARG FIRECRAWL_VERSION=main
RUN git clone --depth 1 --branch ${FIRECRAWL_VERSION} https://github.com/mendableai/firecrawl.git .

# Copy our patches and apply them
COPY patches/ ./patches/
RUN if [ -f patches/apply-patches.sh ]; then chmod +x patches/apply-patches.sh && ./patches/apply-patches.sh; fi

# Install dependencies
WORKDIR /app/apps/api
RUN npm install

# Build the application
RUN npm run build

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=5 \
    CMD curl -f http://localhost:3002/health || exit 1

# Expose port
EXPOSE 3002

# Start the application
CMD ["npm", "run", "start"]