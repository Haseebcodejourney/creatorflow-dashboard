import { Sparkles, Send, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { aiSuggestedPrompts } from '@/data/mockData'
import { useState } from 'react'

export function AIAssistantBox() {
  const [prompt, setPrompt] = useState('')

  return (
    <Card className="h-full border-primary/20 bg-gradient-to-br from-primary/5 via-card to-secondary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          AI Assistant
        </CardTitle>
        <CardDescription>Your creative co-pilot — ask anything</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {aiSuggestedPrompts.slice(0, 3).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrompt(p)}
              className="rounded-full border border-border/80 bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-foreground"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask CreatorFlow AI anything..."
            rows={3}
            className="w-full resize-none rounded-xl border border-border bg-muted/30 px-4 py-3 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="button"
            className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-white transition-opacity hover:opacity-90"
            aria-label="Send prompt"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        <Link to="/ai">
          <Button variant="ghost" className="w-full gap-2 text-primary hover:text-primary">
            Open full AI Assistant
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
