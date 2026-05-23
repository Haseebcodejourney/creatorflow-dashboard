import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useLayout } from '@/context/LayoutContext'
import { usePosts } from '@/context/PostsContext'
import { useToast } from '@/context/ToastContext'
import { PostComposer } from '@/components/posts/PostComposer'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CreatePostModal() {
  const { createPostOpen, setCreatePostOpen } = useLayout()
  const { addPost } = usePosts()
  const { toast } = useToast()
  const navigate = useNavigate()

  if (!createPostOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setCreatePostOpen(false)}
        aria-hidden
      />
      <div
        className={cn(
          'relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border/80',
          'glass-strong shadow-glow'
        )}
        role="dialog"
        aria-modal
        aria-labelledby="create-post-title"
      >
        <div className="flex items-center justify-between border-b border-border/60 p-4">
          <h2 id="create-post-title" className="text-xl font-semibold">
            Quick Create Post
          </h2>
          <button
            type="button"
            onClick={() => setCreatePostOpen(false)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4">
          <PostComposer
            showPreview={false}
            submitLabel="Schedule"
            onCancel={() => setCreatePostOpen(false)}
            onSubmit={(input) => {
              addPost(input)
              toast(`"${input.title}" scheduled`, 'success')
              setCreatePostOpen(false)
            }}
          />
        </div>

        <div className="border-t border-border/60 p-4">
          <Button
            variant="ghost"
            className="w-full text-primary"
            onClick={() => {
              setCreatePostOpen(false)
              navigate('/create')
            }}
          >
            Open full composer →
          </Button>
        </div>
      </div>
    </div>
  )
}
