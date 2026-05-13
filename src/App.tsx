import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from '@/hooks/use-auth'
import Layout from '@/components/Layout'
import { ProtectedRoute } from '@/components/ProtectedRoute'

import Login from '@/pages/Login'
import SignUp from '@/pages/SignUp'
import Dashboard from '@/pages/Dashboard'
import NewProduct from '@/pages/NewProduct'
import PublicProduct from '@/pages/PublicProduct'
import PrintLabel from '@/pages/PrintLabel'
import AdminUsers from '@/pages/admin/Users'
import AdminLogs from '@/pages/admin/Logs'
import Activation from '@/pages/Activation'
import NotFound from '@/pages/NotFound'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/produto/:id" element={<PublicProduct />} />
          <Route path="/etiqueta/:id" element={<PrintLabel />} />
          <Route path="/ativacao" element={<Activation />} />

          {/* Protected Routes Wrapper */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Navigate to="/painel" replace />} />
              <Route path="/painel" element={<Dashboard />} />
              <Route path="/painel/novo" element={<NewProduct />} />

              {/* Admin Only */}
              <Route element={<ProtectedRoute requireAdmin={true} />}>
                <Route path="/admin/usuarios" element={<AdminUsers />} />
                <Route path="/admin/logs" element={<AdminLogs />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
