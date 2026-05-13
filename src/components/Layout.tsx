import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { useIsMobile } from '@/hooks/use-mobile'
import { LayoutDashboard, PlusCircle, Settings, LogOut, Tags } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export default function Layout() {
  const { user, signOut } = useAuth()
  const isMobile = useIsMobile()
  const location = useLocation()

  // Do not show layout for public/print routes or login/activation
  const hideLayout = ['/login', '/signup', '/produto', '/etiqueta', '/ativacao'].some((p) =>
    location.pathname.startsWith(p),
  )

  if (hideLayout) {
    return <Outlet />
  }

  const navItems = [
    { label: 'Painel', href: '/painel', icon: LayoutDashboard },
    { label: 'Novo Cadastro', href: '/painel/novo', icon: PlusCircle },
  ]

  if (user?.role === 'admin') {
    navItems.push({ label: 'Administração', href: '/admin/usuarios', icon: Settings })
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside className="w-64 bg-white border-r flex flex-col no-print">
          <div className="p-6 border-b">
            <div className="flex items-center gap-2 text-primary font-bold text-xl">
              <Tags className="w-6 h-6" />
              <span>
                Etiqueta
                <br />
                Inteligente
              </span>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = location.pathname.startsWith(item.href)
              return (
                <Link key={item.href} to={item.href}>
                  <Button
                    variant={active ? 'secondary' : 'ghost'}
                    className={cn(
                      'w-full justify-start gap-3',
                      active && 'bg-primary/10 text-primary hover:bg-primary/20',
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </nav>
          <div className="p-4 border-t flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-primary/10 text-primary">
                  {user?.name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col truncate">
                <span className="text-sm font-medium truncate">{user?.name}</span>
                <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={signOut}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {isMobile && (
          <header className="bg-primary text-primary-foreground p-4 flex justify-between items-center no-print">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Tags className="w-5 h-5" />
              <span>Etiquetas</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={signOut}
              className="text-primary-foreground hover:bg-primary/80"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </header>
        )}

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <Outlet />
        </div>

        {/* Mobile Bottom Nav */}
        {isMobile && (
          <nav className="bg-white border-t flex justify-around p-2 no-print safe-area-bottom">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = location.pathname.startsWith(item.href)
              return (
                <Link key={item.href} to={item.href} className="flex-1">
                  <Button
                    variant="ghost"
                    className={cn(
                      'w-full h-14 flex-col gap-1 rounded-xl',
                      active && 'text-primary bg-primary/5',
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[10px]">{item.label}</span>
                  </Button>
                </Link>
              )
            })}
          </nav>
        )}
      </main>
    </div>
  )
}
