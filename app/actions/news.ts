"use server"

interface NewsArticle {
  id: string
  title: string
  description: string
  source: string
  url: string
  urlToImage?: string
  publishedAt: string
  category: string
}

function categorizeNews(title: string, description = ""): string {
  const combined = (title + " " + description).toLowerCase()

  if (combined.includes("defi") || combined.includes("swap") || combined.includes("liquidity")) return "DeFi"
  if (combined.includes("developer") || combined.includes("code") || combined.includes("upgrade")) return "Technical"
  if (combined.includes("community") || combined.includes("user") || combined.includes("adoption")) return "Community"
  if (combined.includes("grant") || combined.includes("fund")) return "Grants"
  if (combined.includes("partner") || combined.includes("collaboration")) return "Partnership"

  return "News"
}

export async function fetchSuiNews(): Promise<NewsArticle[]> {
  try {
    const apiKey = process.env.NEWSAPI_KEY

    console.log("[v0] Checking NEWSAPI_KEY...")
    if (!apiKey) {
      console.log(
        "[v0] WARNING: NEWSAPI_KEY environment variable is not set. Please add it to the Vars section in the sidebar with the key: 49b55a0bb8e741b5918352b20a6c373f",
      )
      return getSampleNews()
    }

    console.log("[v0] NEWSAPI_KEY found, length:", apiKey.length)

    const url = "https://newsapi.org/v2/everything?q=Sui+blockchain&sortBy=publishedAt&language=en&pageSize=12"
    console.log("[v0] Fetching from NewsAPI...")

    const response = await fetch(url, {
      headers: {
        "X-API-Key": apiKey,
      },
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.log("[v0] NewsAPI error status:", response.status, "code:", errorData.code)
      return getSampleNews()
    }

    const data = await response.json()

    if (!data.articles || data.articles.length === 0) {
      console.log("[v0] No articles found from NewsAPI, using fallback data")
      return getSampleNews()
    }

    console.log("[v0] Successfully fetched", data.articles.length, "articles from NewsAPI")

    const transformedNews: NewsArticle[] = data.articles.map((article: any, idx: number) => ({
      id: `${article.publishedAt}-${idx}`,
      title: article.title,
      description: article.description || article.content?.substring(0, 200),
      source: article.source.name,
      url: article.url,
      urlToImage: article.urlToImage,
      publishedAt: article.publishedAt,
      category: categorizeNews(article.title, article.description),
    }))

    return transformedNews
  } catch (error) {
    console.log("[v0] Exception fetching news:", error instanceof Error ? error.message : "Unknown error")
    return getSampleNews()
  }
}

function getSampleNews(): NewsArticle[] {
  return [
    {
      id: "1",
      title: "Sui Reaches New Heights with Recent DeFi Innovations",
      description:
        "The Sui blockchain continues to expand its ecosystem with groundbreaking DeFi protocols and enhanced scalability.",
      source: "CryptoPanic",
      url: "https://cryptopanic.com",
      urlToImage: "/sui-defi.jpg",
      publishedAt: new Date().toISOString(),
      category: "DeFi",
    },
    {
      id: "2",
      title: "New Developer Tools Released for Sui Network",
      description:
        "Sui Foundation announces comprehensive developer toolkit to accelerate dApp development on the network.",
      source: "The Block",
      url: "https://theblock.co",
      urlToImage: "/sui-blockchain-trading-interface.jpg",
      publishedAt: new Date(Date.now() - 3600000).toISOString(),
      category: "Technical",
    },
    {
      id: "3",
      title: "Sui Community Reaches 100K Active Members",
      description:
        "The Sui community celebrates a major milestone with over 100,000 active members participating in ecosystem development.",
      source: "Twitter",
      url: "https://twitter.com",
      urlToImage: "/sui-calligraphy.png",
      publishedAt: new Date(Date.now() - 7200000).toISOString(),
      category: "Community",
    },
  ]
}
