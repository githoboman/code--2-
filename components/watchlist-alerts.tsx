"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bell,
  Plus,
  Trash2,
  Eye,
  AlertCircle,
  Settings,
  Search,
  Heart,
  Check,
  X,
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { cn } from "@/lib/utils"

// Watchlist data
const watchlistItems = [
  {
    id: 1,
    symbol: "SUI",
    name: "Sui",
    price: 2.45,
    change24h: 12.5,
    image: "/placeholder.svg?key=sui",
    targetPrice: 3.0,
    alertType: "above",
    targetDate: "2024-12-31",
    createdAt: "2024-11-01",
  },
  {
    id: 2,
    symbol: "USDC",
    name: "USDC",
    price: 1.0,
    change24h: 0.1,
    image: "/placeholder.svg?key=usdc",
    targetPrice: 0.99,
    alertType: "below",
    targetDate: "2024-12-31",
    createdAt: "2024-10-25",
  },
  {
    id: 3,
    symbol: "CETUS",
    name: "Cetus",
    price: 0.82,
    change24h: -5.2,
    image: "/placeholder.svg?key=cetus",
    targetPrice: 0.75,
    alertType: "below",
    targetDate: "2024-12-15",
    createdAt: "2024-11-05",
  },
  {
    id: 4,
    symbol: "TURBOS",
    name: "Turbos",
    price: 1.12,
    change24h: 8.3,
    image: "/placeholder.svg?key=turbos",
    targetPrice: 1.5,
    alertType: "above",
    targetDate: "2024-12-31",
    createdAt: "2024-10-30",
  },
]

// Alert rules
const alertRules = [
  {
    id: 1,
    type: "price_above",
    name: "Price Above $2.50",
    condition: "SUI > $2.50",
    enabled: true,
    frequency: "once",
    notificationMethod: "in-app",
  },
  {
    id: 2,
    type: "price_below",
    name: "Price Below $0.80",
    condition: "CETUS < $0.80",
    enabled: true,
    frequency: "daily",
    notificationMethod: "email",
  },
  {
    id: 3,
    type: "change_percent",
    name: "24h Change +15%",
    condition: "Any token +15% in 24h",
    enabled: false,
    frequency: "once",
    notificationMethod: "push",
  },
  {
    id: 4,
    type: "volume_spike",
    name: "Volume Spike",
    condition: "Volume > 2x average",
    enabled: true,
    frequency: "realtime",
    notificationMethod: "in-app",
  },
]

// Portfolio metrics
const portfolioMetrics = {
  totalWatchlisted: 50000,
  watchlistGain: 2340,
  gainPercent: 4.68,
  topPerformer: { symbol: "TURBOS", change: 8.3 },
  worstPerformer: { symbol: "CETUS", change: -5.2 },
  activeAlerts: 4,
}

export function WatchlistAlerts() {
  const [activeTab, setActiveTab] = useState("watchlist")
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddItem, setShowAddItem] = useState(false)
  const [newItemSymbol, setNewItemSymbol] = useState("")
  const [newItemPrice, setNewItemPrice] = useState("")
  const [newAlertType, setNewAlertType] = useState("above")
  const [favorites, setFavorites] = useState<number[]>([1, 3])
  const [watchlist, setWatchlist] = useState(watchlistItems)
  const [alerts, setAlerts] = useState(alertRules)

  const filteredWatchlist = watchlist.filter(
    (item) =>
      item.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddToWatchlist = () => {
    if (newItemSymbol && newItemPrice) {
      const newItem = {
        id: watchlist.length + 1,
        symbol: newItemSymbol.toUpperCase(),
        name: newItemSymbol,
        price: Number.parseFloat(newItemPrice),
        change24h: 0,
        image: "/placeholder.svg",
        targetPrice: Number.parseFloat(newItemPrice),
        alertType: newAlertType,
        targetDate: "2024-12-31",
        createdAt: new Date().toISOString().split("T")[0],
      }
      setWatchlist([...watchlist, newItem])
      setNewItemSymbol("")
      setNewItemPrice("")
      setShowAddItem(false)
    }
  }

  const handleRemoveFromWatchlist = (id: number) => {
    setWatchlist(watchlist.filter((item) => item.id !== id))
  }

  const handleToggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const handleToggleAlert = (id: number) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, enabled: !alert.enabled } : alert)))
  }

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <Card className="border rounded-lg bg-gradient-to-br from-cyan-600/10 to-blue-600/10">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Watchlist Value</p>
            <p className="text-2xl font-bold">${portfolioMetrics.totalWatchlisted.toLocaleString()}</p>
            <p className="text-xs text-green-500 mt-1">
              <ArrowUpRight className="h-3 w-3 inline mr-1" />
              +${portfolioMetrics.watchlistGain} ({portfolioMetrics.gainPercent}%)
            </p>
          </CardContent>
        </Card>

        <Card className="border rounded-lg">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Top Performer</p>
            <p className="text-lg font-bold">{portfolioMetrics.topPerformer.symbol}</p>
            <p className="text-xs text-green-500 mt-1">+{portfolioMetrics.topPerformer.change}%</p>
          </CardContent>
        </Card>

        <Card className="border rounded-lg">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Worst Performer</p>
            <p className="text-lg font-bold">{portfolioMetrics.worstPerformer.symbol}</p>
            <p className="text-xs text-red-500 mt-1">{portfolioMetrics.worstPerformer.change}%</p>
          </CardContent>
        </Card>

        <Card className="border rounded-lg bg-gradient-to-br from-amber-600/10 to-orange-600/10">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Active Alerts</p>
            <p className="text-2xl font-bold flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-500" />
              {portfolioMetrics.activeAlerts}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Monitoring</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-sm grid-cols-3 rounded-lg">
          <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          {/* WATCHLIST TAB */}
          <TabsContent value="watchlist" className="space-y-4 mt-6">
            {/* Search and Add */}
            <div className="flex gap-2 flex-col md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search watchlist..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 rounded-lg"
                />
              </div>
              <Button
                onClick={() => setShowAddItem(!showAddItem)}
                className="bg-primary text-primary-foreground rounded-lg"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add to Watchlist
              </Button>
            </div>

            {/* Add Item Form */}
            <AnimatePresence>
              {showAddItem && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Card className="border rounded-lg">
                    <CardContent className="p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                        <div>
                          <label className="text-xs text-muted-foreground">Symbol</label>
                          <Input
                            placeholder="e.g., BTC"
                            value={newItemSymbol}
                            onChange={(e) => setNewItemSymbol(e.target.value)}
                            className="mt-1 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Target Price</label>
                          <Input
                            placeholder="e.g., 50000"
                            value={newItemPrice}
                            onChange={(e) => setNewItemPrice(e.target.value)}
                            className="mt-1 rounded-lg"
                            type="number"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Alert Type</label>
                          <select
                            value={newAlertType}
                            onChange={(e) => setNewAlertType(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                          >
                            <option value="above">Price Above</option>
                            <option value="below">Price Below</option>
                          </select>
                        </div>
                        <div className="flex items-end gap-2">
                          <Button onClick={handleAddToWatchlist} size="sm" className="flex-1 rounded-lg">
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => setShowAddItem(false)}
                            variant="outline"
                            size="sm"
                            className="flex-1 rounded-lg"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Watchlist Items */}
            <div className="space-y-3">
              {filteredWatchlist.length > 0 ? (
                filteredWatchlist.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="border rounded-lg hover:border-primary/50 transition-all hover:shadow-lg">
                      <CardContent className="p-4">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          {/* Left section: Token info */}
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.symbol}
                              className="h-10 w-10 rounded-full"
                            />
                            <div>
                              <p className="font-semibold">{item.symbol}</p>
                              <p className="text-xs text-muted-foreground">{item.name}</p>
                            </div>
                          </div>

                          {/* Middle section: Price */}
                          <div className="text-center">
                            <p className="text-lg font-bold">${item.price.toFixed(2)}</p>
                            <p
                              className={cn(
                                "text-xs font-semibold flex items-center justify-center gap-1",
                                item.change24h >= 0 ? "text-green-500" : "text-red-500",
                              )}
                            >
                              {item.change24h >= 0 ? (
                                <>
                                  <ArrowUpRight className="h-3 w-3" />+{item.change24h}%
                                </>
                              ) : (
                                <>
                                  <ArrowDownLeft className="h-3 w-3" />
                                  {item.change24h}%
                                </>
                              )}
                            </p>
                          </div>

                          {/* Right section: Target and actions */}
                          <div className="flex flex-col md:flex-row md:items-center gap-2">
                            <div className="text-sm">
                              <p className="text-muted-foreground">Alert Target</p>
                              <p className="font-semibold">
                                {item.alertType === "above" ? "≥" : "≤"} ${item.targetPrice.toFixed(2)}
                              </p>
                            </div>

                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleToggleFavorite(item.id)}
                              >
                                <Heart
                                  className={cn("h-4 w-4", favorites.includes(item.id) && "fill-red-500 text-red-500")}
                                />
                              </Button>

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>Edit Alert</DropdownMenuItem>
                                  <DropdownMenuItem>View Chart</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    className="text-red-600"
                                    onClick={() => handleRemoveFromWatchlist(item.id)}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Remove
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <Card className="border rounded-lg p-8 text-center">
                  <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No items found in watchlist</p>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* ALERTS TAB */}
          <TabsContent value="alerts" className="space-y-4 mt-6">
            <div className="space-y-3">
              {alerts.map((alert, idx) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className={cn("border rounded-lg overflow-hidden", alert.enabled ? "" : "bg-muted/30")}>
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        {/* Alert info */}
                        <div className="flex-1">
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                "h-2 w-2 rounded-full mt-2",
                                alert.enabled ? "bg-green-500" : "bg-muted-foreground",
                              )}
                            />
                            <div>
                              <p className="font-semibold">{alert.name}</p>
                              <p className="text-xs text-muted-foreground font-mono">{alert.condition}</p>
                            </div>
                          </div>
                        </div>

                        {/* Alert settings */}
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="text-xs">
                            {alert.frequency}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {alert.notificationMethod}
                          </Badge>
                        </div>

                        {/* Toggle */}
                        <Button
                          variant={alert.enabled ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleToggleAlert(alert.id)}
                          className="rounded-lg"
                        >
                          {alert.enabled ? (
                            <>
                              <Zap className="h-4 w-4 mr-1" />
                              Enabled
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              Disabled
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Alert settings */}
            <Card className="border rounded-lg bg-muted/30">
              <CardHeader>
                <CardTitle className="text-sm">Alert Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <label className="text-sm">Notification Methods</label>
                  <div className="flex flex-wrap gap-2">
                    {["in-app", "email", "push", "sms"].map((method) => (
                      <Badge key={method} variant="outline" className="cursor-pointer hover:bg-primary/10">
                        {method}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button size="sm" className="w-full rounded-lg">
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* HISTORY TAB */}
          <TabsContent value="history" className="space-y-4 mt-6">
            <Card className="border rounded-lg">
              <CardHeader>
                <CardTitle className="text-sm">Alert History</CardTitle>
                <CardDescription>Recent alerts and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: "Nov 3, 2024", time: "14:23", alert: "SUI reached $2.50", status: "triggered" },
                    { date: "Nov 2, 2024", time: "09:15", alert: "CETUS fell below $0.80", status: "triggered" },
                    { date: "Nov 1, 2024", time: "16:42", alert: "Volume spike detected", status: "pending" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                      <div>
                        <p className="text-sm font-semibold">{item.alert}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.date} at {item.time}
                        </p>
                      </div>
                      <Badge className={cn(item.status === "triggered" ? "bg-green-600" : "bg-amber-600")}>
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </div>
  )
}
