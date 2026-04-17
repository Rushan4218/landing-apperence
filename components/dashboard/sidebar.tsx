'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Flame,
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  Mail,
  Phone,
  MessageSquare,
} from 'lucide-react'

interface DashboardSidebarProps {
  onNavigate?: () => void
}

export function DashboardSidebar({ onNavigate }: DashboardSidebarProps) {
  const router = useRouter()
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const handleLogout = () => {
    localStorage.removeItem('auth_user')
    router.push('/login')
  }

  const toggleMenu = (menuName: string) => {
    setExpandedMenu(expandedMenu === menuName ? null : menuName)
  }

  const menuItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
    },
    {
      label: 'Orders',
      icon: ShoppingCart,
      href: '/dashboard/orders',
    },
    {
      label: 'Inventory',
      icon: Package,
      href: '/dashboard/inventory',
    },
    {
      label: 'Staff',
      icon: Users,
      href: '/dashboard/staff',
    },
    {
      label: 'Analytics',
      icon: BarChart3,
      href: '/dashboard/analytics',
    },
    {
      label: 'Settings',
      icon: Settings,
      href: '/dashboard/settings',
    },
  ]

  const contactItems = [
    {
      label: 'Support',
      icon: Mail,
      href: 'mailto:support@restroshere.com',
    },
    {
      label: 'Call Us',
      icon: Phone,
      href: 'tel:+1-800-RESTRO-1',
    },
    {
      label: 'Chat',
      icon: MessageSquare,
      href: '#',
    },
  ]

  return (
    <div className="flex flex-col h-screen bg-sidebar text-sidebar-foreground border-r border-border">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-2" onClick={onNavigate}>
          <Flame className="w-8 h-8 text-primary" />
          <div>
            <div className="font-bold text-lg text-primary">RestroSphere</div>
            <div className="text-xs text-muted-foreground">Management System</div>
          </div>
        </Link>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 overflow-y-auto py-6 space-y-2 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-primary transition-colors group"
            >
              <Icon className="w-5 h-5 group-hover:text-primary" />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Contact section */}
      <div className="border-t border-border p-4 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-3 mb-3">
          Contact Us
        </p>
        {contactItems.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              onClick={onNavigate}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-primary transition-colors group"
            >
              <Icon className="w-4 h-4 group-hover:text-primary" />
              <span className="font-medium text-sm">{item.label}</span>
            </a>
          )
        })}

        {/* Contact info in sidebar */}
        <div className="mt-4 p-3 bg-sidebar-accent/30 rounded-lg border border-border space-y-1">
          <p className="text-xs font-semibold text-muted-foreground">Emergency Support</p>
          <p className="text-xs text-sidebar-foreground">
            <a href="tel:+1-800-RESTRO-1" className="hover:text-primary transition-colors">
              +1 (800) 737-8760
            </a>
          </p>
          <p className="text-xs text-sidebar-foreground">
            <a href="mailto:help@restroshere.com" className="hover:text-primary transition-colors">
              help@restroshere.com
            </a>
          </p>
        </div>
      </div>

      {/* Footer section */}
      <div className="border-t border-border p-3 space-y-2">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-sidebar-foreground transition-colors group"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  )
}
