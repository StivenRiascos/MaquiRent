'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import type { User, UserRole } from './types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  role: UserRole
  location?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock login - in production this would validate against a database
    if (email && password.length >= 6) {
      setUser({
        id: '1',
        email,
        name: email.split('@')[0],
        phone: '+57 312 456 7890',
        role: 'contratista',
        location: 'Mocoa, Putumayo',
        createdAt: new Date(),
      })
      setIsLoading(false)
      return true
    }
    
    setIsLoading(false)
    return false
  }, [])

  const register = useCallback(async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock registration
    setUser({
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: data.role,
      location: data.location,
      createdAt: new Date(),
    })
    
    setIsLoading(false)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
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
