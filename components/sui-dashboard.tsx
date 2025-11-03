"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Home,
  BarChart3,
  Newspaper,
  Flame,
  Bell,
  Settings,
  Menu,
  X,
  Users,
  Calendar,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { WavyBackground } from "@/components/ui/wavy-background"
import { MarketsPage } from "./markets-page"
import { NewsFeed } from "./news-feed"
import { GamificationSystem } from "./gamification-system"
import { WatchlistAlerts } from "./watchlist-alerts"
import { EventsCommunity } from "./events-community"

// Sample market data
const marketTokens = [
  {
    name: "Sui",
    symbol: "SUI",
    price: "$2.45",
    change: 12.5,
    volume: "$456.8M",
    image: "/sui-token.jpg",
  },
  {
    name: "USDC",
    symbol: "USDC",
    price: "$1.00",
    change: 0.1,
    volume: "$789.2M",
    image: "/usdc-stablecoin.jpg",
  },
  {
    name: "Cetus",
    symbol: "CETUS",
    price: "$0.82",
    change: -5.2,
    volume: "$123.4M",
    image: "/cetus-dex.jpg",
  },
  {
    name: "Turbos",
    symbol: "TURBOS",
    price: "$1.12",
    change: 8.3,
    volume: "$234.5M",
    image: "/turbos-protocol.jpg",
  },
]

// Sample news data
const newsItems = [
  {
    title: "Sui Foundation Announces Q2 Grants",
    source: "Official",
    time: "2 hours ago",
    category: "Grants",
    image: "/foundation-news.jpg",
  },
  {
    title: "New DeFi Protocol Launches on Sui",
    source: "CryptoPanic",
    time: "4 hours ago",
    category: "DeFi",
    image: "/defi-launch.jpg",
  },
  {
    title: "Sui Developer Community Reaches 50K",
    source: "Twitter",
    time: "6 hours ago",
    category: "Community",
    image: "/community-milestone.jpg",
  },
]

// Sample user streak data
const streakData = {
  currentStreak: 7,
  longestStreak: 32,
  totalPoints: 2450,
  level: 5,
}

// Sidebar navigation items
const sidebarItems = [
  { title: "Home", icon: <Home className="h-5 w-5" />, active: true },
  { title: "Markets", icon: <BarChart3 className="h-5 w-5" /> },
  { title: "News", icon: <Newspaper className="h-5 w-5" /> },
  { title: "Watchlist", icon: <Flame className="h-5 w-5" /> },
  { title: "Events", icon: <Calendar className="h-5 w-5" /> },
  { title: "Community", icon: <Users className="h-5 w-5" /> },
]

export function SuiDashboard() {
  const [activeTab, setActiveTab] = useState("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState(3)

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <WavyBackground
        colors={["#6d28d9", "#ec4899", "#8b5cf6", "#a855f7", "#d946ef"]}
        waveWidth={60}
        blur={10}
        speed="slow"
        waveOpacity={0.15}
        containerClassName="fixed inset-0 pointer-events-none"
        className="hidden"
      />

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-background/80 backdrop-blur-xl border-r border-border transition-transform duration-300 md:z-30 md:translate-x-0",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                Ξ
              </div>
              <div>
                <h2 className="font-bold text-lg tracking-tight">Sui Swap</h2>
                <p className="text-xs text-muted-foreground">DEX Ecosystem</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-3 py-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.title}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    item.active
                      ? "bg-primary/15 text-primary shadow-md"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </ScrollArea>

          {/* User section */}
          <div className="border-t border-border p-4 space-y-3">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-muted/50 transition-colors">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-muted/30">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate">Trader</p>
                <p className="text-xs text-muted-foreground truncate">Lv. 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:ml-64 transition-all duration-300">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/50 backdrop-blur-2xl px-4 md:px-6">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="flex-1">
            <h1 className="text-base font-semibold tracking-tight">Sui Ecosystem Dashboard</h1>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative rounded-xl">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs text-white font-semibold">
                  {notifications}
                </span>
              )}
            </Button>
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage src="/placeholder.svg?height=32&width=32" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-6 rounded-xl bg-muted/50 p-1 border border-border">
              <TabsTrigger
                value="home"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                Home
              </TabsTrigger>
              <TabsTrigger
                value="markets"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                Markets
              </TabsTrigger>
              <TabsTrigger
                value="news"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                News
              </TabsTrigger>
              <TabsTrigger
                value="watchlist"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                Watch
              </TabsTrigger>
              <TabsTrigger
                value="events"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                Events
              </TabsTrigger>
              <TabsTrigger
                value="streaks"
                className="rounded-lg data-[state=active]:bg-primary/20 data-[state=active]:text-primary"
              >
                Streaks
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {/* HOME TAB */}
                <TabsContent value="home" className="space-y-6 mt-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/40 via-pink-600/30 to-purple-900/40 backdrop-blur border border-purple-500/20 p-8 text-white"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div className="space-y-4 flex-1">
                        <Badge className="w-fit bg-purple-500/30 text-purple-100 hover:bg-purple-500/40 border border-purple-500/50 rounded-full">
                          ✨ Web3 Ecosystem
                        </Badge>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Sui Swap Dashboard</h2>
                        <p className="text-purple-100/80 max-w-2xl text-lg">
                          Trade, earn, and explore the Sui ecosystem with real-time market data and community insights.
                        </p>
                        <div className="flex gap-3 pt-2">
                          <Button className="bg-white text-purple-600 hover:bg-purple-50 rounded-xl font-semibold px-6 shadow-lg">
                            Connect Wallet
                          </Button>
                          <Button
                            variant="outline"
                            className="border-purple-400/50 text-white hover:bg-white/10 rounded-xl bg-transparent"
                          >
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { label: "24h Volume", value: "$2.4B", change: "+12.5%", positive: true },
                      { label: "Total TVL", value: "$4.8B", change: "+8.2%", positive: true },
                      { label: "Active Users", value: "125K", change: "+23.1%", positive: true },
                    ].map((stat, idx) => (
                      <motion.div key={idx} whileHover={{ scale: 1.02 }}>
                        <Card className="border border-border bg-card/50 backdrop-blur rounded-2xl overflow-hidden hover:border-purple-500/30 transition-colors">
                          <CardContent className="p-6 space-y-2">
                            <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                            <div className="flex items-end justify-between">
                              <p className="text-3xl font-bold">{stat.value}</p>
                              <div
                                className={cn(
                                  "text-sm font-semibold flex items-center gap-1",
                                  stat.positive ? "text-green-400" : "text-red-400",
                                )}
                              >
                                {stat.positive ? (
                                  <ArrowUpRight className="h-4 w-4" />
                                ) : (
                                  <ArrowDownLeft className="h-4 w-4" />
                                )}
                                {stat.change}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  {/* Top tokens section */}
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold tracking-tight">Top Tokens</h2>
                      <Button variant="ghost" className="rounded-xl text-sm">
                        View All
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {marketTokens.map((token) => (
                        <motion.div key={token.symbol} whileHover={{ scale: 1.02 }}>
                          <Card className="border border-border bg-card/50 backdrop-blur rounded-2xl hover:border-purple-500/30 transition-colors cursor-pointer group">
                            <CardContent className="p-4 space-y-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={token.image || "/placeholder.svg"}
                                  alt={token.name}
                                  className="h-10 w-10 rounded-full"
                                />
                                <div className="flex-1">
                                  <p className="font-semibold text-sm">{token.symbol}</p>
                                  <p className="text-xs text-muted-foreground">{token.name}</p>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="text-2xl font-bold">{token.price}</p>
                                <div className="flex items-center justify-between">
                                  <span
                                    className={cn(
                                      "text-sm font-semibold",
                                      token.change >= 0 ? "text-green-400" : "text-red-400",
                                    )}
                                  >
                                    {token.change >= 0 ? "+" : ""}
                                    {token.change}%
                                  </span>
                                  <p className="text-xs text-muted-foreground">Vol: {token.volume}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  {/* Latest news section */}
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold tracking-tight">Latest News</h2>
                      <Button variant="ghost" className="rounded-xl text-sm">
                        View All
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {newsItems.map((item, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.01 }}
                          className="rounded-2xl border border-border bg-card/50 backdrop-blur p-4 hover:border-purple-500/30 transition-colors cursor-pointer"
                        >
                          <div className="flex gap-4">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="h-14 w-14 rounded-xl object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                                <Badge variant="secondary" className="text-xs rounded-lg flex-shrink-0">
                                  {item.category}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {item.source} • {item.time}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>
                </TabsContent>

                {/* MARKETS TAB */}
                <TabsContent value="markets" className="space-y-6 mt-6">
                  <MarketsPage />
                </TabsContent>

                {/* NEWS TAB */}
                <TabsContent value="news" className="space-y-6 mt-6">
                  <NewsFeed />
                </TabsContent>

                {/* WATCHLIST TAB */}
                <TabsContent value="watchlist" className="space-y-6 mt-6">
                  <WatchlistAlerts />
                </TabsContent>

                {/* EVENTS TAB */}
                <TabsContent value="events" className="space-y-6 mt-6">
                  <EventsCommunity />
                </TabsContent>

                {/* STREAKS TAB */}
                <TabsContent value="streaks" className="space-y-6 mt-6">
                  <GamificationSystem />
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
