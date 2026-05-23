import { Calendar, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { upcomingContent } from '@/data/mockData'
import { cn } from '@/lib/utils'

const platformColors: Record<string, string> = {
  OnlyFans: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
  'Twitter/X': 'border-sky-500/30 bg-sky-500/10 text-sky-400',
  Fansly: 'border-violet-500/30 bg-violet-500/10 text-violet-400',
  Instagram: 'border-pink-500/30 bg-pink-500/10 text-pink-400',
  TikTok: 'border-foreground/30 bg-muted text-foreground',
}

export function UpcomingContent() {
  const today = new Date()
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay()
  const currentDay = today.getDate()

  const miniDays = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const eventDays = upcomingContent.map((e) => new Date(e.date).getDate())

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Upcoming Content
        </CardTitle>
        <CardDescription>
          {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted-foreground">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {miniDays.map((day) => (
            <div
              key={day}
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-md text-xs transition-colors',
                day === currentDay && 'bg-gradient-to-br from-primary to-secondary font-semibold text-white',
                eventDays.includes(day) &&
                  day !== currentDay &&
                  'bg-primary/20 font-medium text-primary ring-1 ring-primary/30',
                day !== currentDay && !eventDays.includes(day) && 'text-muted-foreground hover:bg-muted/50'
              )}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-border/60 pt-4">
          {upcomingContent.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-lg border border-border/50 bg-muted/20 p-3 transition-colors hover:border-primary/20 hover:bg-muted/30"
            >
              <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/15 text-[10px] font-bold text-primary">
                <span>{new Date(item.date).getDate()}</span>
                <span className="text-[8px] font-normal uppercase opacity-70">
                  {new Date(item.date).toLocaleString('default', { month: 'short' })}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{item.title}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {item.time}
                </p>
              </div>
              <Badge
                variant="outline"
                className={cn('shrink-0 text-[10px]', platformColors[item.platform])}
              >
                {item.platform}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
