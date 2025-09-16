# NOTICE

This project includes components from several open-source projects. We are committed to respecting all licensing requirements and giving proper attribution.

## Dependencies and Licenses

### Core Components

#### Firecrawl
- **Repository**: https://github.com/mendableai/firecrawl
- **License**: AGPL v3
- **Copyright**: Sideguide Technologies Inc.
- **Usage**: We build Firecrawl from source and apply patches for local AI integration
- **Modifications**: Added Ollama integration, Qdrant vector storage, and similarity search features
- **Compliance**: Our modifications are distributed under AGPL v3 to maintain compatibility

#### SearXNG
- **Repository**: https://github.com/searxng/searxng
- **License**: AGPL v3
- **Usage**: Used as-is via Docker image with custom configuration
- **Modifications**: Configuration files only (settings.yml)

#### Ollama
- **Repository**: https://github.com/ollama/ollama
- **License**: MIT License
- **Usage**: Used as-is via Docker image for local AI processing

#### Qdrant
- **Repository**: https://github.com/qdrant/qdrant
- **License**: Apache License 2.0
- **Usage**: Used as-is via Docker image for vector database functionality

### Supporting Infrastructure

#### PostgreSQL
- **License**: PostgreSQL License (similar to MIT)
- **Usage**: Database for Firecrawl

#### Redis
- **License**: BSD 3-Clause License
- **Usage**: Caching and session management

#### Node.js Dependencies
Multiple NPM packages with various licenses (MIT, Apache 2.0, ISC, etc.)
See `package.json` files for complete dependency lists.

## Our Contributions

### Original Code (MIT License)
The following components are our original work, licensed under MIT:

- **MCP Server Implementation** (`mcp-server/`)
- **Docker Compose Configuration** (`docker-compose.yml`)
- **Setup and Automation Scripts** (`scripts/`)
- **Documentation** (`docs/`, `README.md`, etc.)
- **Usage Examples** (`examples/`)
- **Configuration Files** (non-Firecrawl)

### Derivative Works (AGPL v3)
The following are derivative works of Firecrawl, licensed under AGPL v3:

- **Firecrawl Patches** (`patches/local-ai-integration.patch`)
- **Modified Firecrawl Components** (applied via patches)
  - Qdrant integration
  - Ollama integration
  - Similarity search functionality

## Third-Party Acknowledgments

### AI Models
- **Qwen2.5-Coder**: Alibaba Cloud, Apache License 2.0
- **Nomic Embed Text**: Nomic AI, Apache License 2.0

### Docker Base Images
- **Node.js**: Node.js Foundation
- **PostgreSQL**: PostgreSQL Global Development Group
- **Redis**: Redis Labs
- **Ubuntu**: Canonical Ltd.

## License Compatibility

This project maintains strict license compatibility:

1. **MIT Licensed Components**: Can be freely used, modified, and distributed
2. **AGPL v3 Components**: Modifications must be shared under AGPL v3
3. **Apache 2.0 Components**: Compatible with both MIT and AGPL v3
4. **BSD Licensed Components**: Compatible with both MIT and AGPL v3

## Source Code Availability

### Public Repository
This repository contains:
- All MIT licensed original code
- AGPL v3 licensed derivative works (patches)
- Configuration and documentation

### Firecrawl Source Code
Original Firecrawl source code is available at:
https://github.com/mendableai/firecrawl

Our patches can be applied to the original source to recreate our modifications.

## Trademark Notices

- "Firecrawl" is a trademark of Sideguide Technologies Inc.
- "SearXNG" is a project name of the SearXNG development team
- "Docker" is a trademark of Docker, Inc.
- "PostgreSQL" is a trademark of the PostgreSQL Global Development Group
- Other product and company names may be trademarks of their respective owners

## AGPL v3 Compliance

For components licensed under AGPL v3 (Firecrawl modifications):

### Source Code Availability
Complete source code for all AGPL v3 licensed components is available in this repository and can be obtained by:

1. Cloning this repository
2. Following the build instructions in README.md
3. All patches and modifications are transparent and documented

### Network Use
This software may be used over a network. Under AGPL v3 terms, if you modify and deploy this software for network use, you must provide source code access to users.

### Distribution Requirements
If you distribute this software or run it as a service:
1. You must provide source code access
2. You must maintain copyright notices
3. You must include this NOTICE file
4. Any modifications must be licensed under AGPL v3

## Contribution License Agreement

By contributing to this project, you agree that:
1. Your contributions will be licensed under the appropriate license (MIT for original work, AGPL v3 for Firecrawl modifications)
2. You have the right to submit the contributions
3. You understand and agree to the licensing terms

## Contact

For licensing questions or concerns, please:
1. Open an issue at: https://github.com/Maheidem/zero-cost-ai-scraper/issues
2. Review our contributing guidelines: CONTRIBUTING.md

## Disclaimer

This software is provided "as is" without warranty of any kind. See individual license files for complete terms and conditions.

The project maintainers have made every effort to ensure license compliance, but users are responsible for their own compliance when using, modifying, or distributing this software.

---

**Last Updated**: December 2024

This notice will be updated as dependencies and licensing requirements change.