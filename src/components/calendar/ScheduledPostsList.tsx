import { Clock, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import type { ScheduledPost } from '@/types'

interface ScheduledPostsListProps {
  posts: ScheduledPost[]
  filter?: 'all' | ScheduledPost['status']
  onPostClick?: (post: ScheduledPost) => void
}

const statusVariant: Record<
  ScheduledPost['status'],
  'default' | 'warning' | 'success'
> = {
  scheduled: 'default',
  draft: 'warning',
  published: 'success',
}

export function ScheduledPostsList({ posts, filter = 'all', onPostClick }: ScheduledPostsListProps) {
  const filtered =
    filter === 'all' ? posts : posts.filter((p) => p.status === filter)

  const sorted = [...filtered].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Filter className="h-4 w-4 text-primary" />
          Scheduled Posts
        </CardTitle>
        <CardDescription>{sorted.length} posts in view</CardDescription>
      </CardHeader>
      <CardContent className="max-h-[600px] space-y-2 overflow-y-auto pr-1">
        {sorted.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No posts match this filter</p>
        ) : (
          sorted.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onPostClick?.(post)}
              className="flex w-full items-center gap-3 rounded-xl border border-border/50 bg-muted/15 p-3 text-left transition-all hover:border-primary/25 hover:bg-muted/25"
            >
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-center">
                <span className="text-sm font-bold text-primary">
                  {new Date(post.date + 'T12:00:00').getDate()}
                </span>
                <span className="text-[9px] uppercase text-muted-foreground">
                  {new Date(post.date + 'T12:00:00').toLocaleString('default', { month: 'short' })}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{post.title}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {post.time}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <PlatformIcon platform={post.platform} size="sm" showLabel />
                  {post.type && (
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      {post.type}
                    </span>
                  )}
                </div>
              </div>

              <Badge variant={statusVariant[post.status]} className="shrink-0 capitalize">
                {post.status}
              </Badge>
            </button>
          ))
        )}
      </CardContent>
    </Card>
  )
}
