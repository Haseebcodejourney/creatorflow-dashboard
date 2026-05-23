import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { LayoutProvider } from '@/context/LayoutContext'
import { ToastProvider } from '@/context/ToastContext'
import { PostsProvider } from '@/context/PostsContext'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { AppLayout } from '@/components/layout/AppLayout'
import { Login } from '@/pages/Login'
import { Dashboard } from '@/pages/Dashboard'
import { ContentCalendar } from '@/pages/ContentCalendar'
import { CreatePost } from '@/pages/CreatePost'
import { AIAssistant } from '@/pages/AIAssistant'
import { Messages } from '@/pages/Messages'
import { Analytics } from '@/pages/Analytics'
import { Fans } from '@/pages/Fans'
import { FanDetail } from '@/pages/FanDetail'
import { Compliance } from '@/pages/Compliance'
import { Settings } from '@/pages/Settings'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <PostsProvider>
            <LayoutProvider>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                  element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Dashboard />} />
                  <Route path="calendar" element={<ContentCalendar />} />
                  <Route path="create" element={<CreatePost />} />
                  <Route path="ai" element={<AIAssistant />} />
                  <Route path="messages" element={<Messages />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="fans" element={<Fans />} />
                  <Route path="fans/:id" element={<FanDetail />} />
                  <Route path="compliance" element={<Compliance />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Routes>
            </LayoutProvider>
          </PostsProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
