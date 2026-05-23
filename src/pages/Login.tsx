import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Zap, Mail, Lock, AlertCircle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { HoldToVerify } from '@/components/auth/HoldToVerify'
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from '@/context/AuthContext'

export function Login() {
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState(DEMO_EMAIL)
  const [password, setPassword] = useState(DEMO_PASSWORD)
  const [humanVerified, setHumanVerified] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!humanVerified) {
      setError('Please complete human verification (press and hold) before signing in.')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const result = login(email, password)
      setLoading(false)
      if (!result.ok) setError(result.error ?? 'Login failed')
    }, 400)
  }

  const fillDemo = () => {
    setEmail(DEMO_EMAIL)
    setPassword(DEMO_PASSWORD)
    setError('')
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background bg-mesh p-4">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-slide-up">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-glow">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text">CreatorFlow</h1>
          <p className="mt-2 text-sm text-muted-foreground">Creator management dashboard</p>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
          <div className="flex gap-3">
            <Info className="h-5 w-5 shrink-0 text-amber-400" />
            <div className="text-xs leading-relaxed text-amber-200/90">
              <strong>Demo login only.</strong> No real authentication or data is sent to a server.
              Use the credentials below or any email with password <code className="rounded bg-black/30 px-1">demo123</code>.
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-2xl border border-border/80 glass-strong p-6 shadow-glow"
        >
          <div>
            <label htmlFor="email" className="text-sm font-medium text-muted-foreground">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium text-muted-foreground">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9"
                placeholder="••••••••"
              />
            </div>
          </div>

          <HoldToVerify
            verified={humanVerified}
            onVerified={setHumanVerified}
            disabled={loading}
          />

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={loading || !humanVerified}
          >
            {loading ? 'Signing in...' : humanVerified ? 'Sign in to demo' : 'Verify humanity first'}
          </Button>

          <Button type="button" variant="outline" className="w-full" onClick={fillDemo}>
            Fill demo credentials
          </Button>
        </form>

        <div className="mt-4 rounded-xl border border-border/60 bg-muted/20 p-4 text-center text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Demo account</p>
          <p className="mt-1">
            {DEMO_EMAIL} · password: <span className="text-primary">{DEMO_PASSWORD}</span>
          </p>
        </div>

        <p className="mt-6 text-center text-[10px] text-muted-foreground">
          By continuing you acknowledge this is a front-end prototype. Real login ships with backend integration.
        </p>
      </div>
    </div>
  )
}
