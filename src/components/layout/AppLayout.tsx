import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'
import { MobileNav } from './MobileNav'
import { FloatingActionButton } from './FloatingActionButton'
import { CreatePostModal } from '@/components/modals/CreatePostModal'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background bg-mesh">
      <Sidebar />
      <div className="lg:pl-64">
        <Navbar />
        <main className="animate-fade-in p-4 pb-28 lg:p-6 lg:pb-8">
          <Outlet />
        </main>
      </div>
      <MobileNav />
      <FloatingActionButton />
      <CreatePostModal />
    </div>
  )
}
