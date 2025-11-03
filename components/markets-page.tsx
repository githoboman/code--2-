"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Search, ArrowUpRight, ArrowDownLeft, Zap, Heart, MoreVertical, Filter, TrendingUp, Flame } from "lucide-react"
import { fetchTopPerformingTokens } from "@/app/actions/tokens"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface MarketToken {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_percentage_24h: number
  changeHour: number
  marketCapFormatted: string
  volumeFormatted: string
  high_24h: number
  low_24h: number
  image: string
  isMostBought: boolean
}

function TokenCard({ token, onFavorite }: { token: MarketToken; onFavorite: (id: string) => void }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const cardRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [])

  const handleFavorite = () => {
    setIsFavorite(!isFavorite)
    onFavorite(token.id)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeIn" }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="border rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
        <CardContent className="p-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img src={token.image || "/placeholder.svg"} alt={token.symbol} className="h-10 w-10 rounded-full" />
                <div>
                  <p className="font-semibold">{token.symbol}</p>
                  <p className="text-xs text-muted-foreground">{token.name}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFavorite}>
                  <Heart
                    className={cn("h-4 w-4", isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground")}
                  />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Chart</DropdownMenuItem>
                    <DropdownMenuItem>Add to Watchlist</DropdownMenuItem>
                    <DropdownMenuItem>Set Alert</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-2xl font-bold">${token.current_price.toFixed(2)}</p>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "text-sm font-semibold flex items-center gap-1",
                    token.price_change_percentage_24h >= 0 ? "text-green-500" : "text-red-500",
                  )}
                >
                  {token.price_change_percentage_24h >= 0 ? (
                    <>
                      <ArrowUpRight className="h-4 w-4" />+{token.price_change_percentage_24h}%
                    </>
                  ) : (
                    <>
                      <ArrowDownLeft className="h-4 w-4" />
                      {token.price_change_percentage_24h}%
                    </>
                  )}
                </span>
                <span className="text-xs text-muted-foreground">24h</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold flex items-center gap-1 text-blue-500">
                  +{token.changeHour}%
                </span>
                <span className="text-xs text-muted-foreground">1h</span>
              </div>
            </div>

            <div className="flex gap-2">
              {/* Placeholder for category badge */}
              {/* <Badge className="w-fit text-xs">{token.category}</Badge> */}
              {token.isMostBought && (
                <Badge variant="secondary" className="w-fit text-xs flex items-center gap-1">
                  <Flame className="h-3 w-3" />
                  Hot
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function MarketsPage() {
  const [tokens, setTokens] = useState<MarketToken[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid")
  const [categoryFilter, setCategoryFilter] = useState<"all-tokens" | "most-bought">("all-tokens")
  const [sortBy, setSortBy] = useState<"price" | "change24h" | "changeHour" | "volume">("changeHour")
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    const loadTokens = async () => {
      setIsLoading(true)
      const data = await fetchTopPerformingTokens()
      setTokens(data)
      setIsLoading(false)
    }
    loadTokens()
  }, [])

  const suiToken = tokens[0]
  const allTokens = tokens.slice(1)
  const mostBoughtTokens = allTokens.filter((t) => t.isMostBought).sort((a, b) => b.changeHour - a.changeHour)

  const filteredTokens = (() => {
    const tokenList = categoryFilter === "most-bought" ? mostBoughtTokens : allTokens

    return tokenList
      .filter((token) => {
        const matchesSearch =
          token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
          token.name.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSearch
      })
      .sort((a, b) => {
        if (sortBy === "price") return b.current_price - a.current_price
        if (sortBy === "change24h") return b.price_change_percentage_24h - a.price_change_percentage_24h
        if (sortBy === "changeHour") return b.changeHour - a.changeHour
        return b.volumeFormatted.localeCompare(a.volumeFormatted)
      })
  })()

  const handleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading top performing tokens...</p>
        </div>
      </div>
    )
  }

  if (!suiToken) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">No token data available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* SUI Live Price Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeIn" }}
        className="space-y-2"
      >
        <h2 className="text-xl font-bold">Sui Live Price</h2>
        <Card className="border rounded-lg bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <h3 className="text-4xl font-bold text-white">${suiToken.current_price.toFixed(2)}</h3>
                <p className="text-base text-white/70">Sui Blockchain Token</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-xs text-white/60 mb-1">24h Change</p>
                  <p
                    className={cn(
                      "text-lg font-bold flex items-center justify-center gap-1",
                      suiToken.price_change_percentage_24h >= 0 ? "text-green-400" : "text-red-400",
                    )}
                  >
                    {suiToken.price_change_percentage_24h >= 0 ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownLeft className="h-4 w-4" />
                    )}
                    {suiToken.price_change_percentage_24h.toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60 mb-1">1h Change</p>
                  <p className="text-lg font-bold text-blue-400 flex items-center justify-center gap-1">
                    <TrendingUp className="h-4 w-4" />+{suiToken.changeHour.toFixed(1)}%
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <div>
                  <p className="text-xs text-white/60">Market Cap</p>
                  <p className="text-sm font-semibold">{suiToken.marketCapFormatted}</p>
                </div>
                <div>
                  <p className="text-xs text-white/60">24h Volume</p>
                  <p className="text-sm font-semibold">{suiToken.volumeFormatted}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Top 10 Best Performers (24h)</h2>
            <p className="text-sm text-muted-foreground">Real-time token performance from CoinGecko</p>
          </div>
          <Button className="bg-primary text-primary-foreground rounded-lg">
            <Zap className="h-4 w-4 mr-2" />
            Live Updates
          </Button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={categoryFilter === "all-tokens" ? "default" : "outline"}
              onClick={() => setCategoryFilter("all-tokens")}
              className="rounded-lg"
            >
              All Tokens ({allTokens.length})
            </Button>
            <Button
              variant={categoryFilter === "most-bought" ? "default" : "outline"}
              onClick={() => setCategoryFilter("most-bought")}
              className="rounded-lg"
            >
              Most Bought ({mostBoughtTokens.length})
            </Button>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tokens..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 rounded-lg"
              />
            </div>

            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-lg bg-transparent">
                    <Filter className="h-4 w-4 mr-2" />
                    Sort By
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setSortBy("changeHour")}>1h Change</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("change24h")}>24h Change</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("price")}>Price</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("volume")}>Volume</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-none rounded-l"
                  onClick={() => setViewMode("grid")}
                >
                  <div className="h-4 w-4 grid grid-cols-2 gap-1">
                    <div className="bg-current" />
                    <div className="bg-current" />
                    <div className="bg-current" />
                    <div className="bg-current" />
                  </div>
                </Button>
                <Button
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-none rounded-r"
                  onClick={() => setViewMode("table")}
                >
                  <div className="h-4 w-4 flex flex-col justify-center gap-1">
                    <div className="h-px bg-current w-full" />
                    <div className="h-px bg-current w-full" />
                    <div className="h-px bg-current w-full" />
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tokens Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTokens.map((token) => (
            <TokenCard key={token.id} token={token} onFavorite={handleFavorite} />
          ))}
        </div>
      ) : (
        <Card className="border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="p-4 text-left font-semibold">Token</th>
                  <th className="p-4 text-right font-semibold">Price</th>
                  <th className="p-4 text-right font-semibold">1h Change</th>
                  <th className="p-4 text-right font-semibold">24h Change</th>
                  <th className="p-4 text-right font-semibold">Volume</th>
                </tr>
              </thead>
              <tbody>
                {filteredTokens.map((token, index) => (
                  <motion.tr
                    key={token.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: "easeIn", delay: index * 0.05 }}
                    whileHover={{ backgroundColor: "var(--muted)" }}
                    className="border-b"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={token.image || "/placeholder.svg"}
                          alt={token.symbol}
                          className="h-8 w-8 rounded-full"
                        />
                        <div>
                          <p className="font-semibold">{token.symbol}</p>
                          <p className="text-xs text-muted-foreground">{token.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right font-semibold">${token.current_price.toFixed(2)}</td>
                    <td className="p-4 text-right">
                      <span className="text-blue-500 font-semibold">+{token.changeHour.toFixed(1)}%</span>
                    </td>
                    <td className="p-4 text-right">
                      <span
                        className={cn(
                          "font-semibold",
                          token.price_change_percentage_24h >= 0 ? "text-green-500" : "text-red-500",
                        )}
                      >
                        {token.price_change_percentage_24h >= 0 ? "+" : ""}
                        {token.price_change_percentage_24h.toFixed(1)}%
                      </span>
                    </td>
                    <td className="p-4 text-right text-sm">{token.volumeFormatted}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {filteredTokens.length === 0 && (
        <Card className="border rounded-lg p-8 text-center">
          <p className="text-muted-foreground">No tokens found matching your criteria</p>
        </Card>
      )}
    </div>
  )
}
