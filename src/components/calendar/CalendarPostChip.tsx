import { GripVertical } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import type { ScheduledPost } from '@/types'

interface CalendarPostChipProps {
  post: ScheduledPost
  compact?: boolean
  draggable?: boolean
  onDragStart?: (e: React.DragEvent, post: ScheduledPost) => void
  onDragEnd?: () => void
  isDragging?: boolean
}

const statusDot: Record<ScheduledPost['status'], string> = {
  scheduled: 'bg-primary',
  draft: 'bg-amber-400',
  published: 'bg-emerald-400',
}

export function CalendarPostChip({
  post,
  compact = false,
  draggable = true,
  onDragStart,
  onDragEnd,
  isDragging,
}: CalendarPostChipProps) {
  return (
    <div
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', post.id)
        onDragStart?.(e, post)
      }}
      onDragEnd={onDragEnd}
      className={cn(
        'group flex cursor-grab items-center gap-1.5 rounded-md border border-border/60 bg-muted/40 px-1.5 py-1 transition-all active:cursor-grabbing',
        'hover:border-primary/30 hover:bg-primary/10 hover:shadow-[0_0_12px_-4px_hsl(var(--glow-purple)/0.4)]',
        isDragging && 'opacity-40 scale-95',
        compact ? 'text-[10px]' : 'text-xs'
      )}
    >
      {draggable && (
        <GripVertical className="h-3 w-3 shrink-0 text-muted-foreground/50 group-hover:text-muted-foreground" />
      )}
      <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', statusDot[post.status])} />
      <PlatformIcon platform={post.platform} size="sm" />
      <span className="min-w-0 flex-1 truncate font-medium">{post.title}</span>
      {!compact && <span className="shrink-0 text-muted-foreground">{post.time}</span>}
    </div>
  )
}
