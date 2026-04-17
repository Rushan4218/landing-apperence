'use client'

import { useState, useEffect } from 'react'
import { Bell, Search, User } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function DashboardHeader() {
  const [userEmail, setUserEmail] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const email = localStorage.getItem('auth_user') || 'User'
    setUserEmail(email)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <header className="border-b border-border bg-card sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        {/* Left section - Search */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders, items..."
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground text-sm transition-all"
            />
          </div>
        </div>

        {/* Right section - Actions */}
        <div className="flex items-center gap-2 sm:gap-4 md:ml-auto">
          {/* Notifications */}
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </button>

          {/* Theme toggle */}
          <ThemeToggle />

          {/* User menu */}
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-secondary rounded-lg transition-colors group">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-foreground">
                {userEmail.split('@')[0]}
              </p>
              <p className="text-xs text-muted-foreground">{userEmail}</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
