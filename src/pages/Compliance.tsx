import { ShieldCheck, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { complianceItems as initialItems } from '@/data/mockCompliance'
import { usePersistedState } from '@/hooks/usePersistedState'
import { STORAGE_KEYS } from '@/lib/storage'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/utils'
import type { ComplianceItem } from '@/types'

const categoryLabels: Record<ComplianceItem['category'], string> = {
  legal: 'Legal',
  verification: 'Verification',
  platform: 'Platform',
  tax: 'Tax & Business',
}

const priorityVariant = {
  high: 'warning' as const,
  medium: 'default' as const,
  low: 'outline' as const,
}

export function Compliance() {
  const [items, setItems] = usePersistedState<ComplianceItem[]>(
    STORAGE_KEYS.compliance,
    initialItems
  )
  const { toast } = useToast()

  const completed = items.filter((i) => i.completed).length
  const progress = Math.round((completed / items.length) * 100)

  const toggle = (id: string) => {
    setItems((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
      const item = next.find((i) => i.id === id)
      if (item) {
        toast(item.completed ? `Completed: ${item.title}` : `Reopened: ${item.title}`, 'success')
      }
      return next
    })
  }

  const grouped = items.reduce<Record<string, ComplianceItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {})

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Compliance Checklist</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Age verification, 2257 records, platform policies & tax requirements
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Compliance Score</p>
              <p className="text-3xl font-bold">{progress}%</p>
            </div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {completed} of {items.length} items complete
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-3xl font-bold">{completed}</p>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-8 w-8 text-amber-400" />
            <div>
              <p className="text-sm text-muted-foreground">Pending / Due</p>
              <p className="text-3xl font-bold">{items.length - completed}</p>
            </div>
          </div>
        </Card>
      </div>

      {Object.entries(grouped).map(([category, categoryItems]) => (
        <Card key={category}>
          <CardHeader>
            <CardTitle>{categoryLabels[category as ComplianceItem['category']]}</CardTitle>
            <CardDescription>
              {categoryItems.filter((i) => i.completed).length} of {categoryItems.length} complete
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categoryItems.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'flex items-start gap-4 rounded-xl border p-4 transition-all',
                  item.completed
                    ? 'border-emerald-500/20 bg-emerald-500/5'
                    : 'border-border/60 bg-muted/15 hover:border-primary/20'
                )}
              >
                <Switch checked={item.completed} onCheckedChange={() => toggle(item.id)} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={cn(
                        'font-medium',
                        item.completed && 'text-muted-foreground line-through'
                      )}
                    >
                      {item.title}
                    </h3>
                    <Badge variant={priorityVariant[item.priority]} className="capitalize">
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  {item.dueDate && !item.completed && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-amber-400">
                      <Clock className="h-3 w-3" />
                      Due {new Date(item.dueDate).toLocaleDateString('default', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  )}
                </div>
                {item.completed && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <Card className="border-amber-500/20 bg-amber-500/5 p-4">
        <p className="text-sm text-amber-200/90">
          <strong>Disclaimer:</strong> This checklist is for organizational purposes only and does not constitute legal advice. Consult a qualified attorney for compliance requirements in your jurisdiction.
        </p>
      </Card>
    </div>
  )
}
