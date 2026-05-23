import { Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SuggestedPromptsProps {
  prompts: string[]
  onSelect: (prompt: string) => void
  className?: string
}

export function SuggestedPrompts({ prompts, onSelect, className }: SuggestedPromptsProps) {
  return (
    <div className={cn('space-y-3', className)}>
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        Suggested prompts
      </p>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelect(prompt)}
            className="rounded-full border border-border/80 bg-muted/25 px-3 py-2 text-left text-xs text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-foreground hover:shadow-[0_0_16px_-6px_hsl(var(--glow-purple)/0.35)]"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  )
}
