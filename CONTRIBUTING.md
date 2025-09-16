# Contributing to Zero-Cost AI Scraper

Thank you for your interest in contributing to the Zero-Cost AI Scraper project! This guide will help you get started with contributing code, documentation, and ideas.

## 🤝 How to Contribute

### Types of Contributions

We welcome contributions in several forms:

1. **🐛 Bug Reports**: Report issues and bugs
2. **✨ Feature Requests**: Suggest new features and improvements
3. **📝 Documentation**: Improve guides, examples, and API docs
4. **💻 Code Contributions**: Fix bugs, add features, optimize performance
5. **🧪 Testing**: Add tests, improve test coverage
6. **📦 Integrations**: Add new MCP tools or SDK bindings

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose
- Git
- Basic knowledge of TypeScript/Node.js
- Understanding of web scraping concepts

### Development Setup

1. **Fork and Clone**
```bash
git clone https://github.com/YOUR-USERNAME/zero-cost-ai-scraper.git
cd zero-cost-ai-scraper
```

2. **Environment Setup**
```bash
cp .env.example .env
# Edit .env with your preferences
```

3. **Start Development Environment**
```bash
./scripts/quick-start.sh
```

4. **Verify Setup**
```bash
./scripts/health-check.sh
```

### Development Workflow

1. **Create a Feature Branch**
```bash
git checkout -b feature/your-feature-name
```

2. **Make Changes**
   - Follow existing code patterns
   - Add tests for new features
   - Update documentation as needed

3. **Test Changes**
```bash
# Run health checks
./scripts/health-check.sh

# Test specific functionality
curl -X POST http://localhost:3002/v1/scrape \
  -H 'Content-Type: application/json' \
  -d '{"url": "https://example.com", "formats": ["markdown"]}'
```

4. **Commit and Push**
```bash
git add .
git commit -m "feat: add your feature description"
git push origin feature/your-feature-name
```

5. **Create Pull Request**
   - Use the PR template
   - Include comprehensive description
   - Link relevant issues

## 📋 Contribution Guidelines

### Code Style

#### TypeScript/Node.js
- Use TypeScript for type safety
- Follow existing naming conventions
- Add JSDoc comments for public APIs
- Use async/await instead of promises where possible

```typescript
// Good
async function scrapeUrl(url: string): Promise<ScrapeResult> {
    // Implementation
}

// Avoid
function scrapeUrl(url: string): Promise<ScrapeResult> {
    return new Promise((resolve, reject) => {
        // Implementation
    });
}
```

#### Docker
- Use multi-stage builds for optimization
- Include health checks
- Use specific image tags, not `latest`
- Document environment variables

#### Documentation
- Use clear, concise language
- Include code examples
- Update relevant sections when adding features
- Use proper markdown formatting

### Testing Guidelines

#### Required Tests
- **Unit Tests**: For utility functions and core logic
- **Integration Tests**: For API endpoints
- **E2E Tests**: For complete workflows

#### Test Structure
```typescript
describe('Feature Name', () => {
    beforeEach(() => {
        // Setup
    });

    it('should handle normal case', async () => {
        // Test implementation
    });

    it('should handle error case', async () => {
        // Error handling test
    });
});
```

#### Testing Commands
```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- --testPathPattern=scraper
```

### Commit Message Format

Use conventional commits for clear history:

```
type(scope): description

[optional body]

[optional footer]
```

#### Types
- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test additions/changes
- `chore`: Maintenance tasks

#### Examples
```
feat(mcp): add similarity search tool
fix(scraper): handle timeout errors gracefully
docs(readme): update installation instructions
```

## 🏗️ Project Structure

### Key Directories

```
zero-cost-ai-scraper/
├── mcp-server/              # MCP integration layer
│   ├── src/
│   ├── package.json
│   └── README.md
├── firecrawl-build/         # Firecrawl Docker build
│   ├── Dockerfile
│   └── patches/
├── searxng-config/          # SearXNG configuration
├── scripts/                 # Automation scripts
├── examples/                # Usage examples
│   ├── python/
│   ├── nodejs/
│   ├── curl/
│   └── mcp/
├── docs/                    # Documentation
└── docker-compose.yml       # Complete stack
```

### Adding New Features

#### 1. MCP Tools
To add a new MCP tool:

1. Define the tool schema in `mcp-server/src/index.ts`
2. Implement the handler function
3. Add error handling and validation
4. Update the tool list in documentation
5. Add usage examples

#### 2. API Endpoints
To add new Firecrawl endpoints:

1. Add the endpoint in patches/local-ai-integration.patch
2. Implement the controller function
3. Add route registration
4. Update API documentation
5. Add tests

#### 3. Docker Services
To add new services:

1. Add service definition to docker-compose.yml
2. Configure networking and volumes
3. Add health checks
4. Update environment variables
5. Add to health-check.sh script

## 🔍 Code Review Process

### Review Criteria

- **Functionality**: Does it work as intended?
- **Code Quality**: Is it readable, maintainable?
- **Performance**: Any performance implications?
- **Security**: Any security concerns?
- **Documentation**: Is it properly documented?
- **Tests**: Are there adequate tests?

### Review Checklist

- [ ] Code follows project style guidelines
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] No security vulnerabilities introduced
- [ ] Performance impact is acceptable
- [ ] Changes are backwards compatible

## 🐛 Bug Reports

### Bug Report Template

```markdown
**Describe the Bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. See error

**Expected Behavior**
What you expected to happen.

**Environment**
- OS: [e.g. Ubuntu 20.04]
- Docker version:
- Browser (if applicable):

**Additional Context**
Any other context about the problem.

**Logs**
```bash
# Include relevant logs
docker-compose logs firecrawl-api
```

### Debugging Tips

1. **Check Health Status**
```bash
./scripts/health-check.sh
```

2. **View Service Logs**
```bash
docker-compose logs -f [service-name]
```

3. **Test Individual Components**
```bash
# Test Ollama
curl http://localhost:11434/api/version

# Test Qdrant
curl http://localhost:6333/health

# Test Firecrawl
curl http://localhost:3002/health
```

## ✨ Feature Requests

### Feature Request Template

```markdown
**Feature Description**
A clear description of the feature you'd like to see.

**Use Case**
Describe the problem this feature would solve.

**Proposed Solution**
How you envision the feature working.

**Alternatives Considered**
Other solutions you've thought about.

**Implementation Notes**
Any technical considerations or constraints.
```

### Feature Development Process

1. **Discussion**: Open an issue to discuss the feature
2. **Design**: Create a design document if complex
3. **Implementation**: Develop the feature
4. **Testing**: Ensure comprehensive testing
5. **Documentation**: Update all relevant docs
6. **Review**: Code review and feedback
7. **Merge**: Integration into main branch

## 📚 Documentation

### Documentation Types

1. **User Documentation**
   - Installation guides
   - Usage examples
   - API reference

2. **Developer Documentation**
   - Architecture overview
   - Contributing guide
   - Code comments

3. **Operational Documentation**
   - Deployment guides
   - Monitoring setup
   - Troubleshooting

### Writing Guidelines

- Use clear, simple language
- Include practical examples
- Keep it up-to-date with code changes
- Use proper markdown formatting
- Add diagrams where helpful

## 🎯 Community Guidelines

### Code of Conduct

We follow the [Contributor Covenant](https://www.contributor-covenant.org/) code of conduct. Please be respectful and inclusive in all interactions.

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Pull Requests**: Code contributions and reviews

### Recognition

Contributors are recognized in:
- CONTRIBUTORS.md file
- Release notes
- GitHub contributor graph
- Project documentation

## 🏷️ Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):
- `MAJOR.MINOR.PATCH`
- Major: Breaking changes
- Minor: New features (backwards compatible)
- Patch: Bug fixes

### Release Steps

1. Update version numbers
2. Update CHANGELOG.md
3. Tag release in Git
4. Build and test Docker images
5. Update documentation
6. Announce release

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project:

- **Our Code**: MIT License (MCP server, configurations, scripts)
- **Derivative Works**: AGPL v3 (modifications to Firecrawl components)

## 🙏 Recognition

We appreciate all contributors! Your efforts help make zero-cost AI accessible to everyone.

**Top Contributors:**
- [Contributor list to be maintained as project grows]

---

**Questions?** Feel free to open an issue or start a discussion. We're here to help!

**Ready to contribute?** Check out our [good first issues](https://github.com/Maheidem/zero-cost-ai-scraper/labels/good%20first%20issue) to get started!