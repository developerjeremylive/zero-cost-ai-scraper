#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import axios from 'axios';
import { z } from 'zod';

// Configuration
const FIRECRAWL_BASE_URL = process.env.FIRECRAWL_BASE_URL || 'http://localhost:3002';

// Schema definitions for tool parameters
const ScrapeOptionsSchema = z.object({
  formats: z.array(z.enum(['markdown', 'html', 'rawHtml', 'screenshot', 'links'])).optional(),
  onlyMainContent: z.boolean().optional(),
  includeTags: z.array(z.string()).optional(),
  excludeTags: z.array(z.string()).optional(),
  waitFor: z.number().optional(),
  timeout: z.number().optional(),
}).optional();

const ScrapeParamsSchema = z.object({
  url: z.string().url(),
  formats: z.array(z.enum(['markdown', 'html', 'rawHtml', 'screenshot', 'links'])).optional(),
  onlyMainContent: z.boolean().optional(),
  includeTags: z.array(z.string()).optional(),
  excludeTags: z.array(z.string()).optional(),
  waitFor: z.number().optional(),
  timeout: z.number().optional(),
});

const CrawlParamsSchema = z.object({
  url: z.string().url(),
  limit: z.number().optional(),
  scrapeOptions: ScrapeOptionsSchema,
});

const SearchParamsSchema = z.object({
  query: z.string(),
  limit: z.number().optional(),
  scrapeOptions: ScrapeOptionsSchema,
});

const MapParamsSchema = z.object({
  url: z.string().url(),
  search: z.string().optional(),
  limit: z.number().optional(),
  includeSubdomains: z.boolean().optional(),
});

const ExtractParamsSchema = z.object({
  urls: z.array(z.string().url()),
  prompt: z.string().optional(),
  schema: z.record(z.any()).optional(),
  allowExternalLinks: z.boolean().optional(),
  enableWebSearch: z.boolean().optional(),
  includeSubdomains: z.boolean().optional(),
});

const SimilaritySearchParamsSchema = z.object({
  query: z.string(),
  limit: z.number().optional(),
  filter: z.record(z.any()).optional(),
});

// Tool definitions
const tools: Tool[] = [
  {
    name: 'firecrawl_scrape',
    description: 'Scrape content from a single URL using the local Firecrawl instance',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', format: 'uri', description: 'The URL to scrape' },
        formats: {
          type: 'array',
          items: { type: 'string', enum: ['markdown', 'html', 'rawHtml', 'screenshot', 'links'] },
          description: 'Output formats to return'
        },
        onlyMainContent: { type: 'boolean', description: 'Only return main content' },
        includeTags: { type: 'array', items: { type: 'string' }, description: 'HTML tags to include' },
        excludeTags: { type: 'array', items: { type: 'string' }, description: 'HTML tags to exclude' },
        waitFor: { type: 'number', description: 'Wait time in milliseconds' },
        timeout: { type: 'number', description: 'Timeout in milliseconds' },
      },
      required: ['url'],
    },
  },
  {
    name: 'firecrawl_crawl',
    description: 'Crawl multiple pages from a website using the local Firecrawl instance',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', format: 'uri', description: 'The base URL to crawl' },
        limit: { type: 'number', description: 'Maximum number of pages to crawl' },
        scrapeOptions: {
          type: 'object',
          description: 'Scraping options for each page',
          properties: {
            formats: {
              type: 'array',
              items: { type: 'string', enum: ['markdown', 'html', 'rawHtml', 'screenshot', 'links'] }
            },
            onlyMainContent: { type: 'boolean' },
            includeTags: { type: 'array', items: { type: 'string' } },
            excludeTags: { type: 'array', items: { type: 'string' } },
            waitFor: { type: 'number' },
            timeout: { type: 'number' },
          }
        }
      },
      required: ['url'],
    },
  },
  {
    name: 'firecrawl_search',
    description: 'Search the web and optionally scrape results using the local Firecrawl instance',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        limit: { type: 'number', description: 'Maximum number of results' },
        scrapeOptions: {
          type: 'object',
          description: 'Scraping options for search results',
          properties: {
            formats: {
              type: 'array',
              items: { type: 'string', enum: ['markdown', 'html', 'rawHtml', 'screenshot', 'links'] }
            },
            onlyMainContent: { type: 'boolean' },
            includeTags: { type: 'array', items: { type: 'string' } },
            excludeTags: { type: 'array', items: { type: 'string' } },
            waitFor: { type: 'number' },
            timeout: { type: 'number' },
          }
        }
      },
      required: ['query'],
    },
  },
  {
    name: 'firecrawl_map',
    description: 'Map a website to discover all indexed URLs using the local Firecrawl instance',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', format: 'uri', description: 'The URL to map' },
        search: { type: 'string', description: 'Search pattern for URLs' },
        limit: { type: 'number', description: 'Maximum number of URLs to return' },
        includeSubdomains: { type: 'boolean', description: 'Include subdomains in mapping' },
      },
      required: ['url'],
    },
  },
  {
    name: 'firecrawl_extract',
    description: 'Extract structured information from web pages using LLM capabilities (uses local Ollama)',
    inputSchema: {
      type: 'object',
      properties: {
        urls: {
          type: 'array',
          items: { type: 'string' },
          description: 'Array of URLs to extract information from'
        },
        prompt: {
          type: 'string',
          description: 'Custom prompt for the LLM extraction'
        },
        schema: {
          type: 'object',
          additionalProperties: {},
          description: 'JSON schema for structured data extraction'
        },
        allowExternalLinks: {
          type: 'boolean',
          description: 'Allow extraction from external links'
        },
        enableWebSearch: {
          type: 'boolean',
          description: 'Enable web search for additional context'
        },
        includeSubdomains: {
          type: 'boolean',
          description: 'Include subdomains in extraction'
        },
      },
      required: ['urls'],
    },
  },
  {
    name: 'firecrawl_similarity_search',
    description: 'Search for similar content using vector embeddings (uses local Qdrant with Ollama embeddings)',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query to find similar content'
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results to return (default: 10)'
        },
        filter: {
          type: 'object',
          additionalProperties: {},
          description: 'Filter criteria for search results'
        },
      },
      required: ['query'],
    },
  },
];

// Create server instance
const server = new Server(
  {
    name: 'firecrawl-local',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List tools handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// Call tool handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'firecrawl_scrape': {
        const params = ScrapeParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/scrape`, {
          url: params.url,
          formats: params.formats || ['markdown'],
          onlyMainContent: params.onlyMainContent,
          includeTags: params.includeTags,
          excludeTags: params.excludeTags,
          waitFor: params.waitFor,
          timeout: params.timeout,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'firecrawl_crawl': {
        const params = CrawlParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/crawl`, {
          url: params.url,
          limit: params.limit,
          scrapeOptions: params.scrapeOptions,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'firecrawl_search': {
        const params = SearchParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/search`, {
          query: params.query,
          limit: params.limit,
          scrapeOptions: params.scrapeOptions,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'firecrawl_map': {
        const params = MapParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/map`, {
          url: params.url,
          search: params.search,
          limit: params.limit,
          includeSubdomains: params.includeSubdomains,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'firecrawl_extract': {
        const params = ExtractParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/extract`, {
          urls: params.urls,
          prompt: params.prompt,
          schema: params.schema,
          allowExternalLinks: params.allowExternalLinks,
          enableWebSearch: params.enableWebSearch,
          includeSubdomains: params.includeSubdomains,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'firecrawl_similarity_search': {
        const params = SimilaritySearchParamsSchema.parse(args);
        const response = await axios.post(`${FIRECRAWL_BASE_URL}/v1/similarity-search`, {
          query: params.query,
          limit: params.limit || 10,
          filter: params.filter,
        });

        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const axiosError = error as any;

    if (axiosError.response) {
      return {
        content: [
          {
            type: 'text',
            text: `Error calling Firecrawl API: ${axiosError.response.status} ${axiosError.response.statusText}\n${JSON.stringify(axiosError.response.data, null, 2)}`,
          },
        ],
        isError: true,
      };
    }

    return {
      content: [
        {
          type: 'text',
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Firecrawl Local MCP server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});