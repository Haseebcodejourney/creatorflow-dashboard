import { Sparkles } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { creator } from '@/data/mockData'
import { cn } from '@/lib/utils'
import type { ChatMessage as ChatMessageType } from '@/types'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        'flex gap-3 animate-slide-up',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {isUser ? (
        <Avatar src={creator.avatar} alt={creator.name} size="sm" />
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
      )}

      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%]',
          isUser
            ? 'bg-gradient-to-br from-primary/25 to-secondary/15 border border-primary/20 text-foreground'
            : 'glass border border-border/60 text-foreground'
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <p
          className={cn(
            'mt-2 text-[10px] text-muted-foreground',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {message.timestamp}
        </p>
      </div>
    </div>
  )
}
