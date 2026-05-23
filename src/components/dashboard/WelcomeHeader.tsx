import { Sparkles } from 'lucide-react'
import { creator } from '@/data/mockData'
import { Badge } from '@/components/ui/badge'

export function WelcomeHeader() {
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{greeting},</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome back, <span className="gradient-text">{creator.name.split(' ')[0]}</span>
        </h1>
        <p className="mt-2 max-w-lg text-muted-foreground">
          Your creator empire is thriving. Here&apos;s what&apos;s happening across your platforms today.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="secondary" className="gap-1.5 px-3 py-1">
          <Sparkles className="h-3 w-3" />
          {creator.tier}
        </Badge>
        <span className="text-sm text-muted-foreground">{creator.handle}</span>
      </div>
    </div>
  )
}
