import { ChevronLeft, ChevronRight, CalendarDays, List, Plus, Calendar, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatMonthYear } from '@/lib/calendar'

export type CalendarView = 'month' | 'week' | 'day' | 'list'

interface CalendarToolbarProps {
  year: number
  month: number
  view: CalendarView
  onViewChange: (view: CalendarView) => void
  onPrevMonth: () => void
  onNextMonth: () => void
  onToday: () => void
  onCreatePost: () => void
}

export function CalendarToolbar({
  year,
  month,
  view,
  onViewChange,
  onPrevMonth,
  onNextMonth,
  onToday,
  onCreatePost,
}: CalendarToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Content Calendar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Plan, schedule, and manage posts across all platforms
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap items-center rounded-lg border border-border bg-muted/30 p-1">
          {(
            [
              { id: 'month' as const, icon: LayoutGrid, label: 'Month' },
              { id: 'week' as const, icon: CalendarDays, label: 'Week' },
              { id: 'day' as const, icon: Calendar, label: 'Day' },
              { id: 'list' as const, icon: List, label: 'List' },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => onViewChange(id)}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3',
                view === id
                  ? 'bg-primary/20 text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>

        <Button variant="outline" size="sm" onClick={onToday}>
          Today
        </Button>
        <Button size="sm" className="gap-1.5" onClick={onCreatePost}>
          <Plus className="h-4 w-4" />
          Create New Post
        </Button>
      </div>

      </div>

      <div className="flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-muted/20 py-2">
        <button
          type="button"
          onClick={onPrevMonth}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Previous month"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="min-w-[180px] text-center text-lg font-semibold">
          {formatMonthYear(year, month)}
        </span>
        <button
          type="button"
          onClick={onNextMonth}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Next month"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
