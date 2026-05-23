import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  Sparkles,
  MessageSquare,
  BarChart3,
  Users,
  ShieldCheck,
  Settings,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems } from '@/data/mockData'
import { useLayout } from '@/context/LayoutContext'

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  Sparkles,
  MessageSquare,
  BarChart3,
  Users,
  ShieldCheck,
  Settings,
}

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useLayout()

  const navLinkClass = (isActive: boolean) =>
    cn(
      'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-gradient-to-r from-primary/20 to-secondary/10 text-foreground shadow-[inset_0_0_20px_hsl(var(--glow-purple)/0.08)] border border-primary/20'
        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
    )

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          'fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-border/80 glass-strong transition-transform duration-300 ease-out lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border/60 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary shadow-glow">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight gradient-text">CreatorFlow</span>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Pro Suite</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon]

            if (item.path === '/create') {
              return (
                <NavLink
                  key={item.path}
                  to="/create"
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => navLinkClass(isActive)}
                >
                  {({ isActive }) => (
                    <>
                      <PlusCircle
                        className={cn(
                          'h-5 w-5 shrink-0',
                          isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-primary/70'
                        )}
                      />
                      {item.label}
                    </>
                  )}
                </NavLink>
              )
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => navLinkClass(isActive)}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn(
                        'h-5 w-5 shrink-0 transition-colors',
                        isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-primary/70'
                      )}
                    />
                    {item.label}
                    {isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-secondary shadow-glow-pink" />
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-border/60 p-4">
          <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/5 p-4">
            <p className="text-xs font-medium text-foreground">Upgrade to Elite</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Unlock advanced AI tools & priority support
            </p>
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-gradient-to-r from-primary to-secondary py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              View Plans
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
