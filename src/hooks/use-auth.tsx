import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { RecordModel } from 'pocketbase'
import pb from '@/lib/pocketbase/client'

interface UserRecord extends RecordModel {
  name?: string
  role?: string
  active?: boolean
}

interface AuthContextType {
  user: UserRecord | null
  loading: boolean
  signOut: () => void
  refreshUser: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserRecord | null>(pb.authStore.record as UserRecord | null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = pb.authStore.onChange((_token, record) => {
      setUser(record as UserRecord | null)
    })
    setLoading(false)
    return () => {
      unsubscribe()
    }
  }, [])

  const signOut = () => {
    pb.authStore.clear()
  }

  const refreshUser = async () => {
    if (pb.authStore.isValid) {
      try {
        const freshUser = await pb.collection('users').authRefresh()
        setUser(freshUser.record as UserRecord)
      } catch (err) {
        signOut()
      }
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}
