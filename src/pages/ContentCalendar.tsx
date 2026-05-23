import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { CalendarToolbar, type CalendarView } from '@/components/calendar/CalendarToolbar'
import { MonthGrid } from '@/components/calendar/MonthGrid'
import { WeekView } from '@/components/calendar/WeekView'
import { DayView } from '@/components/calendar/DayView'
import { ScheduledPostsList } from '@/components/calendar/ScheduledPostsList'
import { PostEditDrawer } from '@/components/calendar/PostEditDrawer'
import { usePosts } from '@/context/PostsContext'
import { useToast } from '@/context/ToastContext'
import { PlatformIcon } from '@/components/shared/PlatformIcon'
import type { Platform, ScheduledPost } from '@/types'

const PLATFORMS: Platform[] = ['OnlyFans', 'Twitter/X', 'Fansly', 'Instagram', 'TikTok']

export function ContentCalendar() {
  const navigate = useNavigate()
  const { posts, setPosts, updatePost, deletePost } = usePosts()
  const { toast } = useToast()
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDay, setSelectedDay] = useState(today.getDate())
  const [view, setView] = useState<CalendarView>('month')
  const [statusFilter, setStatusFilter] = useState<'all' | ScheduledPost['status']>('all')
  const [editingPost, setEditingPost] = useState<ScheduledPost | null>(null)

  const monthPosts = useMemo(
    () =>
      posts.filter((p) => {
        const d = new Date(p.date + 'T12:00:00')
        return d.getFullYear() === year && d.getMonth() === month
      }),
    [posts, year, month]
  )

  const mergeMonthPosts = (updatedMonthPosts: ScheduledPost[]) => {
    const ids = new Set(updatedMonthPosts.map((p) => p.id))
    setPosts([...posts.filter((p) => !ids.has(p.id)), ...updatedMonthPosts])
  }

  const goPrevMonth = () => {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else setMonth((m) => m - 1)
  }

  const goNextMonth = () => {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else setMonth((m) => m + 1)
  }

  const goToday = () => {
    setYear(today.getFullYear())
    setMonth(today.getMonth())
    setSelectedDay(today.getDate())
  }

  const handleSavePost = (id: string, updates: Partial<ScheduledPost>) => {
    updatePost(id, updates)
    toast('Post updated', 'success')
  }

  const handleDeletePost = (id: string) => {
    deletePost(id)
    toast('Post deleted', 'info')
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <CalendarToolbar
        year={year}
        month={month}
        view={view}
        onViewChange={setView}
        onPrevMonth={goPrevMonth}
        onNextMonth={goNextMonth}
        onToday={goToday}
        onCreatePost={() => navigate('/create')}
      />

      <div className="flex flex-wrap gap-3">
        {PLATFORMS.map((p) => (
          <div
            key={p}
            className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/20 px-3 py-1.5"
          >
            <PlatformIcon platform={p} size="sm" />
            <span className="text-xs text-muted-foreground">{p}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {(['all', 'scheduled', 'draft', 'published'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setStatusFilter(f)}
            className={`rounded-full border px-3 py-1 text-xs font-medium capitalize transition-all ${
              statusFilter === f
                ? 'border-primary/40 bg-primary/15 text-foreground'
                : 'border-border text-muted-foreground hover:border-primary/20'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {view === 'list' ? (
        <ScheduledPostsList
          posts={monthPosts}
          filter={statusFilter}
          onPostClick={setEditingPost}
        />
      ) : view === 'week' ? (
        <Card className="gradient-border">
          <CardContent className="p-4 sm:p-6">
            <WeekView
              year={year}
              month={month}
              day={selectedDay}
              posts={monthPosts}
              onPostsChange={mergeMonthPosts}
              onPostClick={setEditingPost}
            />
          </CardContent>
        </Card>
      ) : view === 'day' ? (
        <Card className="gradient-border">
          <CardContent className="p-4 sm:p-6">
            <DayView
              year={year}
              month={month}
              day={selectedDay}
              posts={monthPosts}
              onPostClick={setEditingPost}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="gradient-border xl:col-span-2">
            <CardContent className="p-4 sm:p-6">
              <MonthGrid
                year={year}
                month={month}
                posts={monthPosts}
                onPostsChange={mergeMonthPosts}
                onPostClick={setEditingPost}
              />
            </CardContent>
          </Card>
          <ScheduledPostsList
            posts={monthPosts}
            filter={statusFilter}
            onPostClick={setEditingPost}
          />
        </div>
      )}

      <PostEditDrawer
        post={editingPost}
        onClose={() => setEditingPost(null)}
        onSave={handleSavePost}
        onDelete={handleDeletePost}
      />
    </div>
  )
}
