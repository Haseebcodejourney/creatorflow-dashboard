import { type KeyboardEvent } from 'react'
import { Send, Paperclip, Mic } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({
  value,
  onChange,
  onSend,
  disabled,
  placeholder = 'Ask CreatorFlow AI anything...',
}: ChatInputProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="border-t border-border/60 bg-card/80 p-4 backdrop-blur-xl">
      <div className="relative flex items-end gap-2 rounded-xl border border-border/80 bg-muted/30 p-2 focus-within:ring-2 focus-within:ring-ring">
        <div className="flex gap-1 pb-2 pl-1">
          <button
            type="button"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Attach file"
          >
            <Paperclip className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Voice input"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          rows={1}
          className={cn(
            'max-h-32 min-h-[44px] flex-1 resize-none bg-transparent py-3 text-sm',
            'placeholder:text-muted-foreground focus:outline-none disabled:opacity-50'
          )}
        />

        <Button
          size="icon"
          disabled={disabled || !value.trim()}
          onClick={onSend}
          className="mb-1 shrink-0"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">
        AI responses are suggestions only. Review before posting.
      </p>
    </div>
  )
}
