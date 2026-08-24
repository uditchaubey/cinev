import { useEffect, useRef } from 'react'

// Immersive, performance-friendly animated backdrop: gradient blobs,
// a subtle grid, star-like dots and a mouse-following glow.
// Respects prefers-reduced-motion by freezing all motion.
export default function AnimatedBackground() {
  const glowRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let frame
    let target = { x: 0.5, y: 0.3 }
    let current = { x: 0.5, y: 0.3 }

    function onMove(e) {
      target = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    function tick() {
      current.x += (target.x - current.x) * 0.05
      current.y += (target.y - current.y) * 0.05
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${current.x * 100}vw, ${current.y * 100}vh) translate(-50%, -50%)`
      }
      frame = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg" aria-hidden="true">
      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.15) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />

      {/* aurora blobs */}
      <div className="absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-accent/25 blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 -right-32 h-[30rem] w-[30rem] rounded-full bg-accent-cyan/20 blur-[120px] animate-float"
        style={{ animationDelay: '-3s' }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/10 blur-[120px] animate-float"
        style={{ animationDelay: '-6s' }}
      />

      {/* star-like dots */}
      <div className="absolute inset-0 opacity-60">
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-pulse-glow"
            style={{
              width: Math.random() > 0.85 ? 2 : 1,
              height: Math.random() > 0.85 ? 2 : 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* light streaks */}
      <div className="absolute top-0 left-1/2 h-full w-px bg-gradient-to-b from-transparent via-accent/10 to-transparent" />

      {/* mouse-following glow */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[100px] transition-opacity duration-500"
        style={{ willChange: 'transform' }}
      />

      {/* vignette to protect readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />
    </div>
  )
}
