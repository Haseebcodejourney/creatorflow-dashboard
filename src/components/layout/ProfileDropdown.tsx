import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown, Settings, User, CreditCard, LogOut, Sparkles } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { creator } from '@/data/mockData'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

export function ProfileDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const menuItems = [
    { label: 'My Profile', icon: User, to: '/settings' },
    { label: 'Settings', icon: Settings, to: '/settings' },
    { label: 'Billing', icon: CreditCard, to: '/settings' },
    { label: 'Upgrade Plan', icon: Sparkles, to: '/settings', highlight: true },
  ]

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted/50',
          open && 'bg-muted/50'
        )}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Avatar src={creator.avatar} alt={creator.name} size="sm" />
        <div className="hidden text-left md:block">
          <p className="text-sm font-medium leading-none">{creator.name}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{creator.handle}</p>
        </div>
        <ChevronDown
          className={cn(
            'hidden h-4 w-4 text-muted-foreground transition-transform md:block',
            open && 'rotate-180'
          )}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border/80 glass-strong shadow-glow animate-slide-up"
          role="menu"
        >
          <div className="border-b border-border/60 px-4 py-3">
            <p className="font-medium">{creator.name}</p>
            <p className="text-xs text-muted-foreground">{creator.handle}</p>
            <span className="mt-2 inline-block rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
              {creator.tier}
            </span>
          </div>
          <ul className="p-1">
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted/50',
                    item.highlight && 'text-primary'
                  )}
                  role="menuitem"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-border/60 p-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false)
                logout()
                toast('Signed out of demo session', 'info')
                navigate('/login')
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
