import { useEffect, useRef } from 'react'

/**
 * Calm, architectural 2D interactive matrix canvas for the About section.
 * Precision grid nodes gently respond in scale and vermilion intensity to
 * pointer proximity on a light putty surface.
 */
export default function AboutSignalCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let frameId = 0

    const pointer = { x: -999, y: -999, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }

    const onLeave = () => {
      pointer.active = false
    }

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(17, 17, 17, 0.06)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, height / 2)
      ctx.lineTo(width, height / 2)
      ctx.moveTo(width / 2, 0)
      ctx.lineTo(width / 2, height)
      ctx.stroke()

      const spacing = 22
      const cols = Math.floor(width / spacing)
      const rows = Math.floor(height / spacing)
      const offsetX = (width - (cols - 1) * spacing) / 2
      const offsetY = (height - (rows - 1) * spacing) / 2
      const t = prefersReducedMotion ? 0 : time * 0.001

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = offsetX + c * spacing
          const y = offsetY + r * spacing

          const wave = Math.sin(c * 0.38 + t * 1.1) * Math.cos(r * 0.38 - t * 0.9)
          const baseIntensity = (wave + 1) * 0.5

          let proximity = 0
          if (pointer.active) {
            const dx = x - pointer.x
            const dy = y - pointer.y
            const dist = Math.hypot(dx, dy)
            proximity = Math.max(0, 1 - dist / 130)
          }

          const radius = 1.0 + baseIntensity * 0.55 + proximity * 1.8
          const alpha = 0.16 + baseIntensity * 0.2 + proximity * 0.6

          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)

          if (proximity > 0.15 || baseIntensity > 0.78) {
            ctx.fillStyle = `rgba(217, 78, 40, ${Math.min(alpha, 0.9).toFixed(3)})`
          } else {
            ctx.fillStyle = `rgba(17, 17, 17, ${Math.min(alpha, 0.36).toFixed(3)})`
          }
          ctx.fill()
        }
      }

      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(draw)
      }
    }

    if (prefersReducedMotion) {
      draw(0)
    } else {
      frameId = window.requestAnimationFrame(draw)
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="h-full min-h-[170px] w-full block cursor-crosshair"
      aria-label="Interactive dot-matrix grid responding subtly to cursor movement"
    />
  )
}
