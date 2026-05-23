import { useState, useRef, useEffect } from 'react'
import { Bell, MessageSquare, DollarSign, UserPlus, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockNotifications, type AppNotification } from '@/data/mockNotifications'
import { cn } from '@/lib/utils'
import { useToast } from '@/context/ToastContext'

const typeIcon = {
  message: MessageSquare,
  sale: DollarSign,
  fan: UserPlus,
  system: ShieldCheck,
}

export function NotificationsDropdown() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(mockNotifications)
  const ref = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  const unread = items.filter((n) => !n.read).length

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })))
    toast('All notifications marked as read', 'success')
  }

  const markRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
          open && 'bg-muted text-foreground'
        )}
        aria-label="Notifications"
        aria-expanded={open}
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-white ring-2 ring-background">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-xl border border-border/80 glass-strong shadow-glow animate-slide-up sm:w-96">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <h3 className="font-semibold">Notifications</h3>
            {unread > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs text-primary hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {items.map((n) => (
              <NotificationItem key={n.id} item={n} onRead={() => markRead(n.id)} />
            ))}
          </ul>
          <div className="border-t border-border/60 p-2">
            <Link
              to="/messages"
              onClick={() => setOpen(false)}
              className="block rounded-lg py-2 text-center text-xs text-primary hover:bg-muted/50"
            >
              View all activity
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

function NotificationItem({
  item,
  onRead,
}: {
  item: AppNotification
  onRead: () => void
}) {
  const Icon = typeIcon[item.type]
  return (
    <li>
      <button
        type="button"
        onClick={onRead}
        className={cn(
          'flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40',
          !item.read && 'bg-primary/5'
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <p className={cn('text-sm font-medium', !item.read && 'text-foreground')}>{item.title}</p>
          <p className="truncate text-xs text-muted-foreground">{item.message}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground">{item.time}</p>
        </div>
        {!item.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary" />}
      </button>
    </li>
  )
}
