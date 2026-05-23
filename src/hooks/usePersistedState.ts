import { useState, useEffect, useCallback } from 'react'
import { loadFromStorage, saveToStorage } from '@/lib/storage'

export function usePersistedState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => loadFromStorage(key, initialValue))

  useEffect(() => {
    saveToStorage(key, state)
  }, [key, state])

  const reset = useCallback(() => {
    setState(initialValue)
    saveToStorage(key, initialValue)
  }, [key, initialValue])

  return [state, setState, reset] as const
}
