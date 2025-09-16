#!/usr/bin/env python3
"""
Zero-Cost AI Scraper - Python Examples
Basic web scraping with automatic embedding storage
"""

import requests
import json
from typing import Dict, List, Optional

class FirecrawlClient:
    def __init__(self, base_url: str = "http://localhost:3002", api_key: str = "fc-da632a1d74e049d9a1dcfa17a9b06e8b"):
        self.base_url = base_url
        self.headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }

    def scrape(self, url: str, formats: List[str] = None, only_main_content: bool = True) -> Dict:
        """
        Scrape a website and automatically store embeddings

        Args:
            url: Website URL to scrape
            formats: Output formats (default: ["markdown"])
            only_main_content: Extract only main content (default: True)

        Returns:
            Scraping results with metadata
        """
        if formats is None:
            formats = ["markdown"]

        payload = {
            "url": url,
            "formats": formats,
            "onlyMainContent": only_main_content
        }

        response = requests.post(
            f"{self.base_url}/v1/scrape",
            headers=self.headers,
            json=payload
        )

        return response.json()

    def extract(self, urls: List[str], prompt: str, schema: Dict) -> Dict:
        """
        Extract structured data using local AI (zero cost)

        Args:
            urls: List of URLs to process
            prompt: Extraction prompt
            schema: JSON schema for structured output

        Returns:
            Extracted structured data
        """
        payload = {
            "urls": urls,
            "prompt": prompt,
            "schema": schema
        }

        response = requests.post(
            f"{self.base_url}/v1/extract",
            headers=self.headers,
            json=payload
        )

        return response.json()

    def similarity_search(self, query: str, limit: int = 10, filter: Optional[Dict] = None) -> Dict:
        """
        Search for similar content using local vector database

        Args:
            query: Search query
            limit: Maximum number of results
            filter: Optional filters

        Returns:
            Similar documents with scores
        """
        payload = {
            "query": query,
            "limit": limit
        }

        if filter:
            payload["filter"] = filter

        response = requests.post(
            f"{self.base_url}/v1/similarity-search",
            headers=self.headers,
            json=payload
        )

        return response.json()


def main():
    """Demonstrate basic usage"""
    client = FirecrawlClient()

    print("🚀 Zero-Cost AI Scraper - Python Examples")
    print("=" * 50)

    # Example 1: Basic scraping with auto-embedding storage
    print("\n📄 Example 1: Basic Scraping")
    result = client.scrape("https://python.org/about")

    if result.get("success"):
        print(f"✅ Scraped: {result['data']['metadata']['url']}")
        print(f"📊 Content length: {len(result['data']['markdown'])} characters")
        print(f"🔍 Embeddings stored automatically")
        print(f"💰 Cost: $0.00 (local processing)")
    else:
        print(f"❌ Error: {result.get('error', 'Unknown error')}")

    # Example 2: AI extraction with local LLM
    print("\n🤖 Example 2: AI Extraction (Local LLM)")
    extract_result = client.extract(
        urls=["https://news.ycombinator.com"],
        prompt="Extract the top 3 stories with titles and scores",
        schema={
            "stories": {
                "type": "array",
                "items": {
                    "title": "string",
                    "score": "number",
                    "url": "string"
                }
            }
        }
    )

    if extract_result.get("success"):
        print("✅ Extraction completed")
        print(f"🤖 LLM Usage: {extract_result.get('llmUsage', 0)} (local = $0.00)")
        stories = extract_result["data"][0]["extract"].get("stories", [])
        for i, story in enumerate(stories[:3], 1):
            print(f"  {i}. {story.get('title', 'N/A')} (Score: {story.get('score', 'N/A')})")
    else:
        print(f"❌ Error: {extract_result.get('error', 'Unknown error')}")

    # Example 3: Semantic similarity search
    print("\n🔍 Example 3: Similarity Search")
    search_result = client.similarity_search("python programming tutorials", limit=3)

    if search_result.get("success"):
        results = search_result["data"]["results"]
        print(f"✅ Found {len(results)} similar documents")
        for i, doc in enumerate(results, 1):
            print(f"  {i}. Score: {doc['score']:.4f} - {doc['url']}")
    else:
        print(f"❌ Error: {search_result.get('error', 'Unknown error')}")

    print(f"\n💰 Total API Cost: $0.00")
    print(f"🔒 Privacy: 100% local processing")


if __name__ == "__main__":
    main()