import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader'
import { MetricsGrid } from '@/components/dashboard/MetricsGrid'
import { EarningsChart } from '@/components/dashboard/EarningsChart'
import { UpcomingContent } from '@/components/dashboard/UpcomingContent'
import { AIAssistantBox } from '@/components/dashboard/AIAssistantBox'
import { TopPerformingPosts } from '@/components/dashboard/TopPerformingPosts'

export function Dashboard() {
  return (
    <div className="space-y-6 animate-slide-up">
      <WelcomeHeader />
      <MetricsGrid />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EarningsChart />
        </div>
        <UpcomingContent />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <AIAssistantBox />
        </div>
        <div className="lg:col-span-2">
          <TopPerformingPosts />
        </div>
      </div>
    </div>
  )
}
