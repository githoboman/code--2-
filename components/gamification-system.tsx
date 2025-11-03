"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Flame, Star, Crown, Trophy, TrendingUp, Lock, Unlock, Gift, Sparkles, Share2, BadgeIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

// User streak data
const userStreakData = {
  userId: "user123",
  userName: "Sui Explorer",
  level: 12,
  currentStreak: 42,
  longestStreak: 89,
  totalPoints: 15420,
  nextLevelXp: 8500,
  currentXp: 5240,
  nextLevelName: "Sui Master",
}

// Achievements system
const achievements = [
  {
    id: 1,
    name: "First Steps",
    description: "Complete your first daily challenge",
    icon: "🚀",
    progress: 100,
    unlocked: true,
    unlockedDate: "2024-11-01",
  },
  {
    id: 2,
    name: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    progress: 100,
    unlocked: true,
    unlockedDate: "2024-11-08",
  },
  {
    id: 3,
    name: "Month Master",
    description: "Maintain a 30-day streak",
    icon: "👑",
    progress: 100,
    unlocked: true,
    unlockedDate: "2024-12-01",
  },
  {
    id: 4,
    name: "Century Champion",
    description: "Reach 100-day streak",
    icon: "💯",
    progress: 42,
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 5,
    name: "Market Analyst",
    description: "Check markets 50 times",
    icon: "📊",
    progress: 38,
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 6,
    name: "News Junkie",
    description: "Read 100 articles",
    icon: "📰",
    progress: 67,
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 7,
    name: "Social Butterfly",
    description: "Share content 25 times",
    icon: "🦋",
    progress: 12,
    unlocked: false,
    unlockedDate: null,
  },
  {
    id: 8,
    name: "Collector",
    description: "Bookmark 50 articles",
    icon: "🎯",
    progress: 28,
    unlocked: false,
    unlockedDate: null,
  },
]

// Leaderboard data
const leaderboardData = [
  { rank: 1, name: "CryptoKing", level: 28, streak: 156, points: 45230, badge: "🏆" },
  { rank: 2, name: "BlockchainBabe", level: 25, streak: 142, points: 42150, badge: "🥈" },
  { rank: 3, name: "Web3Warrior", level: 24, streak: 138, points: 40890, badge: "🥉" },
  { rank: 4, name: "DeFi Dragon", level: 22, streak: 128, points: 38450, badge: "⭐" },
  { rank: 5, name: "NFT Navigator", level: 21, streak: 115, points: 36780, badge: "✨" },
  { rank: 6, name: "Sui Explorer", level: 12, streak: 42, points: 15420, badge: "📍" },
]

// Daily challenges
const dailyChallenges = [
  {
    id: 1,
    title: "Market Check",
    description: "View market data",
    reward: 100,
    icon: <TrendingUp className="h-5 w-5" />,
    completed: true,
  },
  {
    id: 2,
    title: "News Reader",
    description: "Read 1 news article",
    reward: 150,
    icon: <BadgeIcon className="h-5 w-5" />,
    completed: true,
  },
  {
    id: 3,
    title: "Social Share",
    description: "Share content once",
    reward: 200,
    icon: <Share2 className="h-5 w-5" />,
    completed: false,
  },
  {
    id: 4,
    title: "Bookmark Quest",
    description: "Bookmark 2 articles",
    reward: 175,
    icon: <Sparkles className="h-5 w-5" />,
    completed: false,
  },
]

// Rewards and levels
const levelThresholds = [
  { level: 1, minPoints: 0, name: "Newcomer", multiplier: 1.0 },
  { level: 5, minPoints: 5000, name: "Enthusiast", multiplier: 1.1 },
  { level: 10, minPoints: 15000, name: "Analyst", multiplier: 1.2 },
  { level: 15, minPoints: 35000, name: "Expert", multiplier: 1.3 },
  { level: 20, minPoints: 70000, name: "Master", multiplier: 1.5 },
]

export function GamificationSystem() {
  const [activeTab, setActiveTab] = useState("streaks")
  const [dailyCompletionToday, setDailyCompletionToday] = useState(false)
  const [unlockedAchievements, setUnlockedAchievements] = useState(achievements.filter((a) => a.unlocked).length)

  const streakPercentage = (userStreakData.currentXp / userStreakData.nextLevelXp) * 100

  return (
    <div className="space-y-6">
      {/* Header with user stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-primary/20 p-6"
      >
        <div className="space-y-4">
          {/* User info */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {userStreakData.userName}
                <Crown className="h-6 w-6 text-amber-500" />
              </h2>
              <p className="text-sm text-muted-foreground">
                Level {userStreakData.level} • {userStreakData.nextLevelName}
              </p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-3xl font-bold text-cyan-500">{userStreakData.totalPoints.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Total Points</p>
            </div>
          </div>

          {/* XP Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Next Level Progress</span>
              <span className="font-semibold">
                {userStreakData.currentXp} / {userStreakData.nextLevelXp} XP
              </span>
            </div>
            <Progress value={streakPercentage} className="h-3" />
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-background/50 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Flame className="h-4 w-4 text-red-500" />
                <span className="font-bold text-lg">{userStreakData.currentStreak}</span>
              </div>
              <p className="text-xs text-muted-foreground">Current Streak</p>
            </div>
            <div className="bg-background/50 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span className="font-bold text-lg">{userStreakData.longestStreak}</span>
              </div>
              <p className="text-xs text-muted-foreground">Best Streak</p>
            </div>
            <div className="bg-background/50 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-bold text-lg">{unlockedAchievements}/8</span>
              </div>
              <p className="text-xs text-muted-foreground">Achievements</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4 rounded-lg">
          <TabsTrigger value="streaks">Streaks</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          {/* STREAKS TAB */}
          <TabsContent value="streaks" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Current Streak Card */}
              <motion.div whileHover={{ scale: 1.02 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="border rounded-lg overflow-hidden">
                  <CardHeader className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-b">
                    <CardTitle className="flex items-center gap-2">
                      <Flame className="h-6 w-6 text-red-500" />
                      Current Streak
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="text-center space-y-2">
                      <p className="text-5xl font-bold text-red-500">{userStreakData.currentStreak}</p>
                      <p className="text-sm text-muted-foreground">Days in a row</p>
                    </div>
                    <Button className="w-full bg-red-600 hover:bg-red-700 rounded-lg">Continue Your Streak</Button>
                    <p className="text-xs text-muted-foreground text-center">
                      You're on fire! Keep it up to reach your personal best.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Best Streak Card */}
              <motion.div whileHover={{ scale: 1.02 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Card className="border rounded-lg overflow-hidden">
                  <CardHeader className="bg-gradient-to-br from-amber-500/10 to-yellow-500/10 border-b">
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-6 w-6 text-amber-500" />
                      Best Streak
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="text-center space-y-2">
                      <p className="text-5xl font-bold text-amber-500">{userStreakData.longestStreak}</p>
                      <p className="text-sm text-muted-foreground">Personal record</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress to 100 days</span>
                        <span className="font-semibold">{userStreakData.longestStreak}%</span>
                      </div>
                      <Progress value={userStreakData.longestStreak} className="h-2" />
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Just {100 - userStreakData.longestStreak} days away from the Century Champion badge!
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Streak rewards */}
            <Card className="border rounded-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-cyan-500" />
                  Streak Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[7, 14, 30, 50, 100].map((milestone, idx) => {
                    const isReached = userStreakData.longestStreak >= milestone
                    return (
                      <motion.div
                        key={milestone}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={cn(
                          "flex items-center justify-between p-3 rounded-lg border",
                          isReached ? "bg-primary/10 border-primary/30" : "bg-muted/30 border-muted",
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {isReached ? (
                            <Unlock className="h-5 w-5 text-green-500" />
                          ) : (
                            <Lock className="h-5 w-5 text-muted-foreground" />
                          )}
                          <div>
                            <p className="font-semibold text-sm">{milestone}-Day Streak</p>
                            <p className="text-xs text-muted-foreground">+{milestone * 10} Bonus Points</p>
                          </div>
                        </div>
                        <Badge className={isReached ? "bg-green-600" : "bg-muted"}>
                          {isReached ? "✓ Earned" : "Locked"}
                        </Badge>
                      </motion.div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CHALLENGES TAB */}
          <TabsContent value="challenges" className="space-y-4 mt-6">
            {/* Daily bonus */}
            <Card className="border rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">Daily Bonus</p>
                    <p className="text-xs text-muted-foreground">Complete all challenges to earn 625 bonus points</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-500">+625</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Challenges list */}
            <div className="space-y-3">
              {dailyChallenges.map((challenge, idx) => {
                const totalReward = dailyChallenges.reduce((sum, c) => sum + c.reward, 0)
                const completedReward = dailyChallenges.filter((c) => c.completed).reduce((sum, c) => sum + c.reward, 0)

                return (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card
                      className={cn(
                        "border rounded-lg cursor-pointer hover:border-primary/50 transition-colors",
                        challenge.completed && "bg-primary/5",
                      )}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="mt-1">{challenge.icon}</div>
                            <div>
                              <p className="font-semibold text-sm">{challenge.title}</p>
                              <p className="text-xs text-muted-foreground">{challenge.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">+{challenge.reward}</p>
                            <p className="text-xs text-muted-foreground">XP</p>
                          </div>
                        </div>
                        {challenge.completed && (
                          <div className="mt-3">
                            <Badge className="bg-green-600">Completed Today</Badge>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>

            {/* Challenge progress */}
            <Card className="border rounded-lg">
              <CardHeader>
                <CardTitle className="text-sm">Today's Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Challenges Completed</span>
                    <span className="font-semibold">2 / 4</span>
                  </div>
                  <Progress value={50} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>XP Earned Today</span>
                    <span className="font-semibold">250 / 625</span>
                  </div>
                  <Progress value={40} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ACHIEVEMENTS TAB */}
          <TabsContent value="achievements" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, idx) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card
                    className={cn(
                      "border rounded-lg overflow-hidden transition-all",
                      achievement.unlocked
                        ? "bg-primary/10 border-primary/30 hover:border-primary/50"
                        : "bg-muted/30 border-muted",
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="text-3xl">{achievement.icon}</div>
                        {achievement.unlocked ? (
                          <Unlock className="h-5 w-5 text-green-500" />
                        ) : (
                          <Lock className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{achievement.name}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{achievement.description}</p>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Progress</span>
                          <span className="font-semibold">{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>

                      {achievement.unlocked && (
                        <p className="text-xs text-green-600 mt-2 font-semibold">
                          Unlocked: {achievement.unlockedDate}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Achievement stats */}
            <Card className="border rounded-lg">
              <CardHeader>
                <CardTitle className="text-sm">Achievement Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span>Unlocked Achievements</span>
                  <span className="font-bold">{unlockedAchievements} / 8</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span>Completion Rate</span>
                  <span className="font-bold">{Math.round((unlockedAchievements / 8) * 100)}%</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LEADERBOARD TAB */}
          <TabsContent value="leaderboard" className="space-y-4 mt-6">
            <Card className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="p-4 text-left font-semibold text-sm">Rank</th>
                      <th className="p-4 text-left font-semibold text-sm">Player</th>
                      <th className="p-4 text-right font-semibold text-sm">Level</th>
                      <th className="p-4 text-right font-semibold text-sm">Streak</th>
                      <th className="p-4 text-right font-semibold text-sm">Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardData.map((player, idx) => (
                      <motion.tr
                        key={player.rank}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className={cn(
                          "border-b hover:bg-muted/30 transition-colors",
                          player.rank <= 3 && "bg-muted/20",
                        )}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{player.badge}</span>
                            <span className="font-bold">#{player.rank}</span>
                          </div>
                        </td>
                        <td className="p-4 font-semibold">{player.name}</td>
                        <td className="p-4 text-right">{player.level}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Flame className="h-4 w-4 text-red-500" />
                            {player.streak}
                          </div>
                        </td>
                        <td className="p-4 text-right font-bold text-cyan-500">{player.points.toLocaleString()}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Leaderboard info */}
            <Card className="border rounded-lg bg-muted/30">
              <CardContent className="p-4 space-y-2 text-sm">
                <p className="text-muted-foreground">
                  You're currently ranked <span className="font-bold text-primary">#6</span> on the global leaderboard.
                </p>
                <p className="text-muted-foreground">
                  Earn <span className="font-bold text-primary">26,360 more points</span> to reach the top 5!
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </div>
  )
}
