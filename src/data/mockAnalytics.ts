import type { CountryStat } from '@/types'

export const revenueBreakdown = [
  { name: 'PPV', value: 14200, color: 'hsl(280, 80%, 60%)' },
  { name: 'Subscriptions', value: 9840, color: 'hsl(320, 85%, 58%)' },
  { name: 'Tips', value: 3210, color: 'hsl(260, 70%, 55%)' },
  { name: 'Customs', value: 1200, color: 'hsl(340, 75%, 52%)' },
]

export const fanGrowthData = [
  { month: 'Dec', fans: 10200, newFans: 420 },
  { month: 'Jan', fans: 10680, newFans: 480 },
  { month: 'Feb', fans: 11050, newFans: 370 },
  { month: 'Mar', fans: 11420, newFans: 370 },
  { month: 'Apr', fans: 11890, newFans: 470 },
  { month: 'May', fans: 12480, newFans: 590 },
]

export const monthlyRevenueData = [
  { month: 'Dec', ppv: 11200, subs: 8400, tips: 2100 },
  { month: 'Jan', ppv: 12400, subs: 8900, tips: 2400 },
  { month: 'Feb', ppv: 11800, subs: 9200, tips: 2200 },
  { month: 'Mar', ppv: 13100, subs: 9500, tips: 2800 },
  { month: 'Apr', ppv: 13800, subs: 9600, tips: 3000 },
  { month: 'May', ppv: 14200, subs: 9840, tips: 3210 },
]

export const topCountries: CountryStat[] = [
  { country: 'United States', code: 'US', fans: 4820, revenue: 12400, percentage: 38.6 },
  { country: 'United Kingdom', code: 'GB', fans: 1890, revenue: 4820, percentage: 15.1 },
  { country: 'Canada', code: 'CA', fans: 1240, revenue: 3210, percentage: 10.0 },
  { country: 'Australia', code: 'AU', fans: 980, revenue: 2540, percentage: 7.9 },
  { country: 'Germany', code: 'DE', fans: 760, revenue: 1980, percentage: 6.2 },
  { country: 'France', code: 'FR', fans: 620, revenue: 1620, percentage: 5.0 },
]

export const analyticsSummary = {
  totalRevenue30d: 28450,
  revenueChange: 18.4,
  avgRevenuePerFan: 2.28,
  arpfChange: 8.2,
  conversionRate: 4.8,
  conversionChange: 0.6,
  retentionRate: 87.3,
  retentionChange: -1.1,
}
