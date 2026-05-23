import { Plus } from 'lucide-react'
import { useLayout } from '@/context/LayoutContext'
import { cn } from '@/lib/utils'

export function FloatingActionButton() {
  const { setCreatePostOpen } = useLayout()

  return (
    <button
      type="button"
      onClick={() => setCreatePostOpen(true)}
      className={cn(
        'fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full',
        'bg-gradient-to-br from-primary to-secondary text-white shadow-glow',
        'transition-all duration-300 hover:scale-105 hover:shadow-glow-pink active:scale-95',
        'hidden lg:flex lg:bottom-8 lg:right-8'
      )}
      aria-label="Create new post"
    >
      <Plus className="h-6 w-6" />
    </button>
  )
}
