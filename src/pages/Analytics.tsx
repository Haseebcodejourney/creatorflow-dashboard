import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { DollarSign, Users, Percent, Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { MetricCard } from '@/components/dashboard/MetricCard'
import { useState, useMemo } from 'react'
import {
  revenueBreakdown as baseRevenueBreakdown,
  fanGrowthData as baseFanGrowth,
  monthlyRevenueData as baseMonthlyRevenue,
  topCountries as baseTopCountries,
  analyticsSummary,
} from '@/data/mockAnalytics'
import { topPosts } from '@/data/mockData'
import { formatCurrency, formatNumber, cn } from '@/lib/utils'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import type { Platform } from '@/types'

type DateRange = '7d' | '30d' | '90d'

const rangeFactor: Record<DateRange, number> = { '7d': 0.28, '30d': 1, '90d': 2.6 }
const rangeLabel: Record<DateRange, string> = { '7d': '7 days', '30d': '30 days', '90d': '90 days' }

export function Analytics() {
  const [range, setRange] = useState<DateRange>('30d')
  const factor = rangeFactor[range]

  const revenueBreakdown = useMemo(
    () => baseRevenueBreakdown.map((r) => ({ ...r, value: Math.round(r.value * factor) })),
    [factor]
  )
  const fanGrowthData = useMemo(
    () =>
      baseFanGrowth.slice(range === '7d' ? -2 : range === '30d' ? -3 : 0).map((d) => ({
        ...d,
        fans: Math.round(d.fans * (range === '90d' ? 1 : 0.95 + factor * 0.05)),
      })),
    [range, factor]
  )
  const monthlyRevenueData = useMemo(
    () =>
      baseMonthlyRevenue.slice(range === '7d' ? -1 : range === '30d' ? -3 : 0).map((d) => ({
        month: d.month,
        ppv: Math.round(d.ppv * factor),
        subs: Math.round(d.subs * factor),
        tips: Math.round(d.tips * factor),
      })),
    [range, factor]
  )
  const topCountries = useMemo(
    () => baseTopCountries.map((c) => ({ ...c, revenue: Math.round(c.revenue * factor) })),
    [factor]
  )
  const totalRevenue = Math.round(analyticsSummary.totalRevenue30d * factor)

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Analytics & Earnings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Revenue breakdown, fan growth, and performance insights
          </p>
        </div>
        <div className="flex rounded-lg border border-border bg-muted/30 p-1">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                'rounded-md px-4 py-1.5 text-xs font-medium transition-colors',
                range === r ? 'bg-primary/20 text-foreground' : 'text-muted-foreground'
              )}
            >
              {rangeLabel[r]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title={`Total Revenue (${rangeLabel[range]})`}
          value={totalRevenue}
          change={analyticsSummary.revenueChange}
          icon={DollarSign}
          format="currency"
          accent="purple"
        />
        <MetricCard
          title="Avg. Revenue / Fan"
          value={analyticsSummary.avgRevenuePerFan}
          change={analyticsSummary.arpfChange}
          icon={Users}
          format="plain"
          accent="pink"
        />
        <MetricCard
          title="Conversion Rate"
          value={analyticsSummary.conversionRate}
          change={analyticsSummary.conversionChange}
          icon={Percent}
          format="percent"
        />
        <MetricCard
          title="Retention Rate"
          value={analyticsSummary.retentionRate}
          change={analyticsSummary.retentionChange}
          icon={Heart}
          format="percent"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="gradient-border">
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
            <CardDescription>PPV, subscriptions, tips & customs (30d)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {revenueBreakdown.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(0, 0%, 8%)',
                      border: '1px solid hsl(0, 0%, 14%)',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {revenueBreakdown.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-lg bg-muted/20 px-3 py-2 text-sm">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-medium">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fan Growth</CardTitle>
            <CardDescription>Total fans & new subscribers by month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fanGrowthData}>
                  <defs>
                    <linearGradient id="fansGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(280, 80%, 60%)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="hsl(280, 80%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(0, 0%, 8%)',
                      border: '1px solid hsl(0, 0%, 14%)',
                      borderRadius: '8px',
                    }}
                  />
                  <Area type="monotone" dataKey="fans" stroke="hsl(280, 80%, 60%)" fill="url(#fansGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Revenue by Source</CardTitle>
            <CardDescription>Stacked breakdown over 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(0, 0%, 8%)',
                      border: '1px solid hsl(0, 0%, 14%)',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Legend />
                  <Bar dataKey="ppv" stackId="a" fill="hsl(280, 80%, 60%)" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="subs" stackId="a" fill="hsl(320, 85%, 58%)" />
                  <Bar dataKey="tips" stackId="a" fill="hsl(260, 70%, 55%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Countries</CardTitle>
            <CardDescription>By fan count & revenue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {topCountries.map((c, i) => (
              <div key={c.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">#{i + 1}</span>
                    {c.country}
                  </span>
                  <span className="font-medium">{formatCurrency(c.revenue)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{ width: `${c.percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground w-10">{c.percentage}%</span>
                </div>
                <p className="text-[10px] text-muted-foreground">{formatNumber(c.fans)} fans</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Best Performing Content</CardTitle>
          <CardDescription>Top posts by revenue this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Post</th>
                  <th className="pb-3 font-medium">Platform</th>
                  <th className="pb-3 font-medium text-right">Earnings</th>
                  <th className="pb-3 font-medium text-right">Views</th>
                  <th className="pb-3 font-medium text-right">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {topPosts.map((post) => (
                  <tr key={post.id} className="border-b border-border/40 hover:bg-muted/20">
                    <td className="py-3 font-medium">{post.title}</td>
                    <td className="py-3">
                      <PlatformIcon platform={post.platform as Platform} size="sm" showLabel />
                    </td>
                    <td className="py-3 text-right text-emerald-400">{formatCurrency(post.earnings)}</td>
                    <td className="py-3 text-right text-muted-foreground">{formatNumber(post.views)}</td>
                    <td className="py-3 text-right">{post.engagement}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
