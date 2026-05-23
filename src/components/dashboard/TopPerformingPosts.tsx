import { Eye, DollarSign, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { topPosts } from '@/data/mockData'
import { formatCurrency, formatNumber, cn } from '@/lib/utils'

export function TopPerformingPosts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Posts</CardTitle>
        <CardDescription>Highest revenue content this month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {topPosts.map((post, index) => (
            <div
              key={post.id}
              className="group flex items-center gap-4 rounded-xl border border-border/50 bg-muted/10 p-3 transition-all duration-300 hover:border-primary/25 hover:bg-muted/20 hover:shadow-[0_0_20px_-8px_hsl(var(--glow-purple)/0.3)]"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-br',
                    post.thumbnail
                  )}
                />
                <span className="relative z-10 text-lg font-bold text-white/90">#{index + 1}</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium group-hover:text-primary transition-colors">
                  {post.title}
                </p>
                <p className="text-xs text-muted-foreground">{post.platform}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-3 w-3 text-emerald-400" />
                    {formatCurrency(post.earnings)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {formatNumber(post.views)}
                  </span>
                  <span className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-primary" />
                    {post.engagement}%
                  </span>
                </div>
              </div>

              <div className="hidden shrink-0 sm:block">
                <div className="h-2 w-16 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${Math.min(post.engagement * 8, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
