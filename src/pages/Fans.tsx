import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, Crown, UserPlus, AlertTriangle, UserMinus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { fans, fanStats } from '@/data/mockFans'
import { cn, formatCurrency, formatNumber } from '@/lib/utils'
import type { Fan } from '@/types'

type Filter = 'all' | Fan['tier'] | Fan['status']

const tierVariant = { vip: 'secondary' as const, subscriber: 'default' as const, free: 'outline' as const }
const statusColor = {
  active: 'text-emerald-400',
  'at-risk': 'text-amber-400',
  churned: 'text-red-400',
}

export function Fans() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    return fans.filter((f) => {
      const matchSearch =
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.handle.toLowerCase().includes(search.toLowerCase())
      const matchFilter =
        filter === 'all' || f.tier === filter || f.status === filter
      return matchSearch && matchFilter
    })
  }, [search, filter])

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'vip', label: 'VIP' },
    { key: 'subscriber', label: 'Subscribers' },
    { key: 'active', label: 'Active' },
    { key: 'at-risk', label: 'At Risk' },
    { key: 'churned', label: 'Churned' },
  ]

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Fans</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage subscribers, VIPs, and fan segments
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard icon={Users} label="Total Fans" value={formatNumber(fanStats.total)} />
        <StatCard icon={Crown} label="VIP" value={formatNumber(fanStats.vip)} accent="pink" />
        <StatCard icon={UserPlus} label="New (30d)" value={String(fanStats.newThisMonth)} />
        <StatCard icon={AlertTriangle} label="At Risk" value={String(fanStats.atRisk)} accent="warning" />
        <StatCard icon={UserMinus} label="Churned" value={String(fanStats.churned)} />
      </div>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or handle..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium capitalize transition-all',
                    filter === f.key
                      ? 'border-primary/40 bg-primary/15 text-foreground'
                      : 'border-border text-muted-foreground hover:border-primary/20'
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Fan</th>
                  <th className="pb-3 font-medium">Platform</th>
                  <th className="pb-3 font-medium">Tier</th>
                  <th className="pb-3 font-medium text-right">Total Spent</th>
                  <th className="pb-3 font-medium">Joined</th>
                  <th className="pb-3 font-medium">Last Active</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((fan) => (
                  <tr
                    key={fan.id}
                    className="border-b border-border/40 transition-colors hover:bg-muted/20"
                  >
                    <td className="py-3">
                      <Link
                        to={`/fans/${fan.id}`}
                        className="flex items-center gap-3 hover:opacity-90"
                      >
                        <Avatar src={fan.avatar} alt={fan.name} size="sm" />
                        <div>
                          <p className="font-medium hover:text-primary">{fan.name}</p>
                          <p className="text-xs text-muted-foreground">{fan.handle}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="py-3">
                      <PlatformIcon platform={fan.platform} size="sm" />
                    </td>
                    <td className="py-3">
                      <Badge variant={tierVariant[fan.tier]} className="capitalize">
                        {fan.tier}
                      </Badge>
                    </td>
                    <td className="py-3 text-right font-medium">
                      {fan.totalSpent > 0 ? formatCurrency(fan.totalSpent) : '—'}
                    </td>
                    <td className="py-3 text-muted-foreground">{fan.joinedDate}</td>
                    <td className="py-3 text-muted-foreground">{fan.lastActive}</td>
                    <td className="py-3">
                      <span className={cn('capitalize text-xs font-medium', statusColor[fan.status])}>
                        {fan.status.replace('-', ' ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="py-12 text-center text-muted-foreground">No fans match your filters</p>
            )}
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Avg. lifetime value: {formatCurrency(fanStats.avgLifetimeValue)} · Showing {filtered.length} of {fans.length} sample fans
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Users
  label: string
  value: string
  accent?: 'pink' | 'warning'
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg',
            accent === 'pink' && 'bg-secondary/15 text-secondary',
            accent === 'warning' && 'bg-amber-500/15 text-amber-400',
            !accent && 'bg-primary/15 text-primary'
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </div>
    </Card>
  )
}
