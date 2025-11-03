"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users,
  FileText,
  Globe,
  Eye,
  Edit2,
  Search,
  CheckCircle,
  AlertCircle,
  Shield,
  MoreVertical,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

// Admin dashboard data
const adminStats = {
  totalUsers: 125432,
  activeToday: 42380,
  newsArticles: 1284,
  pendingApprovals: 12,
  systemStatus: "operational",
  regions: [
    { name: "North America", users: 54200, activePercent: 35 },
    { name: "Europe", users: 38900, activePercent: 28 },
    { name: "Asia Pacific", users: 22100, activePercent: 18 },
    { name: "South America", users: 7800, activePercent: 12 },
    { name: "Africa", users: 2432, activePercent: 7 },
  ],
}

// Content moderation data
const pendingContent = [
  {
    id: 1,
    type: "article",
    title: "New DeFi Protocol Review",
    author: "user_123",
    region: "North America",
    submittedAt: "2 hours ago",
    status: "pending",
    priority: "high",
  },
  {
    id: 2,
    type: "comment",
    title: "Community Discussion on Sui Updates",
    author: "user_456",
    region: "Europe",
    submittedAt: "4 hours ago",
    status: "pending",
    priority: "medium",
  },
  {
    id: 3,
    type: "image",
    title: "Token Analysis Chart",
    author: "user_789",
    region: "Asia Pacific",
    submittedAt: "6 hours ago",
    status: "pending",
    priority: "low",
  },
]

// User management data
const registeredUsers = [
  {
    id: 1,
    username: "CryptoKing",
    email: "user1@example.com",
    region: "North America",
    joinDate: "2024-10-01",
    status: "active",
    level: 28,
    streakDays: 156,
  },
  {
    id: 2,
    username: "BlockchainBabe",
    email: "user2@example.com",
    region: "Europe",
    joinDate: "2024-09-15",
    status: "active",
    level: 25,
    streakDays: 142,
  },
  {
    id: 3,
    username: "Web3Warrior",
    email: "user3@example.com",
    region: "Asia Pacific",
    joinDate: "2024-08-20",
    status: "active",
    level: 24,
    streakDays: 138,
  },
]

// Regional settings
const regionSettings = [
  { region: "North America", contentFilter: "enabled", ageRestriction: "18+", language: "English" },
  { region: "Europe", contentFilter: "enabled", ageRestriction: "21+", language: "Multi" },
  { region: "Asia Pacific", contentFilter: "custom", ageRestriction: "18+", language: "Multi" },
]

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [approvalStatusFilter, setApprovalStatusFilter] = useState("all")

  const filteredContent = pendingContent.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = selectedRegion === "all" || item.region === selectedRegion
    const matchesStatus = approvalStatusFilter === "all" || item.status === approvalStatusFilter
    return matchesSearch && matchesRegion && matchesStatus
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b sticky top-0 z-10 bg-background/95 backdrop-blur px-4 md:px-6 py-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              Admin Control Panel
            </h1>
            <p className="text-sm text-muted-foreground">Regional management & content moderation</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={cn("bg-green-600", adminStats.systemStatus === "operational" && "animate-pulse")}>
              {adminStats.systemStatus === "operational" ? "🟢 Operational" : "🔴 Issues"}
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="p-4 md:p-6 space-y-6">
        {/* Top Stats */}
        {activeTab === "dashboard" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4"
          >
            <Card className="border rounded-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">Total Users</p>
                  <Users className="h-4 w-4 text-blue-500" />
                </div>
                <p className="text-2xl font-bold">{adminStats.totalUsers.toLocaleString()}</p>
                <p className="text-xs text-green-500 mt-1">↑ 2.3% this week</p>
              </CardContent>
            </Card>

            <Card className="border rounded-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">Active Today</p>
                  <Eye className="h-4 w-4 text-cyan-500" />
                </div>
                <p className="text-2xl font-bold">{adminStats.activeToday.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">33.8% of users</p>
              </CardContent>
            </Card>

            <Card className="border rounded-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">Content Items</p>
                  <FileText className="h-4 w-4 text-amber-500" />
                </div>
                <p className="text-2xl font-bold">{adminStats.newsArticles.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-1">All published</p>
              </CardContent>
            </Card>

            <Card className="border rounded-lg bg-red-500/10 border-red-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">Pending Review</p>
                  <AlertCircle className="h-4 w-4 text-red-500" />
                </div>
                <p className="text-2xl font-bold text-red-500">{adminStats.pendingApprovals}</p>
                <p className="text-xs text-red-500 mt-1">Action required</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 rounded-lg">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="regions">Regions</TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            {/* DASHBOARD TAB */}
            <TabsContent value="dashboard" className="space-y-6 mt-6">
              {/* Regional breakdown */}
              <Card className="border rounded-lg">
                <CardHeader>
                  <CardTitle>User Distribution by Region</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {adminStats.regions.map((region, idx) => (
                    <motion.div
                      key={region.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{region.name}</span>
                        <span className="text-sm text-muted-foreground">{region.users.toLocaleString()} users</span>
                      </div>
                      <Progress value={region.activePercent * 5.71} className="h-2" />
                      <p className="text-xs text-muted-foreground">{region.activePercent}% active</p>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* System metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-sm">System Health</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { label: "Server Status", value: "99.98%", status: "good" },
                      { label: "API Response Time", value: "145ms", status: "good" },
                      { label: "Database Load", value: "68%", status: "warning" },
                    ].map((metric) => (
                      <div key={metric.label} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{metric.label}</span>
                        <span
                          className={cn(
                            "font-semibold text-sm",
                            metric.status === "good" ? "text-green-500" : "text-amber-500",
                          )}
                        >
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border rounded-lg">
                  <CardHeader>
                    <CardTitle className="text-sm">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full justify-start rounded-lg bg-transparent" variant="outline">
                      Send Announcement
                    </Button>
                    <Button className="w-full justify-start rounded-lg bg-transparent" variant="outline">
                      Generate Report
                    </Button>
                    <Button className="w-full justify-start rounded-lg bg-transparent" variant="outline">
                      System Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* CONTENT TAB */}
            <TabsContent value="content" className="space-y-4 mt-6">
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search content..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 rounded-lg"
                  />
                </div>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="all">All Regions</option>
                  {adminStats.regions.map((r) => (
                    <option key={r.name} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Content list */}
              <div className="space-y-3">
                {filteredContent.length > 0 ? (
                  filteredContent.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="border rounded-lg hover:border-primary/50 transition-all">
                        <CardContent className="p-4">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-start gap-2 mb-2">
                                <Badge className="text-xs capitalize">{item.type}</Badge>
                                <Badge
                                  className={cn(
                                    "text-xs",
                                    item.priority === "high" && "bg-red-600",
                                    item.priority === "medium" && "bg-amber-600",
                                    item.priority === "low" && "bg-blue-600",
                                  )}
                                >
                                  {item.priority}
                                </Badge>
                              </div>
                              <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                              <p className="text-xs text-muted-foreground">
                                By {item.author} • {item.region} • {item.submittedAt}
                              </p>
                            </div>

                            <div className="flex gap-2">
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 rounded-lg">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                                <AlertCircle className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button size="sm" variant="ghost" className="rounded-lg">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Flag for Review</DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>Suspend Author</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <Card className="border rounded-lg p-8 text-center">
                    <p className="text-muted-foreground">No pending content</p>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* USERS TAB */}
            <TabsContent value="users" className="space-y-4 mt-6">
              <Card className="border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="p-4 text-left font-semibold text-sm">User</th>
                        <th className="p-4 text-left font-semibold text-sm">Email</th>
                        <th className="p-4 text-left font-semibold text-sm">Region</th>
                        <th className="p-4 text-right font-semibold text-sm">Level</th>
                        <th className="p-4 text-right font-semibold text-sm">Streak</th>
                        <th className="p-4 text-center font-semibold text-sm">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {registeredUsers.map((user) => (
                        <motion.tr key={user.id} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <p className="font-semibold text-sm">{user.username}</p>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                          <td className="p-4 text-sm">{user.region}</td>
                          <td className="p-4 text-right font-semibold">{user.level}</td>
                          <td className="p-4 text-right font-semibold">{user.streakDays}d</td>
                          <td className="p-4 text-center">
                            <Badge className="bg-green-600">Active</Badge>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            {/* REGIONS TAB */}
            <TabsContent value="regions" className="space-y-4 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {regionSettings.map((setting, idx) => (
                  <motion.div
                    key={setting.region}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="border rounded-lg">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Globe className="h-4 w-4" />
                            {setting.region}
                          </CardTitle>
                          <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                            <Edit2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Content Filter</p>
                          <Badge className="capitalize">{setting.contentFilter}</Badge>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Age Restriction</p>
                          <Badge variant="outline">{setting.ageRestriction}</Badge>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Languages</p>
                          <Badge variant="outline">{setting.language}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Global settings */}
              <Card className="border rounded-lg">
                <CardHeader>
                  <CardTitle className="text-sm">Global Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="text-sm">Enable Global Announcements</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="text-sm">Require Email Verification</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <span className="text-sm">Auto-Archive Old Content</span>
                    <input type="checkbox" className="rounded" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>
    </div>
  )
}
