'use client'

import { useEffect, useRef, useState } from 'react'

type CountUpProps = { value: number; duration?: number; className?: string }

export function CountUp({ value, duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [frame, setFrame] = useState<{ target: number; duration: number; number: number } | null>(null)

  useEffect(() => {
    setFrame(null)
    const element = ref.current
    if (!element || !Number.isFinite(value) || !Number.isFinite(duration) || duration <= 0 ||
        typeof IntersectionObserver === 'undefined' || typeof window.matchMedia !== 'function') return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || typeof motion.addEventListener !== 'function') return
    let raf = 0
    let stopped = false
    const stop = () => {
      stopped = true
      cancelAnimationFrame(raf)
      setFrame(null)
    }
    const onMotionChange = () => { if (motion.matches) stop() }
    motion.addEventListener('change', onMotionChange)
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || stopped) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        if (stopped) return
        const progress = Math.min(Math.max((now - start) / (duration * 1000), 0), 1)
        setFrame({ target: value, duration, number: Math.round((1 - Math.pow(1 - progress, 3)) * value) })
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { rootMargin: '-60px' })
    observer.observe(element)
    return () => {
      stopped = true
      observer.disconnect()
      cancelAnimationFrame(raf)
      motion.removeEventListener('change', onMotionChange)
    }
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{frame?.target === value && frame.duration === duration && duration > 0 ? frame.number : value}</span>
    </span>
  )
}
