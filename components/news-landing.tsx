"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react"
import { cn } from "@/lib/utils"
import { fetchSuiNews } from "@/app/actions/news"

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

export function NewsLanding() {
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        const news = await fetchSuiNews()
        setNewsArticles(news)
      } catch (error) {
        console.error("[v0] Failed to load news:", error)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [])

  const filteredNews =
    selectedCategory === "all" ? newsArticles : newsArticles.filter((n) => n.category === selectedCategory)

  const categories = ["all", "DeFi", "Technical", "Community", "Grants", "Partnership"]

  return (
    <div className="space-y-8">
      {/* Hero Section with Container Scroll */}
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Latest Sui
              <br />
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Ecosystem News
              </span>
            </h1>
          </>
        }
      >
        <img
          src="/sui-blockchain-trading-interface.jpg"
          alt="Sui News Feed"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top shadow-2xl"
          draggable={false}
        />
      </ContainerScroll>

      {/* News Feed Section */}
      <div className="space-y-6">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80",
              )}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* News Articles Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin h-8 w-8 text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNews.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur overflow-hidden hover:border-purple-500/50 transition-all hover:shadow-lg h-full flex flex-col">
                  {/* Image */}
                  {article.urlToImage && (
                    <img
                      src={article.urlToImage || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/sui-calligraphy.png"
                      }}
                    />
                  )}

                  <CardContent className="p-4 flex-1 flex flex-col">
                    {/* Category Badge */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <Badge variant="secondary" className="rounded-lg text-xs">
                        {article.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatDate(article.publishedAt)}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold text-sm line-clamp-3 mb-2 leading-snug">{article.title}</h3>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-4 flex-grow">{article.description}</p>

                    {/* Source */}
                    <p className="text-xs text-muted-foreground mb-4 font-medium">{article.source}</p>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-lg flex-1">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-lg flex-1">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 px-2 rounded-lg flex-1">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 px-2 rounded-lg flex-1"
                        onClick={() => window.open(article.url, "_blank")}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`

  return date.toLocaleDateString()
}
