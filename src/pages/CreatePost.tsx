import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { PostComposer } from '@/components/posts/PostComposer'
import { usePosts } from '@/context/PostsContext'
import { useToast } from '@/context/ToastContext'

export function CreatePost() {
  const navigate = useNavigate()
  const { addPost } = usePosts()
  const { toast } = useToast()

  return (
    <div className="mx-auto max-w-5xl space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Create Post</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Compose and schedule content across your platforms
        </p>
      </div>

      <Card className="gradient-border">
        <CardHeader>
          <CardTitle>Post Composer</CardTitle>
          <CardDescription>All fields save locally until you connect a backend</CardDescription>
        </CardHeader>
        <CardContent>
          <PostComposer
            onSubmit={(input) => {
              addPost(input)
              toast(`"${input.title}" saved to your calendar`, 'success')
              navigate('/calendar')
            }}
            onCancel={() => navigate(-1)}
            submitLabel="Schedule Post"
          />
        </CardContent>
      </Card>
    </div>
  )
}
