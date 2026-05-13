import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { useConfig } from '@/hooks/use-config'
import { Loader2 } from 'lucide-react'

export function ProtectedRoute({ requireAdmin = false }: { requireAdmin?: boolean }) {
  const { user, loading: authLoading } = useAuth()
  const { config, loading: configLoading } = useConfig()
  const location = useLocation()

  if (authLoading || configLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  // System license check
  if (config && !config.ativada && location.pathname !== '/ativacao') {
    return <Navigate to="/ativacao" replace />
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/painel" replace />
  }

  return <Outlet />
}
