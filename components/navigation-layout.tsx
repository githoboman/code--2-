"use client"

import type React from "react"
import { Bell } from "lucide-react" // Import Bell icon

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart3, Newspaper, Flame, Settings, Menu, X, Users } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { WavyBackground } from "@/components/ui/wavy-background"

const sidebarItems = [
  { title: "News", icon: <Newspaper className="h-5 w-5" />, href: "/" },
  { title: "Markets", icon: <BarChart3 className="h-5 w-5" />, href: "/markets" },
  { title: "Watchlist", icon: <Flame className="h-5 w-5" />, href: "/watchlist" },
  { title: "Community", icon: <Users className="h-5 w-5" />, href: "/community" },
  { title: "Admin", icon: <Settings className="h-5 w-5" />, href: "/admin" },
]

export function NavigationLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState(3)
  const pathname = usePathname()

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
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                Ξ
              </div>
              <div>
                <h2 className="font-bold text-lg tracking-tight">Sui Swap</h2>
                <p className="text-xs text-muted-foreground">DEX Ecosystem</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-3 py-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const isActive = pathname === item.href || (item.href === "/" && pathname === "/")
                return (
                  <Link key={item.title} href={item.href}>
                    <button
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-primary/15 text-primary shadow-md"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </button>
                  </Link>
                )
              })}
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
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
