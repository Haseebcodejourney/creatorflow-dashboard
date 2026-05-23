import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { earningsChartData } from '@/data/mockData'
import { formatCurrency } from '@/lib/utils'

export function EarningsChart() {
  return (
    <Card className="gradient-border overflow-hidden">
      <CardHeader>
        <CardTitle>Recent Earnings</CardTitle>
        <CardDescription>Revenue over the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={earningsChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(280, 80%, 60%)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(320, 85%, 58%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 14%)" vertical={false} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(0, 0%, 55%)', fontSize: 11 }}
                tickFormatter={(v) => `$${v >= 1000 ? `${v / 1000}k` : v}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(0, 0%, 8%)',
                  border: '1px solid hsl(0, 0%, 14%)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
                }}
                labelStyle={{ color: 'hsl(0, 0%, 95%)' }}
                formatter={(value: number) => [formatCurrency(value), 'Earnings']}
              />
              <Area
                type="monotone"
                dataKey="earnings"
                stroke="hsl(320, 85%, 58%)"
                strokeWidth={2}
                fill="url(#earningsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
