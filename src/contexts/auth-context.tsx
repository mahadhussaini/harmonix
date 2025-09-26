"use client"

import { createContext, useContext, useEffect, useState, useCallback } from 'react'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  bio?: string
  instruments: string[]
  genres: string[]
  role: 'MUSICIAN' | 'PRODUCER' | 'VOCALIST' | 'ARTIST'
  followers: number
  following: number
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<void>
  checkAuth: () => Promise<void>
  isLoading: boolean
  isHydrated: boolean
}

interface RegisterData {
  email: string
  password: string
  name: string
  role: User['role']
  instruments: string[]
  genres: string[]
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false) // Start as false, no auto-loading
  const [isHydrated, setIsHydrated] = useState(false)
  const [hasCheckedAuth, setHasCheckedAuth] = useState(false)

  const checkAuth = useCallback(async () => {
    if (hasCheckedAuth) {
      console.log('Auth already checked, skipping')
      return // Don't check again if already checked
    }

    console.log('Checking authentication...')
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/me', {
        credentials: 'include', // Ensure cookies are sent
      })

      console.log('Auth check response status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Auth check successful, user:', data.user.name)
        setUser(data.user)
      } else if (response.status === 401) {
        console.log('No valid authentication token found')
        setUser(null)
      } else {
        console.error('Unexpected auth check response:', response.status)
      }
    } catch (error) {
      console.error('Auth check network error:', error)
      setUser(null)
    } finally {
      setIsLoading(false)
      setHasCheckedAuth(true)
      console.log('Auth check completed')
    }
  }, [hasCheckedAuth])

  useEffect(() => {
    // Set hydrated to true after component mounts
    setIsHydrated(true)

    // Automatically check auth on mount to restore user session
    checkAuth()
  }, [checkAuth]) // Include checkAuth in dependencies

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Login failed')
      }

      const data = await response.json()
      setUser(data.user)
      // After successful login, check auth to ensure proper state
      await checkAuth()
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(error.message || 'Login failed')
      }
      throw new Error('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: RegisterData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Registration failed')
      }

      const responseData = await response.json()
      setUser(responseData.user)
      // After successful registration, check auth to ensure proper state
      await checkAuth()
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(error.message || 'Registration failed')
      }
      throw new Error('Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      })
    } catch (error) {
      console.error('Logout API call failed:', error)
    } finally {
      setUser(null)
      setHasCheckedAuth(false) // Reset auth check flag on logout
    }
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Profile update failed')
      }

      const responseData = await response.json()
      setUser(responseData.user)
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(error.message || 'Profile update failed')
      }
      throw new Error('Profile update failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateProfile,
      checkAuth,
      isLoading,
      isHydrated
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
