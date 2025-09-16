#!/usr/bin/env node

/**
 * Zero-Cost AI Scraper - Node.js Examples
 * Advanced data extraction with local AI processing
 */

const axios = require('axios');

class FirecrawlClient {
    constructor(baseUrl = 'http://localhost:3002', apiKey = 'fc-da632a1d74e049d9a1dcfa17a9b06e8b') {
        this.baseUrl = baseUrl;
        this.headers = {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        };
    }

    async scrape(url, options = {}) {
        const payload = {
            url,
            formats: options.formats || ['markdown'],
            onlyMainContent: options.onlyMainContent !== false
        };

        try {
            const response = await axios.post(`${this.baseUrl}/v1/scrape`, payload, { headers: this.headers });
            return response.data;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async extract(urls, prompt, schema) {
        const payload = { urls, prompt, schema };

        try {
            const response = await axios.post(`${this.baseUrl}/v1/extract`, payload, { headers: this.headers });
            return response.data;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async crawl(url, options = {}) {
        const payload = {
            url,
            limit: options.limit || 10,
            scrapeOptions: {
                formats: options.formats || ['markdown'],
                onlyMainContent: options.onlyMainContent !== false
            }
        };

        try {
            const response = await axios.post(`${this.baseUrl}/v1/crawl`, payload, { headers: this.headers });
            return response.data;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async similaritySearch(query, limit = 10) {
        const payload = { query, limit };

        try {
            const response = await axios.post(`${this.baseUrl}/v1/similarity-search`, payload, { headers: this.headers });
            return response.data;
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

async function competitorAnalysisExample() {
    console.log('\n🔍 Example: Competitor Analysis');
    console.log('=' * 40);

    const client = new FirecrawlClient();

    // Scrape competitor websites
    const competitors = [
        'https://openai.com/pricing',
        'https://www.anthropic.com/pricing',
        'https://replicate.com/pricing'
    ];

    const pricingData = [];

    for (const url of competitors) {
        console.log(`📊 Extracting pricing from: ${url}`);

        const result = await client.extract([url],
            'Extract pricing information, plans, and key features',
            {
                company: 'string',
                plans: {
                    type: 'array',
                    items: {
                        name: 'string',
                        price: 'string',
                        features: 'array'
                    }
                }
            }
        );

        if (result.success) {
            pricingData.push(result.data[0].extract);
            console.log(`✅ Extracted data for ${result.data[0].extract.company}`);
            console.log(`💰 Cost: $0.00 (local processing)`);
        } else {
            console.log(`❌ Failed to extract from ${url}`);
        }
    }

    console.log('\n📋 Pricing Comparison:');
    pricingData.forEach((data, index) => {
        console.log(`\n${index + 1}. ${data.company}:`);
        data.plans?.forEach(plan => {
            console.log(`   • ${plan.name}: ${plan.price}`);
        });
    });

    return pricingData;
}

async function contentAggregationExample() {
    console.log('\n📚 Example: Content Aggregation');
    console.log('=' * 40);

    const client = new FirecrawlClient();

    // Crawl a documentation site
    console.log('📖 Crawling documentation...');
    const crawlResult = await client.crawl('https://docs.python.org/3/tutorial/', {
        limit: 5,
        formats: ['markdown']
    });

    if (crawlResult.success) {
        console.log(`✅ Crawled ${crawlResult.data.length} pages`);
        console.log('🔍 All content automatically embedded for search');

        // Search for specific topics
        console.log('\n🔎 Searching for "functions" in crawled content...');
        const searchResult = await client.similaritySearch('python functions tutorial', 3);

        if (searchResult.success) {
            console.log(`📊 Found ${searchResult.data.results.length} related pages:`);
            searchResult.data.results.forEach((result, index) => {
                console.log(`   ${index + 1}. Score: ${result.score.toFixed(4)} - ${result.url}`);
            });
        }
    } else {
        console.log(`❌ Crawling failed: ${crawlResult.error}`);
    }
}

async function realTimeNewsMonitoring() {
    console.log('\n📰 Example: Real-time News Monitoring');
    console.log('=' * 40);

    const client = new FirecrawlClient();

    // Monitor tech news sources
    const newsSources = [
        'https://news.ycombinator.com',
        'https://techcrunch.com',
        'https://arstechnica.com'
    ];

    const newsData = [];

    for (const source of newsSources) {
        console.log(`📰 Processing: ${source}`);

        const result = await client.extract([source],
            'Extract the top 3 news stories with titles, summaries, and publication dates',
            {
                source: 'string',
                stories: {
                    type: 'array',
                    items: {
                        title: 'string',
                        summary: 'string',
                        url: 'string',
                        date: 'string'
                    }
                }
            }
        );

        if (result.success) {
            newsData.push(result.data[0].extract);
            console.log(`✅ Extracted ${result.data[0].extract.stories?.length || 0} stories`);
        } else {
            console.log(`❌ Failed to process ${source}`);
        }
    }

    // Aggregate and display results
    console.log('\n📊 Latest Tech News:');
    newsData.forEach((data) => {
        console.log(`\n🌐 ${data.source}:`);
        data.stories?.forEach((story, index) => {
            console.log(`   ${index + 1}. ${story.title}`);
            if (story.summary) {
                console.log(`      Summary: ${story.summary.slice(0, 100)}...`);
            }
        });
    });

    return newsData;
}

async function main() {
    console.log('🚀 Zero-Cost AI Scraper - Advanced Node.js Examples');
    console.log('='.repeat(60));

    try {
        // Run examples
        await competitorAnalysisExample();
        await contentAggregationExample();
        await realTimeNewsMonitoring();

        console.log('\n' + '='.repeat(60));
        console.log('✅ All examples completed successfully!');
        console.log('💰 Total Cost: $0.00');
        console.log('🔒 100% Local Processing');
        console.log('🚀 Ready for production use!');

    } catch (error) {
        console.error('❌ Error running examples:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}