import { useState, useRef, useEffect } from 'react'
import { Sparkles, Zap, MessageSquare, TrendingUp, Wand2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChatMessage } from '@/components/ai/ChatMessage'
import { ChatInput } from '@/components/ai/ChatInput'
import { SuggestedPrompts } from '@/components/ai/SuggestedPrompts'
import { aiChatHistory, aiExtendedPrompts } from '@/data/mockData'
import { usePersistedState } from '@/hooks/usePersistedState'
import { STORAGE_KEYS } from '@/lib/storage'
import { useToast } from '@/context/ToastContext'
import { Button } from '@/components/ui/button'
import type { ChatMessage as ChatMessageType } from '@/types'

const quickTools = [
  { icon: MessageSquare, label: 'Fan Reply', desc: 'Craft the perfect response' },
  { icon: TrendingUp, label: 'Content Strategy', desc: '7-day planning' },
  { icon: Wand2, label: 'Caption Generator', desc: 'Spicy & engaging copy' },
  { icon: Zap, label: 'PPV Optimizer', desc: 'Pricing & timing tips' },
]

function mockAssistantReply(userMessage: string): string {
  const lower = userMessage.toLowerCase()
  if (lower.includes('caption') || lower.includes('spicy')) {
    return "Here are 3 more caption ideas:\n\n• \"Late night energy only ✨\"\n• \"Your feed just got an upgrade\"\n• \"Tap in before it's gone — you know the drill\""
  }
  if (lower.includes('fan') || lower.includes('reply')) {
    return 'Try this reply:\n\n"Hey babe! Thanks so much for the love 💜 I really appreciate you — stay tuned, something special is coming your way soon!"'
  }
  if (lower.includes('strategy') || lower.includes('7 day')) {
    return "Here's a quick 7-day content strategy:\n\nMon: Teaser on X\nTue: Story on IG\nWed: PPV drop on OF\nThu: Behind-the-scenes on Fansly\nFri: Fan Q&A thread\nSat: Bundle promo\nSun: Rest + plan next week"
  }
  return "Got it! I'm analyzing your request. For more tailored suggestions, try asking about captions, fan replies, or your weekly content plan."
}

export function AIAssistant() {
  const [messages, setMessages] = usePersistedState<ChatMessageType[]>(
    STORAGE_KEYS.aiMessages,
    aiChatHistory
  )
  const { toast } = useToast()
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    const userMsg: ChatMessageType = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const assistantMsg: ChatMessageType = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: mockAssistantReply(trimmed),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, assistantMsg])
      setIsTyping(false)
    }, 900)
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-6 animate-slide-up lg:flex-row">
      <div className="hidden w-72 shrink-0 space-y-4 lg:block">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-5 w-5 text-primary" />
              Quick Tools
            </CardTitle>
            <CardDescription>Jump into common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickTools.map((tool) => (
              <button
                key={tool.label}
                type="button"
                onClick={() => sendMessage(`Help me with ${tool.label.toLowerCase()}`)}
                className="flex w-full items-center gap-3 rounded-lg border border-border/50 bg-muted/20 p-3 text-left transition-all hover:border-primary/30 hover:bg-primary/10"
              >
                <tool.icon className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">{tool.label}</p>
                  <p className="text-xs text-muted-foreground">{tool.desc}</p>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <SuggestedPrompts
          prompts={aiExtendedPrompts.slice(0, 5)}
          onSelect={(p) => {
            setInput(p)
          }}
        />
      </div>

      <Card className="flex min-h-0 flex-1 flex-col overflow-hidden gradient-border">
        <CardHeader className="shrink-0 border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle>CreatorFlow AI</CardTitle>
              <CardDescription>Your creative co-pilot — captions, strategy & fan replies</CardDescription>
            </div>
            <span className="ml-auto flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Online
            </span>
            <Button
              variant="outline"
              size="sm"
              className="ml-2"
              onClick={() => {
                setMessages(aiChatHistory)
                toast('Chat history cleared', 'info')
              }}
            >
              Clear chat
            </Button>
          </div>
        </CardHeader>

        <div className="lg:hidden px-6 pt-4">
          <SuggestedPrompts
            prompts={aiExtendedPrompts.slice(0, 4)}
            onSelect={(p) => sendMessage(p)}
          />
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="glass flex items-center gap-1 rounded-2xl border border-border/60 px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
              </div>
            </div>
          )}
        </div>

        <ChatInput
          value={input}
          onChange={setInput}
          onSend={() => sendMessage(input)}
          disabled={isTyping}
        />
      </Card>
    </div>
  )
}
