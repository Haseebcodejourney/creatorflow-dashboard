import { Instagram } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Platform } from '@/types'

const platformConfig: Record<
  Platform,
  { label: string; className: string; icon?: 'instagram' | 'x' | 'tiktok' }
> = {
  OnlyFans: { label: 'OF', className: 'bg-[#00AFF0]/20 text-[#00AFF0] border-[#00AFF0]/30' },
  'Twitter/X': { label: '𝕏', className: 'bg-foreground/10 text-foreground border-foreground/20' },
  Fansly: { label: 'F', className: 'bg-violet-500/20 text-violet-400 border-violet-500/30' },
  Instagram: { label: '', className: 'bg-pink-500/20 text-pink-400 border-pink-500/30', icon: 'instagram' },
  TikTok: { label: '♪', className: 'bg-foreground/10 text-foreground border-foreground/25', icon: 'tiktok' },
}

interface PlatformIconProps {
  platform: Platform
  size?: 'sm' | 'md'
  showLabel?: boolean
  className?: string
}

const sizeMap = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
}

export function PlatformIcon({
  platform,
  size = 'sm',
  showLabel = false,
  className,
}: PlatformIconProps) {
  const config = platformConfig[platform]

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className={cn(
          'flex shrink-0 items-center justify-center rounded-md border font-bold',
          sizeMap[size],
          config.className
        )}
        title={platform}
      >
        {config.icon === 'instagram' ? (
          <Instagram className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />
        ) : (
          config.label
        )}
      </div>
      {showLabel && <span className="text-xs text-muted-foreground">{platform}</span>}
    </div>
  )
}

export function PlatformBadge({ platform }: { platform: Platform }) {
  const config = platformConfig[platform]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium',
        config.className
      )}
    >
      <PlatformIcon platform={platform} size="sm" />
      {platform}
    </span>
  )
}
