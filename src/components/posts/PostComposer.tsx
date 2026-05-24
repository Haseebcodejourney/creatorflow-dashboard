import { useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import { cn } from '@/lib/utils'
import type { Platform, PostStatus } from '@/types'
import type { NewPostInput } from '@/hooks/useScheduledPosts'

const PLATFORMS: Platform[] = ['OnlyFans', 'Twitter/X', 'Fansly', 'Instagram', 'TikTok']
const POST_TYPES = ['ppv', 'teaser', 'story', 'bundle'] as const

interface PostComposerProps {
  onSubmit: (input: NewPostInput) => void
  onCancel?: () => void
  submitLabel?: string
  showPreview?: boolean
}

function defaultDateTime() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const date = d.toISOString().slice(0, 10)
  const time = '20:00'
  return { date, datetime: `${date}T${time}` }
}

export function PostComposer({
  onSubmit,
  onCancel,
  submitLabel = 'Schedule Post',
  showPreview = true,
}: PostComposerProps) {
  const defaults = defaultDateTime()
  const [title, setTitle] = useState('')
  const [caption, setCaption] = useState('')
  const [platform, setPlatform] = useState<Platform>('OnlyFans')
  const [postType, setPostType] = useState<(typeof POST_TYPES)[number]>('teaser')
  const [price, setPrice] = useState('')
  const [status, setStatus] = useState<PostStatus>('scheduled')
  const [datetime, setDatetime] = useState(defaults.datetime)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const next: Record<string, string> = {}
    if (!title.trim()) next.title = 'Title is required'
    if (!datetime) next.datetime = 'Schedule date is required'
    if (postType === 'ppv' && price && Number(price) < 0) next.price = 'Invalid price'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const [date, timePart] = datetime.split('T')
    const time = timePart
      ? new Date(datetime).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      : '12:00 PM'

    onSubmit({
      title: title.trim(),
      caption: caption.trim(),
      date,
      time,
      platform,
      status,
      type: postType,
      price: price ? Number(price) : undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Title *</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Midnight PPV Drop"
              className={cn('mt-1.5', errors.title && 'border-red-500/50')}
            />
            {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write your caption..."
              rows={4}
              className="mt-1.5 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Platform</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={cn(
                    'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all',
                    platform === p
                      ? 'border-primary/50 bg-primary/15 text-foreground'
                      : 'border-border text-muted-foreground hover:border-primary/40'
                  )}
                >
                  <PlatformIcon platform={p} size="sm" />
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Post type</label>
              <select
                value={postType}
                onChange={(e) => setPostType(e.target.value as (typeof POST_TYPES)[number])}
                className="mt-1.5 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {POST_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
            {postType === 'ppv' && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">PPV Price ($)</label>
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="24.99"
                  className="mt-1.5"
                />
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Schedule *</label>
              <Input
                type="datetime-local"
                value={datetime}
                onChange={(e) => setDatetime(e.target.value)}
                className={cn('mt-1.5', errors.datetime && 'border-red-500/50')}
              />
              {errors.datetime && <p className="mt-1 text-xs text-red-400">{errors.datetime}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
                className="mt-1.5 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="scheduled">Scheduled</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-border/80 bg-muted/15 p-8 text-center">
            <ImagePlus className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">Drag media here or click to upload</p>
            <p className="text-xs text-muted-foreground/70">Images & video (UI preview only)</p>
            <Button type="button" variant="outline" size="sm" className="mt-3">
              Choose Files
            </Button>
          </div>
        </div>

        {showPreview && (
          <div className="rounded-xl border border-border/60 bg-muted/10 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Preview</p>
            <div className="mt-4 aspect-[4/5] max-h-[320px] rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <PlatformIcon platform={platform} size="md" />
            </div>
            <h3 className="mt-4 font-semibold">{title || 'Post title'}</h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
              {caption || 'Your caption will appear here...'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-full bg-muted px-2 py-0.5 capitalize">{postType}</span>
              {price && <span className="rounded-full bg-primary/15 px-2 py-0.5">${price}</span>}
              <span className="rounded-full bg-muted px-2 py-0.5 capitalize">{status}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3 justify-end border-t border-border/60 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  )
}
