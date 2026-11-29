'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { nav, site } from '@/lib/content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key === 'Tab' && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled
          ? 'border-b border-border/70 bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 lg:px-10">
        <a
          href="#top"
          className={cn(
            'font-serif text-lg tracking-tight transition-colors md:text-xl',
            scrolled ? 'text-foreground' : 'text-navy-foreground',
          )}
        >
          <span className="font-medium">{site.wordmark}</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'text-[13px] font-medium tracking-wide transition-colors',
                scrolled
                  ? 'text-muted-foreground hover:text-foreground'
                  : 'text-navy-foreground/75 hover:text-navy-foreground',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={cn(
              'group hidden items-center gap-1.5 border-b pb-0.5 text-[13px] font-medium tracking-wide transition-colors md:inline-flex',
              scrolled
                ? 'border-foreground/30 text-foreground hover:border-accent hover:text-accent'
                : 'border-navy-foreground/40 text-navy-foreground hover:border-navy-foreground',
            )}
          >
            Investor Inquiry
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center lg:hidden',
              scrolled ? 'text-foreground' : 'text-navy-foreground',
            )}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile full-screen menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal={open ? 'true' : undefined}
        aria-label="Mobile navigation"
        inert={!open}
        className={cn(
          'fixed inset-0 z-50 bg-navy text-navy-foreground transition-opacity duration-300 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div className="flex h-16 items-center justify-between px-6 md:h-20">
          <span className="font-serif text-lg font-medium">{site.wordmark}</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              setOpen(false)
              menuButtonRef.current?.focus()
            }}
            className="inline-flex h-10 w-10 items-center justify-center"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col px-6 pt-8" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-navy-foreground/15 py-5 font-serif text-2xl"
            >
              <span className="mr-4 font-sans text-xs tracking-label text-navy-foreground/40">
                {String(i + 1).padStart(2, '0')}
              </span>
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[color:var(--cobalt)]"
          >
            Investor Inquiry
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  )
}
