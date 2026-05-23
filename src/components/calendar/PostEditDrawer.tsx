import { useState, useEffect } from 'react'
import { X, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { cn } from '@/lib/utils'
import type { ScheduledPost, Platform, PostStatus } from '@/types'

const PLATFORMS: Platform[] = ['OnlyFans', 'Twitter/X', 'Fansly', 'Instagram', 'TikTok']

interface PostEditDrawerProps {
  post: ScheduledPost | null
  onClose: () => void
  onSave: (id: string, updates: Partial<ScheduledPost>) => void
  onDelete: (id: string) => void
}

export function PostEditDrawer({ post, onClose, onSave, onDelete }: PostEditDrawerProps) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [platform, setPlatform] = useState<Platform>('OnlyFans')
  const [status, setStatus] = useState<PostStatus>('scheduled')

  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setDate(post.date)
      setTime(post.time)
      setPlatform(post.platform)
      setStatus(post.status)
    }
  }, [post])

  if (!post) return null

  return (
    <div className="fixed inset-0 z-[55] flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className="relative flex h-full w-full max-w-md flex-col border-l border-border/80 glass-strong animate-slide-up">
        <div className="flex items-center justify-between border-b border-border/60 p-4">
          <h2 className="text-lg font-semibold">Edit Post</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 hover:bg-muted" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          <div>
            <label className="text-sm text-muted-foreground">Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Date</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Time</label>
            <Input value={time} onChange={(e) => setTime(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Platform</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={cn(
                    'rounded-full border px-2 py-1',
                    platform === p ? 'border-primary/50 bg-primary/15' : 'border-border'
                  )}
                >
                  <PlatformIcon platform={p} size="sm" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as PostStatus)}
              className="mt-1.5 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm"
            >
              <option value="scheduled">Scheduled</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 border-t border-border/60 p-4">
          <Button
            variant="destructive"
            size="sm"
            className="gap-1"
            onClick={() => {
              onDelete(post.id)
              onClose()
            }}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              onSave(post.id, { title, date, time, platform, status })
              onClose()
            }}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
