import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Send, Sparkles, Mail, Inbox, User } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { messageThreads as defaultThreads, aiReplySuggestions, massTemplates } from '@/data/mockMessages'
import { fans } from '@/data/mockFans'
import { usePersistedState } from '@/hooks/usePersistedState'
import { STORAGE_KEYS } from '@/lib/storage'
import { useToast } from '@/context/ToastContext'
import { cn, formatCurrency } from '@/lib/utils'
import type { MessageThread } from '@/types'

type Tab = 'inbox' | 'templates'
type InboxFilter = 'all' | 'unread' | 'vip'

const tierBadge = {
  vip: 'secondary' as const,
  subscriber: 'default' as const,
  free: 'outline' as const,
}

export function Messages() {
  const [threads, setThreads] = usePersistedState<MessageThread[]>(
    STORAGE_KEYS.messageThreads,
    defaultThreads
  )
  const { toast } = useToast()
  const [selectedId, setSelectedId] = useState(threads[0]?.id ?? '')
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<Tab>('inbox')
  const [inboxFilter, setInboxFilter] = useState<InboxFilter>('all')
  const [reply, setReply] = useState('')
  const [selectedSuggestion, setSelectedSuggestion] = useState<number | null>(null)

  const selected = threads.find((t) => t.id === selectedId)
  const fanProfile = fans.find(
    (f) => selected && f.handle.toLowerCase() === selected.fanHandle.toLowerCase()
  )

  const filtered = threads.filter((t) => {
    const matchSearch =
      t.fanName.toLowerCase().includes(search.toLowerCase()) ||
      t.fanHandle.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      inboxFilter === 'all' ||
      (inboxFilter === 'unread' && t.unread > 0) ||
      (inboxFilter === 'vip' && t.tier === 'vip')
    return matchSearch && matchFilter
  })

  const applySuggestion = (text: string, index: number) => {
    setReply(text)
    setSelectedSuggestion(index)
  }

  const sendReply = () => {
    const text = reply.trim()
    if (!text || !selectedId) return

    const newMsg = {
      id: `m-${Date.now()}`,
      sender: 'creator' as const,
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedId
          ? {
              ...t,
              messages: [...t.messages, newMsg],
              lastMessage: text,
              timestamp: 'Just now',
              unread: 0,
            }
          : t
      )
    )
    setReply('')
    setSelectedSuggestion(null)
    toast('Message sent', 'success')
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Fan Messaging</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Inbox, AI reply suggestions, and mass messaging templates
        </p>
      </div>

      <div className="flex gap-2 border-b border-border/60 pb-2">
        <button
          type="button"
          onClick={() => setTab('inbox')}
          className={cn(
            'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
            tab === 'inbox' ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Inbox className="h-4 w-4" />
          Inbox
          <Badge variant="secondary" className="ml-1">
            {threads.reduce((s, t) => s + t.unread, 0)}
          </Badge>
        </button>
        <button
          type="button"
          onClick={() => setTab('templates')}
          className={cn(
            'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
            tab === 'templates' ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Mail className="h-4 w-4" />
          Mass Templates
        </button>
      </div>

      {tab === 'templates' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {massTemplates.map((template) => (
            <Card
              key={template.id}
              className="p-5 transition-all hover:border-primary/30 hover:shadow-glow"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold">{template.title}</h3>
                <Badge variant="outline" className="capitalize shrink-0">
                  {template.category}
                </Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-4">{template.content}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  Edit
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => toast(`"${template.title}" queued for mass send`, 'info')}
                >
                  Send Mass DM
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid h-[calc(100vh-14rem)] min-h-[500px] gap-4 lg:grid-cols-12">
          <Card className="flex flex-col overflow-hidden lg:col-span-3">
            <div className="space-y-2 border-b border-border/60 p-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search fans..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-muted/30"
                />
              </div>
              <div className="flex gap-1">
                {(['all', 'unread', 'vip'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setInboxFilter(f)}
                    className={cn(
                      'flex-1 rounded-md py-1 text-[10px] font-medium capitalize',
                      inboxFilter === f ? 'bg-primary/15 text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filtered.map((thread) => (
                <ThreadRow
                  key={thread.id}
                  thread={thread}
                  active={thread.id === selectedId}
                  onClick={() => setSelectedId(thread.id)}
                />
              ))}
            </div>
          </Card>

          <Card className="flex flex-col overflow-hidden lg:col-span-6">
            {selected ? (
              <>
                <div className="flex items-center gap-3 border-b border-border/60 p-4">
                  <Avatar src={selected.avatar} alt={selected.fanName} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{selected.fanName}</p>
                    <p className="text-xs text-muted-foreground">{selected.fanHandle}</p>
                  </div>
                  <PlatformIcon platform={selected.platform} size="sm" showLabel />
                  <Badge variant={tierBadge[selected.tier]} className="capitalize">
                    {selected.tier}
                  </Badge>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {selected.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm',
                        msg.sender === 'fan'
                          ? 'bg-muted/50 text-foreground'
                          : 'ml-auto bg-gradient-to-br from-primary/25 to-secondary/15 border border-primary/20'
                      )}
                    >
                      {msg.content}
                      <p className="mt-1 text-[10px] text-muted-foreground">{msg.timestamp}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border/60 p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your reply..."
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendReply()}
                      className="flex-1"
                    />
                    <Button size="icon" aria-label="Send" onClick={sendReply}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center text-muted-foreground">
                Select a conversation
              </div>
            )}
          </Card>

          <Card className="flex flex-col overflow-hidden lg:col-span-3">
            {fanProfile && (
              <div className="border-b border-border/60 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <User className="h-4 w-4 text-primary" />
                  Fan Profile
                </h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  Spent: {fanProfile.totalSpent > 0 ? formatCurrency(fanProfile.totalSpent) : '—'}
                </p>
                <Link
                  to={`/fans/${fanProfile.id}`}
                  className="mt-2 inline-block text-xs text-primary hover:underline"
                >
                  View full profile →
                </Link>
              </div>
            )}
            <div className="border-b border-border/60 p-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Reply Suggestions
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Click to use in your reply
              </p>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto p-4">
              {aiReplySuggestions.map((text, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => applySuggestion(text, i)}
                  className={cn(
                    'w-full rounded-xl border p-3 text-left text-xs leading-relaxed transition-all',
                    selectedSuggestion === i
                      ? 'border-primary/50 bg-primary/10'
                      : 'border-border/60 bg-muted/20 hover:border-primary/30 hover:bg-primary/5'
                  )}
                >
                  {text}
                </button>
              ))}
            </div>
            <div className="border-t border-border/60 p-4">
              <Button
                variant="glass"
                className="w-full gap-2"
                size="sm"
                onClick={() => toast('New suggestions generated', 'info')}
              >
                <Sparkles className="h-4 w-4" />
                Generate More
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

function ThreadRow({
  thread,
  active,
  onClick,
}: {
  thread: MessageThread
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-start gap-3 border-b border-border/40 p-4 text-left transition-colors',
        active ? 'bg-primary/10' : 'hover:bg-muted/30'
      )}
    >
      <Avatar src={thread.avatar} alt={thread.fanName} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium">{thread.fanName}</span>
          <span className="shrink-0 text-[10px] text-muted-foreground">{thread.timestamp}</span>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{thread.lastMessage}</p>
      </div>
      {thread.unread > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-[10px] font-bold text-white">
          {thread.unread}
        </span>
      )}
    </button>
  )
}
