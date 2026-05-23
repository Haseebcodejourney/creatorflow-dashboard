import { useState } from 'react'
import { cn } from '@/lib/utils'
import { toDateKey } from '@/lib/calendar'
import { CalendarPostChip } from './CalendarPostChip'
import type { ScheduledPost } from '@/types'

interface WeekViewProps {
  year: number
  month: number
  day: number
  posts: ScheduledPost[]
  onPostsChange: (posts: ScheduledPost[]) => void
  onPostClick?: (post: ScheduledPost) => void
}

function getWeekDates(year: number, month: number, day: number): Date[] {
  const center = new Date(year, month, day)
  const start = new Date(center)
  start.setDate(center.getDate() - center.getDay())
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

export function WeekView({ year, month, day, posts, onPostsChange, onPostClick }: WeekViewProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const weekDates = getWeekDates(year, month, day)

  const handleDrop = (dateKey: string) => {
    if (!draggedId) return
    onPostsChange(posts.map((p) => (p.id === draggedId ? { ...p, date: dateKey } : p)))
    setDraggedId(null)
  }

  return (
    <div className="grid grid-cols-7 gap-2">
      {weekDates.map((d) => {
        const dateKey = toDateKey(d.getFullYear(), d.getMonth(), d.getDate())
        const dayPosts = posts.filter((p) => p.date === dateKey)
        const isToday = new Date().toDateString() === d.toDateString()

        return (
          <div
            key={dateKey}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              handleDrop(dateKey)
            }}
            className={cn(
              'min-h-[200px] rounded-xl border p-2',
              isToday ? 'border-primary/50 bg-primary/5' : 'border-border/50 bg-card/40'
            )}
          >
            <p className={cn('mb-2 text-center text-sm font-medium', isToday && 'text-primary')}>
              {d.toLocaleDateString('default', { weekday: 'short', day: 'numeric' })}
            </p>
            <div className="space-y-1">
              {dayPosts.map((post) => (
                <div key={post.id} onClick={() => onPostClick?.(post)}>
                  <CalendarPostChip
                    post={post}
                    compact
                    isDragging={draggedId === post.id}
                    onDragStart={(_, p) => setDraggedId(p.id)}
                    onDragEnd={() => setDraggedId(null)}
                  />
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
