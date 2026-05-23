import { createContext, useContext, type ReactNode } from 'react'
import { useScheduledPosts } from '@/hooks/useScheduledPosts'

type PostsContextValue = ReturnType<typeof useScheduledPosts>

const PostsContext = createContext<PostsContextValue | null>(null)

export function PostsProvider({ children }: { children: ReactNode }) {
  const value = useScheduledPosts()
  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
}

export function usePosts() {
  const ctx = useContext(PostsContext)
  if (!ctx) throw new Error('usePosts must be used within PostsProvider')
  return ctx
}
