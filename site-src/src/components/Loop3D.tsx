import { useEffect, useRef, useState } from 'react'
import { A11Y_EVENT, motionReduced } from '@/lib/a11y'

/**
 * A 3D loop rendered in Blender, with a see-through background so it floats on
 * the page in both themes. Three files per loop in public/3d/:
 *   name.webp  the still (poster, and what reduced-motion visitors keep)
 *   name.webm  VP9 with alpha, for Chrome, Edge and Firefox
 *   name.mov   HEVC with alpha, for Safari and every browser on iPhone
 * WebKit cannot show alpha in VP9 and Chrome cannot show it in HEVC, so the
 * browser is picked here instead of with <source>.
 */
const webkitOnly = () =>
  typeof navigator !== 'undefined' &&
  /AppleWebKit/.test(navigator.userAgent) &&
  !/Chrome\/|Chromium\//.test(navigator.userAgent)

const still = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  motionReduced()

export default function Loop3D({
  name,
  label,
  width,
  height,
  className = '',
}: {
  name: string
  label: string
  width: number
  height: number
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(still)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(still())
    mq.addEventListener('change', sync)
    window.addEventListener(A11Y_EVENT, sync)
    return () => {
      mq.removeEventListener('change', sync)
      window.removeEventListener(A11Y_EVENT, sync)
    }
  }, [])

  // Plays only while it is on screen. Safari may refuse until the file is ready,
  // or until the first tap in Low Power Mode, so it asks again at those moments.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    let seen = false
    const go = () => {
      if (seen && v.paused) void v.play().catch(() => undefined)
    }
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen) go()
      else v.pause()
    })
    io.observe(v)
    v.addEventListener('canplay', go)
    const taps = ['pointerdown', 'touchend', 'keydown'] as const
    taps.forEach((t) => window.addEventListener(t, go, { passive: true }))
    return () => {
      io.disconnect()
      v.removeEventListener('canplay', go)
      taps.forEach((t) => window.removeEventListener(t, go))
    }
  }, [paused])

  return (
    <div className={`loop3d ${className}`} role="img" aria-label={label} style={{ aspectRatio: `${width} / ${height}` }}>
      {paused ? (
        <img src={`/3d/${name}.webp`} alt="" width={width} height={height} />
      ) : (
        <video
          ref={ref}
          src={`/3d/${name}.${webkitOnly() ? 'mov' : 'webm'}`}
          poster={`/3d/${name}.webp`}
          width={width}
          height={height}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </div>
  )
}
