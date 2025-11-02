"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { apiClient } from "./api-client"

export type UserRole = "passenger" | "driver" | "admin"

export interface User {
  id: string
  email: string
  fullName: string
  role: UserRole
  phone?: string
  licenseNumber?: string
  employeeId?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string, role: UserRole) => Promise<void>
  signup: (userData: Partial<User> & { password: string }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("busHub_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Failed to parse stored user:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole) => {
    setIsLoading(true)
    try {
      const response = await apiClient.login(email, password)

      // Verify role matches
      if (response.role !== role) {
        throw new Error("Invalid role for this account")
      }

      const userData: User = {
        id: response.id,
        email: response.email,
        fullName: response.fullName,
        role: response.role,
        phone: response.phone,
        licenseNumber: response.licenseNumber,
        employeeId: response.employeeId,
      }

      setUser(userData)
      localStorage.setItem("busHub_user", JSON.stringify(userData))
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (userData: Partial<User> & { password: string }) => {
    setIsLoading(true)
    try {
      const response = await apiClient.signup({
        email: userData.email,
        password: userData.password,
        fullName: userData.fullName,
        role: userData.role,
        phone: userData.phone,
        licenseNumber: userData.licenseNumber,
        employeeId: userData.employeeId,
      })

      const newUser: User = {
        id: response.id,
        email: response.email,
        fullName: response.fullName,
        role: response.role,
        phone: response.phone,
        licenseNumber: response.licenseNumber,
        employeeId: response.employeeId,
      }

      setUser(newUser)
      localStorage.setItem("busHub_user", JSON.stringify(newUser))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("busHub_user")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
