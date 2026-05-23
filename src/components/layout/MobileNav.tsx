import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Calendar, MessageSquare, Sparkles, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLayout } from '@/context/LayoutContext'

const items = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/calendar', icon: Calendar, label: 'Calendar' },
  { to: 'create', icon: Plus, label: 'Create', action: true },
  { to: '/messages', icon: MessageSquare, label: 'Messages' },
  { to: '/ai', icon: Sparkles, label: 'AI' },
]

export function MobileNav() {
  const { setCreatePostOpen } = useLayout()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/80 glass-strong lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) =>
          item.action ? (
            <button
              key={item.label}
              type="button"
              onClick={() => setCreatePostOpen(true)}
              className="flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-primary"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-glow">
                <item.icon className="h-5 w-5" />
              </span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn('h-5 w-5', isActive && 'text-primary')} />
                  {item.label}
                </>
              )}
            </NavLink>
          )
        )}
      </div>
    </nav>
  )
}
