'use client'

import { useEffect, useRef } from 'react'

type AiMeshProps = {
  className?: string
  /** Visual density of the node field. */
  density?: number
  /** Base color for nodes/lines in rgb triplet. */
  tint?: string
}

/**
 * A very subtle, restrained "data intelligence" motif: a slow-moving field of
 * connected nodes. Used sparingly as a background detail — not a flashy WebGL
 * effect. Respects prefers-reduced-motion.
 */
export function AiMesh({ className, density = 46, tint = '99, 130, 220' }: AiMeshProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const canvasElement = canvas as HTMLCanvasElement
    const drawingContext = ctx as CanvasRenderingContext2D

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Node = { x: number; y: number; vx: number; vy: number }
    let nodes: Node[] = []

    function resize() {
      const parent = canvasElement.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      canvasElement.width = width * dpr
      canvasElement.height = height * dpr
      canvasElement.style.width = `${width}px`
      canvasElement.style.height = `${height}px`
      drawingContext.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(18, Math.round((width * height) / (18000 - density * 200)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
      }))
      if (reduce) {
        draw()
        cancelAnimationFrame(raf)
      }
    }

    const maxDist = 150

    function draw() {
      drawingContext.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22
            drawingContext.strokeStyle = `rgba(${tint}, ${alpha})`
            drawingContext.lineWidth = 1
            drawingContext.beginPath()
            drawingContext.moveTo(a.x, a.y)
            drawingContext.lineTo(b.x, b.y)
            drawingContext.stroke()
          }
        }
      }

      for (const n of nodes) {
        drawingContext.fillStyle = `rgba(${tint}, 0.5)`
        drawingContext.beginPath()
        drawingContext.arc(n.x, n.y, 1.4, 0, Math.PI * 2)
        drawingContext.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    if (reduce) {
      draw()
      cancelAnimationFrame(raf)
    } else {
      draw()
    }

    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [density, tint])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  )
}
