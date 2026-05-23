import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn, formatCurrency, formatNumber } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  change: number
  icon: LucideIcon
  format?: 'currency' | 'number' | 'percent' | 'plain'
  accent?: 'purple' | 'pink' | 'default'
}

export function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  format = 'plain',
  accent = 'default',
}: MetricCardProps) {
  const isPositive = change >= 0
  const displayValue =
    format === 'currency' && typeof value === 'number'
      ? formatCurrency(value)
      : format === 'number' && typeof value === 'number'
        ? formatNumber(value)
        : format === 'percent' && typeof value === 'number'
          ? `${value}%`
          : value

  const accentClasses = {
    purple: 'from-primary/20 to-transparent border-primary/20',
    pink: 'from-secondary/20 to-transparent border-secondary/20',
    default: 'from-muted/50 to-transparent border-border/80',
  }

  return (
    <Card
      className={cn(
        'group overflow-hidden border bg-gradient-to-br transition-all duration-300 hover:border-primary/30 hover:shadow-glow',
        accentClasses[accent]
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
              accent === 'pink'
                ? 'bg-secondary/15 text-secondary'
                : 'bg-primary/15 text-primary'
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div
            className={cn(
              'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
              isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {Math.abs(change)}%
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{title}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight">{displayValue}</p>
      </CardContent>
    </Card>
  )
}
