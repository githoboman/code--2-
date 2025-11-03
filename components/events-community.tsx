"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, MessageSquare, Heart, Zap, Plus, Flag, TrendingUp, Send, Eye } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

// Discussion threads
const discussionThreads = [
  {
    id: 1,
    title: "Best practices for DeFi security on Sui",
    author: "SecurityExpert",
    avatar: "SE",
    replies: 45,
    views: 1230,
    lastReply: "5 mins ago",
    category: "DeFi",
    trending: true,
    pinned: true,
  },
  {
    id: 2,
    title: "New tokenomics proposal discussion",
    author: "AnalystPro",
    avatar: "AP",
    replies: 32,
    views: 856,
    lastReply: "23 mins ago",
    category: "Tokenomics",
    trending: true,
    pinned: false,
  },
  {
    id: 3,
    title: "Share your validator setup experiences",
    author: "ValidatorHub",
    avatar: "VH",
    replies: 18,
    views: 432,
    lastReply: "1 hour ago",
    category: "Validators",
    trending: false,
    pinned: false,
  },
  {
    id: 4,
    title: "Building dApps on Sui - Tips & Tricks",
    author: "DevMentor",
    avatar: "DM",
    replies: 67,
    views: 2140,
    lastReply: "2 hours ago",
    category: "Development",
    trending: true,
    pinned: false,
  },
]

// Community groups
const communityGroups = [
  {
    id: 1,
    name: "Sui Developers",
    members: 12450,
    description: "Technical discussions and development support",
    icon: "👨‍💻",
    active: true,
  },
  {
    id: 2,
    name: "Trading & Analysis",
    members: 8920,
    description: "Market analysis and trading strategies",
    icon: "📊",
    active: true,
  },
  {
    id: 3,
    name: "NFT Creators",
    members: 5320,
    description: "Share NFT projects and connect with creators",
    icon: "🎨",
    active: true,
  },
  {
    id: 4,
    name: "Gaming Guild",
    members: 3450,
    description: "Gaming projects and blockchain games",
    icon: "🎮",
    active: false,
  },
]

export function EventsCommunity() {
  const [activeTab, setActiveTab] = useState("events")
  const [searchTerm, setSearchTerm] = useState("")
  const [eventFilter, setEventFilter] = useState("all")
  const [showNewEvent, setShowNewEvent] = useState(false)
  const [newThreadText, setNewThreadText] = useState("")

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-primary/20 p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              Events & Community
            </h2>
            <p className="text-sm text-muted-foreground">Connect, learn, and grow with the Sui community</p>
          </div>
          <Button className="bg-primary text-primary-foreground rounded-lg hidden md:flex">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-4 rounded-lg">
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="discussions">Discussions</TabsTrigger>
          <TabsTrigger value="groups">Groups</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          {/* EVENTS TAB - LUMA EMBED */}
          <TabsContent value="events" className="space-y-4 mt-6">
            {/* Luma Calendar Embed */}
            <div className="rounded-lg border border-primary/20 bg-gradient-to-br from-purple-600/5 to-pink-600/5 p-6">
              <h3 className="text-lg font-semibold mb-4">Sui Ecosystem Events</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Discover and register for upcoming Sui-related events, webinars, and community meetups.
              </p>

              {/* Luma Calendar Embed */}
              <div className="rounded-lg overflow-hidden bg-background/50 backdrop-blur border border-primary/10">
                <iframe
                  src="https://lu.ma/sui-ecosystem"
                  width="100%"
                  height="600"
                  frameBorder="0"
                  style={{ border: "none" }}
                  title="Sui Ecosystem Events Calendar"
                  className="rounded-lg"
                />
              </div>

              {/* Info box */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20"
              >
                <div className="flex gap-3">
                  <Calendar className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm mb-1">Real-time Event Updates</p>
                    <p className="text-xs text-muted-foreground">
                      All events are pulled live from Luma. Register directly through the calendar to secure your spot.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Alternative: Featured Events Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Featured Events</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "Sui Developer Workshop",
                    date: "Ongoing",
                    description: "Learn to build on Sui with hands-on coding sessions",
                    icon: "👨‍💻",
                  },
                  {
                    title: "Community Meetups",
                    date: "Weekly",
                    description: "Connect with Sui enthusiasts and builders worldwide",
                    icon: "🌍",
                  },
                ].map((event, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="border rounded-lg hover:border-primary/50 transition-all hover:shadow-lg">
                      <CardContent className="p-6">
                        <div className="text-3xl mb-3">{event.icon}</div>
                        <h4 className="font-semibold mb-1">{event.title}</h4>
                        <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                        <p className="text-xs font-medium text-primary mb-4">{event.date}</p>
                        <Button className="w-full bg-primary text-primary-foreground rounded-lg" size="sm">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* DISCUSSIONS TAB */}
          <TabsContent value="discussions" className="space-y-4 mt-6">
            {/* New thread input */}
            <Card className="border rounded-lg">
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold">You</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <Input
                      placeholder="Start a new discussion..."
                      value={newThreadText}
                      onChange={(e) => setNewThreadText(e.target.value)}
                      className="rounded-lg"
                    />
                    <div className="flex justify-end">
                      <Button size="sm" disabled={!newThreadText} className="rounded-lg">
                        <Send className="h-4 w-4 mr-2" />
                        Post
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Discussion threads */}
            <div className="space-y-3">
              {discussionThreads.map((thread, idx) => (
                <motion.div
                  key={thread.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card
                    className={cn(
                      "border rounded-lg hover:border-primary/50 transition-all cursor-pointer",
                      thread.pinned && "ring-2 ring-primary/20",
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        {/* Avatar */}
                        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 font-semibold text-sm">
                          {thread.avatar}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold hover:text-primary transition-colors">{thread.title}</h3>
                              <p className="text-xs text-muted-foreground">
                                by {thread.author} • {thread.lastReply}
                              </p>
                            </div>
                            <div className="flex gap-1 flex-shrink-0">
                              {thread.pinned && <Badge className="text-xs bg-blue-600">📌 Pinned</Badge>}
                              {thread.trending && (
                                <Badge className="text-xs bg-red-600">
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                  Trending
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {thread.replies} replies
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {thread.views} views
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {thread.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* GROUPS TAB */}
          <TabsContent value="groups" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {communityGroups.map((group, idx) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="border rounded-lg hover:border-primary/50 transition-all hover:shadow-lg">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="text-4xl">{group.icon}</div>
                          <Badge className={group.active ? "bg-green-600" : "bg-muted"}>
                            {group.active ? "Active" : "Inactive"}
                          </Badge>
                        </div>

                        {/* Info */}
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{group.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{group.description}</p>
                          <p className="text-xs text-muted-foreground">{group.members.toLocaleString()} members</p>
                        </div>

                        {/* Action */}
                        <Button className="w-full bg-primary text-primary-foreground rounded-lg">Join Group</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* TRENDING TAB */}
          <TabsContent value="trending" className="space-y-4 mt-6">
            <div className="space-y-3">
              {discussionThreads
                .filter((t) => t.trending)
                .map((thread, idx) => (
                  <motion.div
                    key={thread.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="border rounded-lg hover:border-primary/50 transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-red-500" />
                            <span className="text-2xl font-bold text-red-500">#{idx + 1}</span>
                          </div>
                          <Badge className="bg-red-600">Trending Now</Badge>
                        </div>
                        <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors cursor-pointer">
                          {thread.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Posted by {thread.author} • {thread.lastReply}
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <MessageSquare className="h-4 w-4" />
                            {thread.replies} replies
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Heart className="h-4 w-4" />
                            {Math.floor(thread.views / 10)} likes
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </TabsContent>
        </AnimatePresence>
      </Tabs>

      {/* Community guidelines card */}
      <Card className="border rounded-lg bg-muted/30">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Flag className="h-5 w-5 text-amber-500 flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <p className="font-semibold text-sm">Community Guidelines</p>
              <p className="text-xs text-muted-foreground">
                Keep discussions respectful, on-topic, and free from spam. Report any violations to our moderation team.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
