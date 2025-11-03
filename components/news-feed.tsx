"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  Clock,
  TrendingUp,
  Bookmark,
  Share2,
  MessageCircle,
  Heart,
  MoreVertical,
  Zap,
  AlertCircle,
  CheckCircle,
  Lightbulb,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

// Extended news data with categories and engagement
const newsItems = [
  {
    id: 1,
    title: "Sui Foundation Announces Q3 Grants Program - $50M Allocated",
    description:
      "The Sui Foundation is excited to announce a new grants program for Q3, allocating $50M to support developers building innovative applications on the Sui blockchain.",
    source: "Official",
    sourceType: "foundation",
    time: "2 hours ago",
    category: "Grants",
    image: "/placeholder.svg?key=sui-grant",
    likes: 234,
    comments: 45,
    shares: 89,
    readTime: "3 min read",
    featured: true,
    content: "Full article content about grants program...",
  },
  {
    id: 2,
    title: "New DeFi Protocol Launches: Advanced Liquidity Pools",
    description:
      "A groundbreaking DeFi protocol has launched on Sui with innovative liquidity pool mechanisms, offering higher yields and better capital efficiency.",
    source: "CryptoPanic",
    sourceType: "news",
    time: "4 hours ago",
    category: "DeFi",
    image: "/placeholder.svg?key=defi-launch",
    likes: 567,
    comments: 123,
    shares: 234,
    readTime: "5 min read",
    featured: false,
    content: "Full article content about DeFi protocol...",
  },
  {
    id: 3,
    title: "Sui Developer Community Reaches 100K Members Milestone",
    description:
      "The Sui developer community has grown exponentially, reaching 100,000 registered members on official platforms with over 5,000 active projects in development.",
    source: "Twitter",
    sourceType: "social",
    time: "6 hours ago",
    category: "Community",
    image: "/placeholder.svg?key=community",
    likes: 892,
    comments: 201,
    shares: 445,
    readTime: "4 min read",
    featured: true,
    content: "Full article content about community growth...",
  },
  {
    id: 4,
    title: "Mainnet Upgrade v1.15.0 Rolling Out - Key Improvements",
    description:
      "The Sui team has released mainnet upgrade v1.15.0 with significant performance improvements, reduced gas fees, and enhanced validator capabilities.",
    source: "Official",
    sourceType: "foundation",
    time: "8 hours ago",
    category: "Technical",
    image: "/placeholder.svg?key=upgrade",
    likes: 445,
    comments: 89,
    shares: 167,
    readTime: "6 min read",
    featured: false,
    content: "Full article content about mainnet upgrade...",
  },
  {
    id: 5,
    title: "NFT Platform Integrates Sui: New Use Cases Emerge",
    description:
      "A major NFT platform has integrated Sui blockchain, enabling creators to mint and trade digital assets with minimal fees and instant settlement.",
    source: "Crypto News",
    sourceType: "news",
    time: "10 hours ago",
    category: "NFT",
    image: "/placeholder.svg?key=nft",
    likes: 334,
    comments: 67,
    shares: 134,
    readTime: "4 min read",
    featured: false,
    content: "Full article content about NFT integration...",
  },
  {
    id: 6,
    title: "Security Audit Complete: Sui Contracts 100% Verified",
    description:
      "All smart contracts in the Sui ecosystem have completed comprehensive security audits with 100% verification rate, ensuring user safety.",
    source: "Official",
    sourceType: "foundation",
    time: "12 hours ago",
    category: "Security",
    image: "/placeholder.svg?key=security",
    likes: 612,
    comments: 156,
    shares: 289,
    readTime: "5 min read",
    featured: false,
    content: "Full article content about security audit...",
  },
]

interface NewsItem {
  id: number
  title: string
  description: string
  source: string
  sourceType: string
  time: string
  category: string
  image: string
  likes: number
  comments: number
  shares: number
  readTime: string
  featured: boolean
  content: string
}

function NewsCard({
  article,
  onBookmark,
  isBookmarked,
}: { article: NewsItem; onBookmark: (id: number) => void; isBookmarked: boolean }) {
  const [likes, setLikes] = useState(article.likes)
  const [isLiked, setIsLiked] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const sourceIcon = {
    foundation: <CheckCircle className="h-4 w-4 text-blue-500" />,
    news: <AlertCircle className="h-4 w-4 text-amber-500" />,
    social: <TrendingUp className="h-4 w-4 text-cyan-500" />,
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={cn(
          "border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg",
          article.featured && "ring-2 ring-primary/20",
        )}
      >
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden bg-muted">
            <img
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform"
            />
            {article.featured && (
              <div className="absolute top-2 left-2">
                <Badge className="bg-primary text-primary-foreground">Featured</Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col">
            <CardContent className="p-4 flex-1 space-y-3">
              <div className="space-y-2">
                {/* Category and source */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="text-xs">
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    {sourceIcon[article.sourceType as keyof typeof sourceIcon]}
                    <span>{article.source}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-base line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-2">{article.description}</p>
              </div>

              {/* Meta info */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{article.time}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
            </CardContent>

            {/* Footer with actions */}
            <div className="border-t px-4 py-3 flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Heart className={cn("h-4 w-4", isLiked && "fill-red-500 text-red-500")} onClick={handleLike} />
                  <span>{likes}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <MessageCircle className="h-4 w-4" />
                  <span>{article.comments}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span>{article.shares}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => onBookmark(article.id)} className="h-8 w-8 p-0">
                  <Bookmark className={cn("h-4 w-4", isBookmarked && "fill-primary text-primary")} />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Read Full Article</DropdownMenuItem>
                    <DropdownMenuItem>Share</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Report</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function NewsFeed() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [activeTab, setActiveTab] = useState("feed")
  const [bookmarks, setBookmarks] = useState<number[]>([])
  const [sortBy, setSortBy] = useState<"latest" | "trending" | "oldest">("latest")

  const categories = ["all", "Grants", "DeFi", "Community", "Technical", "NFT", "Security"]

  const filteredNews = newsItems
    .filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === "trending") return b.likes + b.comments + b.shares - (a.likes + a.comments + a.shares)
      if (sortBy === "oldest") return 1
      return -1
    })

  const bookmarkedNews = filteredNews.filter((item) => bookmarks.includes(item.id))
  const featuredNews = filteredNews.filter((item) => item.featured)

  const handleBookmark = (id: number) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Sui News Feed</h2>
            <p className="text-sm text-muted-foreground">Stay updated with latest ecosystem news</p>
          </div>
          <Button className="bg-primary text-primary-foreground rounded-lg">
            <Zap className="h-4 w-4 mr-2" />
            Latest Updates
          </Button>
        </div>

        {/* Search and filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 rounded-lg"
            />
          </div>

          {/* Category filters */}
          <ScrollArea className="w-full">
            <div className="flex gap-2 pb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80",
                  )}
                >
                  {cat === "all" ? "All News" : cat}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="feed" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-sm grid-cols-3 rounded-lg">
          <TabsTrigger value="feed">Feed</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="bookmarks">Saved ({bookmarks.length})</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          {/* FEED TAB */}
          <TabsContent value="feed" className="space-y-4 mt-6">
            {/* Sort options */}
            <div className="flex items-center justify-between px-4 py-2 bg-muted/30 rounded-lg">
              <span className="text-sm text-muted-foreground">{filteredNews.length} articles found</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                    <Filter className="h-4 w-4 mr-2" />
                    Sort: {sortBy}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setSortBy("latest")}>Latest</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("trending")}>Trending</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("oldest")}>Oldest</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* News list */}
            <div className="space-y-4">
              {filteredNews.map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  onBookmark={handleBookmark}
                  isBookmarked={bookmarks.includes(article.id)}
                />
              ))}
            </div>

            {filteredNews.length === 0 && (
              <Card className="border rounded-lg p-8 text-center">
                <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No articles found matching your criteria</p>
              </Card>
            )}
          </TabsContent>

          {/* FEATURED TAB */}
          <TabsContent value="featured" className="space-y-4 mt-6">
            {featuredNews.length > 0 ? (
              <div className="space-y-4">
                {featuredNews.map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    onBookmark={handleBookmark}
                    isBookmarked={bookmarks.includes(article.id)}
                  />
                ))}
              </div>
            ) : (
              <Card className="border rounded-lg p-8 text-center">
                <Lightbulb className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No featured articles available</p>
              </Card>
            )}
          </TabsContent>

          {/* BOOKMARKS TAB */}
          <TabsContent value="bookmarks" className="space-y-4 mt-6">
            {bookmarkedNews.length > 0 ? (
              <div className="space-y-4">
                {bookmarkedNews.map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    onBookmark={handleBookmark}
                    isBookmarked={bookmarks.includes(article.id)}
                  />
                ))}
              </div>
            ) : (
              <Card className="border rounded-lg p-8 text-center">
                <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No saved articles yet. Bookmark articles to read later.</p>
              </Card>
            )}
          </TabsContent>
        </AnimatePresence>
      </Tabs>

      {/* Content management sidebar */}
      <Card className="border rounded-lg bg-muted/30 p-4">
        <div className="space-y-3">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            Content Tips
          </h3>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>Use category filters to focus on topics of interest</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>Bookmark important articles for quick reference</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>Sort by trending to see community favorites</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  )
}
