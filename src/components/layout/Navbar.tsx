import { useState, useEffect, useCallback } from 'react'
import { Search, Menu } from 'lucide-react'
import { CommandPalette } from '@/components/search/CommandPalette'
import { NotificationsDropdown } from './NotificationsDropdown'
import { ProfileDropdown } from './ProfileDropdown'
import { useLayout } from '@/context/LayoutContext'

export function Navbar() {
  const { toggleSidebar } = useLayout()
  const [paletteOpen, setPaletteOpen] = useState(false)

  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/60 glass-strong px-4 lg:px-6">
        <button
          type="button"
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={openPalette}
          className="relative hidden flex-1 max-w-md sm:block text-left"
        >
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <div className="flex h-10 w-full items-center rounded-lg border border-border/60 bg-muted/30 pl-9 pr-4 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:bg-muted/40">
            Search posts, fans, pages...
            <kbd className="ml-auto hidden rounded border border-border px-1.5 text-[10px] md:inline">
              Ctrl+K
            </kbd>
          </div>
        </button>

        <button
          type="button"
          onClick={openPalette}
          className="rounded-lg p-2 text-muted-foreground sm:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </button>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <NotificationsDropdown />
          <div className="hidden h-8 w-px bg-border sm:block" />
          <ProfileDropdown />
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </>
  )
}
