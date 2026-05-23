import { useCallback } from 'react'
import { scheduledPosts as defaultPosts } from '@/data/mockData'
import { STORAGE_KEYS } from '@/lib/storage'
import { usePersistedState } from '@/hooks/usePersistedState'
import type { ScheduledPost, Platform, PostStatus } from '@/types'

export interface NewPostInput {
  title: string
  caption?: string
  date: string
  time: string
  platform: Platform
  status: PostStatus
  type?: ScheduledPost['type']
  price?: number
}

export function useScheduledPosts() {
  const [posts, setPosts] = usePersistedState<ScheduledPost[]>(STORAGE_KEYS.posts, defaultPosts)

  const addPost = useCallback((input: NewPostInput) => {
    const post: ScheduledPost = {
      id: `p-${Date.now()}`,
      title: input.title,
      date: input.date,
      time: input.time,
      platform: input.platform,
      status: input.status,
      type: input.type ?? 'teaser',
    }
    setPosts((prev) => [...prev, post])
    return post
  }, [setPosts])

  const updatePost = useCallback((id: string, updates: Partial<ScheduledPost>) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }, [setPosts])

  const deletePost = useCallback((id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id))
  }, [setPosts])

  return { posts, setPosts, addPost, updatePost, deletePost }
}
