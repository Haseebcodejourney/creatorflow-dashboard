import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MessageSquare, DollarSign, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { fans } from '@/data/mockFans'
import { usePersistedState } from '@/hooks/usePersistedState'
import { STORAGE_KEYS } from '@/lib/storage'
import { useToast } from '@/context/ToastContext'
import { formatCurrency } from '@/lib/utils'

export function FanDetail() {
  const { id } = useParams<{ id: string }>()
  const fan = fans.find((f) => f.id === id)
  const { toast } = useToast()
  const [notes, setNotes] = usePersistedState<Record<string, string>>(STORAGE_KEYS.fanNotes, {})

  if (!fan) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground">Fan not found</p>
        <Link to="/fans" className="mt-4 inline-block text-primary hover:underline">
          ← Back to Fans
        </Link>
      </div>
    )
  }

  const note = notes[fan.id] ?? ''

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-slide-up">
      <Link
        to="/fans"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Fans
      </Link>

      <Card className="gradient-border">
        <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
          <Avatar src={fan.avatar} alt={fan.name} size="lg" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{fan.name}</h1>
            <p className="text-muted-foreground">{fan.handle}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="secondary" className="capitalize">
                {fan.tier}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {fan.status}
              </Badge>
              <PlatformIcon platform={fan.platform} size="sm" showLabel />
            </div>
          </div>
          <Link to="/messages">
            <Button className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Message
            </Button>
          </Link>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <DollarSign className="h-5 w-5 text-emerald-400" />
          <p className="mt-2 text-xs text-muted-foreground">Total Spent</p>
          <p className="text-xl font-bold">
            {fan.totalSpent > 0 ? formatCurrency(fan.totalSpent) : '—'}
          </p>
        </Card>
        <Card className="p-4">
          <Calendar className="h-5 w-5 text-primary" />
          <p className="mt-2 text-xs text-muted-foreground">Joined</p>
          <p className="text-xl font-bold">{fan.joinedDate}</p>
        </Card>
        <Card className="p-4">
          <MessageSquare className="h-5 w-5 text-secondary" />
          <p className="mt-2 text-xs text-muted-foreground">Last Active</p>
          <p className="text-xl font-bold">{fan.lastActive}</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
          <CardDescription>Private notes about this fan (saved locally)</CardDescription>
        </CardHeader>
        <CardContent>
          <textarea
            value={note}
            onChange={(e) => setNotes((prev) => ({ ...prev, [fan.id]: e.target.value }))}
            rows={4}
            placeholder="Add notes about preferences, customs, etc."
            className="w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            className="mt-3"
            size="sm"
            onClick={() => toast('Notes saved', 'success')}
          >
            Save Notes
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
