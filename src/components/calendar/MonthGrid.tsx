import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  toDateKey,
  formatMonthYear,
} from '@/lib/calendar'
import { CalendarPostChip } from './CalendarPostChip'
import type { ScheduledPost } from '@/types'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface MonthGridProps {
  year: number
  month: number
  posts: ScheduledPost[]
  onPostsChange: (posts: ScheduledPost[]) => void
  onPostClick?: (post: ScheduledPost) => void
}

export function MonthGrid({ year, month, posts, onPostsChange, onPostClick }: MonthGridProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [dropTarget, setDropTarget] = useState<string | null>(null)

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)
  const today = new Date()
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month
  const todayKey = toDateKey(today.getFullYear(), today.getMonth(), today.getDate())

  const postsByDate = posts.reduce<Record<string, ScheduledPost[]>>((acc, post) => {
    if (!acc[post.date]) acc[post.date] = []
    acc[post.date].push(post)
    return acc
  }, {})

  const handleDrop = (dateKey: string) => {
    if (!draggedId) return
    onPostsChange(
      posts.map((p) => (p.id === draggedId ? { ...p, date: dateKey } : p))
    )
    setDraggedId(null)
    setDropTarget(null)
  }

  return (
    <div className="select-none">
      <div className="mb-4 grid grid-cols-7 gap-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`pad-${i}`} className="min-h-[100px] rounded-xl bg-muted/10 opacity-30" />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const dateKey = toDateKey(year, month, day)
          const dayPosts = postsByDate[dateKey] ?? []
          const isToday = isCurrentMonth && dateKey === todayKey
          const isDropTarget = dropTarget === dateKey

          return (
            <div
              key={dateKey}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
                setDropTarget(dateKey)
              }}
              onDragLeave={() => setDropTarget((prev) => (prev === dateKey ? null : prev))}
              onDrop={(e) => {
                e.preventDefault()
                handleDrop(dateKey)
              }}
              className={cn(
                'min-h-[100px] rounded-xl border p-2 transition-all duration-200 sm:min-h-[120px]',
                'bg-card/40 hover:bg-card/60',
                isToday
                  ? 'border-primary/50 bg-primary/5 shadow-[inset_0_0_20px_hsl(var(--glow-purple)/0.08)]'
                  : 'border-border/50',
                isDropTarget && 'border-secondary/60 bg-secondary/10 ring-2 ring-secondary/30 scale-[1.02]'
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <span
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-lg text-sm font-medium',
                    isToday && 'bg-gradient-to-br from-primary to-secondary text-white'
                  )}
                >
                  {day}
                </span>
                {dayPosts.length > 0 && (
                  <span className="rounded-full bg-muted px-1.5 text-[10px] text-muted-foreground">
                    {dayPosts.length}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                {dayPosts.slice(0, 2).map((post) => (
                  <div key={post.id} onClick={() => onPostClick?.(post)} role="presentation">
                    <CalendarPostChip
                      post={post}
                      compact
                      isDragging={draggedId === post.id}
                      onDragStart={(_, p) => setDraggedId(p.id)}
                      onDragEnd={() => {
                        setDraggedId(null)
                        setDropTarget(null)
                      }}
                    />
                  </div>
                ))}
                {dayPosts.length > 2 && (
                  <p className="text-center text-[10px] text-muted-foreground">
                    +{dayPosts.length - 2} more
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Drag posts between days to reschedule · {formatMonthYear(year, month)}
      </p>
    </div>
  )
}
