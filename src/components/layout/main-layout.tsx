"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import {
  Music,
  Home,
  Users,
  Mic,
  Settings,
  Search,
  Bell,
  User,
  Menu,
  X,
  LogOut,
  Trophy,
  BookOpen,
  BarChart3,
  Sparkles,
  MessageCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/auth-context'

interface MainLayoutProps {
  children: React.ReactNode
}

const navigationItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/projects', label: 'Projects', icon: Music },
  { href: '/collaboration', label: 'Collaborate', icon: Users },
  { href: '/studio', label: 'Studio', icon: Mic },
  { href: '/messages', label: 'Messages', icon: MessageCircle },
  { href: '/challenges', label: 'Challenges', icon: Trophy },
  { href: '/learn', label: 'Learn', icon: BookOpen },
  { href: '/voice-cloning', label: 'Voice AI', icon: Sparkles },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/discover', label: 'Discover', icon: Search },
]

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isLoading, isHydrated } = useAuth()

  // Handle redirects in useEffect to avoid setState during render
  // Wait for hydration to complete before checking auth
  useEffect(() => {
    if (isHydrated && !isLoading) {
      if (!user && !pathname.startsWith('/auth')) {
        router.push('/auth')
      } else if (user && pathname.startsWith('/auth')) {
        router.push('/')
      }
    }
  }, [user, pathname, isLoading, isHydrated, router])

  // If on auth page, don't show layout at all
  if (pathname.startsWith('/auth')) {
    return <>{children}</>
  }

  // Show loading state while checking authentication or hydrating
  if (!isHydrated || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    router.push('/auth')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 lg:p-6 border-b">
            <div className="flex items-center">
              <Image
                src="/logo.svg"
                alt="Harmonix"
                width={120}
                height={30}
                className="h-8 w-auto"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent hover:shadow-sm"
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t space-y-1">
            <Link
              href="/profile"
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                pathname === '/profile'
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent hover:shadow-sm"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <User className="w-5 h-5 flex-shrink-0" />
              <span className="truncate">Profile</span>
            </Link>
            <Link
              href="/settings"
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                pathname === '/settings'
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent hover:shadow-sm"
              )}
              onClick={() => setSidebarOpen(false)}
            >
              <Settings className="w-5 h-5 flex-shrink-0" />
              <span className="truncate">Settings</span>
            </Link>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full justify-start px-3 py-2 h-auto text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
            >
              <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="truncate">Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Header Bar */}
        <header className="bg-card border-b px-4 py-3 lg:px-6 lg:py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold lg:text-2xl truncate">
                {navigationItems.find(item => item.href === pathname)?.label || 'Harmonix'}
              </h1>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Bell className="w-4 h-4 lg:w-5 lg:h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push('/profile')}
                className="hidden sm:flex"
              >
                <User className="w-4 h-4 lg:w-5 lg:h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="sm:hidden"
                onClick={() => router.push('/profile')}
              >
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-full overflow-x-hidden">
          <div className="mx-auto max-w-7xl w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
