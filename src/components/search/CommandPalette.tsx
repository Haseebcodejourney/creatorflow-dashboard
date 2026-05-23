import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, LayoutDashboard, Calendar, Sparkles, MessageSquare, BarChart3, Users, ShieldCheck, Settings, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
const pages = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Content Calendar', path: '/calendar', icon: Calendar },
  { label: 'Create Post', path: '/create', icon: Plus },
  { label: 'AI Assistant', path: '/ai', icon: Sparkles },
  { label: 'Messages', path: '/messages', icon: MessageSquare },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Fans', path: '/fans', icon: Users },
  { label: 'Compliance', path: '/compliance', icon: ShieldCheck },
  { label: 'Settings', path: '/settings', icon: Settings },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!open) return null

  const filtered = pages.filter((p) =>
    p.label.toLowerCase().includes(query.toLowerCase())
  )

  const go = (path: string) => {
    navigate(path)
    onClose()
    setQuery('')
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-[15vh] p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border/80 glass-strong shadow-glow animate-slide-up">
        <div className="flex items-center gap-3 border-b border-border/60 px-4">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages and actions..."
            className="flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded border border-border px-1.5 text-[10px] text-muted-foreground sm:inline">
            ESC
          </kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {filtered.map((item) => (
            <li key={item.path}>
              <button
                type="button"
                onClick={() => go(item.path)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  'hover:bg-primary/10 hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4 text-primary" />
                {item.label}
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="py-8 text-center text-sm text-muted-foreground">No results</li>
          )}
        </ul>
      </div>
    </div>
  )
}
