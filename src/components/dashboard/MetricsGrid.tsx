import { DollarSign, Users, Tag, Heart } from 'lucide-react'
import { MetricCard } from './MetricCard'
import { metrics } from '@/data/mockData'

export function MetricsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        title="Total Earnings (30d)"
        value={metrics.totalEarnings30d}
        change={metrics.earningsChange}
        icon={DollarSign}
        format="currency"
        accent="purple"
      />
      <MetricCard
        title="Fans"
        value={metrics.fans}
        change={metrics.fansChange}
        icon={Users}
        format="number"
        accent="pink"
      />
      <MetricCard
        title="Avg. PPV"
        value={metrics.avgPpv}
        change={metrics.ppvChange}
        icon={Tag}
        format="currency"
      />
      <MetricCard
        title="Engagement Rate"
        value={metrics.engagementRate}
        change={metrics.engagementChange}
        icon={Heart}
        format="percent"
      />
    </div>
  )
}
