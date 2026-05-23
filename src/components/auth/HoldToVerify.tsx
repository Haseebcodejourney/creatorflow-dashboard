import { useRef, useState, useCallback, useEffect } from 'react'
import { ShieldCheck, Fingerprint } from 'lucide-react'
import { cn } from '@/lib/utils'

const HOLD_MS = 2200

interface HoldToVerifyProps {
  verified: boolean
  onVerified: (value: boolean) => void
  disabled?: boolean
}

export function HoldToVerify({ verified, onVerified, disabled }: HoldToVerifyProps) {
  const [progress, setProgress] = useState(0)
  const [holding, setHolding] = useState(false)
  const startRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  const stopHold = useCallback(() => {
    setHolding(false)
    startRef.current = null
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (!verified) setProgress(0)
  }, [verified])

  const tick = useCallback(() => {
    if (startRef.current === null) return
    const elapsed = Date.now() - startRef.current
    const p = Math.min(100, (elapsed / HOLD_MS) * 100)
    setProgress(p)
    if (p >= 100) {
      onVerified(true)
      setHolding(false)
      startRef.current = null
      return
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [onVerified])

  const startHold = useCallback(() => {
    if (disabled || verified) return
    setHolding(true)
    startRef.current = Date.now()
    setProgress(0)
    rafRef.current = requestAnimationFrame(tick)
  }, [disabled, verified, tick])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const onUp = () => {
      if (holding && !verified) stopHold()
    }
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [holding, verified, stopHold])

  const reset = () => {
    onVerified(false)
    setProgress(0)
    stopHold()
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Human verification
        </label>
        <span className="text-[10px] text-muted-foreground">Demo · hold {HOLD_MS / 1000}s</span>
      </div>

      {verified ? (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
            Verified — you&apos;re good to sign in
          </div>
          <button
            type="button"
            onClick={reset}
            className="text-xs text-muted-foreground hover:text-foreground underline"
          >
            Reset
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onPointerDown={(e) => {
            e.preventDefault()
            startHold()
          }}
          onPointerUp={stopHold}
          onPointerLeave={() => holding && stopHold()}
          className={cn(
            'relative w-full overflow-hidden rounded-xl border-2 py-4 transition-colors select-none touch-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            holding
              ? 'border-primary bg-primary/10'
              : 'border-border bg-muted/25 hover:border-primary/40 hover:bg-muted/40',
            disabled && 'pointer-events-none opacity-50'
          )}
        >
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary/30 to-secondary/30 transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
          <span className="relative flex items-center justify-center gap-2 text-sm font-medium">
            <Fingerprint className={cn('h-5 w-5', holding && 'animate-pulse text-primary')} />
            {holding ? 'Keep holding...' : 'Press and hold to verify'}
          </span>
        </button>
      )}

      <p className="text-[10px] text-muted-foreground text-center">
        Mock check only — not a real CAPTCHA. Replaces bot protection in production.
      </p>
    </div>
  )
}
