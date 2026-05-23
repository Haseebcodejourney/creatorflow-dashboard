import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

export function Avatar({ src, alt, fallback, className, size = 'md' }: AvatarProps) {
  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-primary/30',
        sizeClasses[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt ?? 'Avatar'} className="h-full w-full object-cover" />
      ) : (
        <span className="bg-gradient-to-br from-primary to-secondary font-semibold text-white">
          {fallback?.slice(0, 2).toUpperCase() ?? '??'}
        </span>
      )}
    </div>
  )
}
