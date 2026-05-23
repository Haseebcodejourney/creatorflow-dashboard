import { cn } from '@/lib/utils'
import { toDateKey } from '@/lib/calendar'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { Badge } from '@/components/ui/badge'
import type { ScheduledPost } from '@/types'

interface DayViewProps {
  year: number
  month: number
  day: number
  posts: ScheduledPost[]
  onPostClick?: (post: ScheduledPost) => void
}

const HOURS = Array.from({ length: 24 }, (_, i) => i)

export function DayView({ year, month, day, posts, onPostClick }: DayViewProps) {
  const dateKey = toDateKey(year, month, day)
  const dayPosts = posts.filter((p) => p.date === dateKey)
  const dateLabel = new Date(year, month, day).toLocaleDateString('default', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div>
      <p className="mb-4 text-lg font-semibold">{dateLabel}</p>
      <div className="space-y-1">
        {HOURS.map((hour) => {
          const label = `${hour === 0 ? 12 : hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`
          const hourPosts = dayPosts.filter((p) => {
            const match = p.time.match(/(\d+):/)
            if (!match) return hour === 12
            let h = parseInt(match[1], 10)
            if (p.time.toLowerCase().includes('pm') && h < 12) h += 12
            if (p.time.toLowerCase().includes('am') && h === 12) h = 0
            return h === hour
          })

          return (
            <div key={hour} className="flex gap-4 border-b border-border/30 py-2 min-h-[48px]">
              <span className="w-16 shrink-0 text-xs text-muted-foreground">{label}</span>
              <div className="flex-1 space-y-2">
                {hourPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onPostClick?.(post)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border border-border/50 bg-muted/20 p-3 text-left',
                      'transition-all hover:border-primary/30 hover:bg-primary/5'
                    )}
                  >
                    <PlatformIcon platform={post.platform} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{post.title}</p>
                      <p className="text-xs text-muted-foreground">{post.time}</p>
                    </div>
                    <Badge variant="outline" className="capitalize shrink-0">
                      {post.status}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      {dayPosts.length === 0 && (
        <p className="py-12 text-center text-muted-foreground">No posts scheduled for this day</p>
      )}
    </div>
  )
}
