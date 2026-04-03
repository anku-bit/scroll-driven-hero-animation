import { useEffect, useRef } from 'react'

const stats = [
  { value: '58%', label: 'Increase in pick-up point use', icon: '↑' },
  { value: '23%', label: 'Decrease in customer phone calls', icon: '↓' },
  { value: '27%', label: 'Boost in delivery efficiency', icon: '↑' },
  { value: '40%', label: 'Reduction in support tickets', icon: '↓' },
]

const letters = 'WELCOMEITZFIZZ'.split('')

export default function HeroSection() {
  const sectionRef = useRef(null)
  const carRef = useRef(null)
  const headlineRef = useRef(null)
  const statsRef = useRef(null)
  const overlayRef = useRef(null)
  const gsapRef = useRef(null)

  useEffect(() => {
    let ctx
    let scrollTriggerInstance

    const init = async () => {
      const gsapModule = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      const gsap = gsapModule.default
      gsap.registerPlugin(ScrollTrigger)
      gsapRef.current = gsap

      ctx = gsap.context(() => {
        // ── INTRO ANIMATIONS ──────────────────────────────────────────
        // Letters staggered reveal
        gsap.fromTo(
          '.letter-char',
          { opacity: 0, y: 60, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.045,
            ease: 'back.out(1.7)',
            delay: 0.3,
          }
        )

        // Stats slide up
        gsap.fromTo(
          '.stat-card',
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power3.out',
            delay: 1.0,
          }
        )

        // Car entrance
        gsap.fromTo(
          carRef.current,
          { opacity: 0, scale: 0.75, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: 'power4.out',
            delay: 0.5,
          }
        )

        // Tagline
        gsap.fromTo(
          '.hero-tagline',
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power2.out',
            delay: 0.8,
          }
        )

        // Nav items
        gsap.fromTo(
          '.nav-item',
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            delay: 0.1,
          }
        )

        // ── SCROLL-DRIVEN ANIMATION ───────────────────────────────────
        const scrollContainer = document.querySelector('.scroll-container')

        // Car moves left + scales down on scroll
        ScrollTrigger.create({
          trigger: scrollContainer,
          start: 'top top',
          end: '+=600',
          scrub: 1.2,
          onUpdate: (self) => {
            const p = self.progress
            // Car: move right and rotate slightly
            gsap.set(carRef.current, {
              x: p * 220,
              y: p * -30,
              rotate: p * 6,
              scale: 1 - p * 0.18,
            })

            // Headline: slight parallax up
            gsap.set(headlineRef.current, {
              y: p * -80,
              opacity: 1 - p * 0.6,
            })

            // Stats: fade + move on scroll
            gsap.set(statsRef.current, {
              y: p * -50,
              opacity: 1 - p * 0.8,
            })

            // Overlay darkens
            if (overlayRef.current) {
              overlayRef.current.style.opacity = p * 0.7
            }
          },
        })

        // Pin the hero section during scroll
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=600',
          pin: true,
          pinSpacing: true,
        })
      }, sectionRef)
    }

    init()

    return () => {
      if (ctx) ctx.revert()
    }
  }, [])

  return (
    <div className="scroll-container" style={{ background: 'var(--bg)' }}>
      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section
        ref={sectionRef}
        className="relative w-full h-screen overflow-hidden flex flex-col"
        style={{ background: 'var(--bg)' }}
      >
        {/* Noise texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        />

        {/* Accent gradient blobs */}
        <div
          className="pointer-events-none absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: 'var(--accent)' }}
        />
        <div
          className="pointer-events-none absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-[0.05] blur-[100px]"
          style={{ background: 'var(--accent2)' }}
        />

        {/* Scroll overlay darkener */}
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-10 opacity-0"
          style={{ background: 'var(--bg)' }}
        />

        {/* ── NAV ───────────────────────────────────────────────────── */}
        <nav className="relative z-20 flex items-center justify-between px-8 py-6">
          <div className="nav-item flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center text-black font-bold text-sm"
              style={{ background: 'var(--accent)' }}
            >
              IF
            </div>
            <span className="text-sm font-medium tracking-widest uppercase opacity-80">
              ItzFizz
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Platform', 'Solutions', 'Pricing', 'Docs'].map((item) => (
              <span
                key={item}
                className="nav-item text-sm tracking-wider opacity-50 hover:opacity-100 cursor-pointer transition-opacity duration-200"
              >
                {item}
              </span>
            ))}
          </div>

          <button
            className="nav-item px-5 py-2 text-xs font-medium tracking-widest uppercase border rounded-full transition-all duration-200"
            style={{
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--accent)'
              e.target.style.color = '#000'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent'
              e.target.style.color = 'var(--accent)'
            }}
          >
            Get Started
          </button>
        </nav>

        {/* ── MAIN CONTENT ─────────────────────────────────────────── */}
        <div className="relative z-20 flex flex-col flex-1 px-8 pb-10">
          {/* Tagline */}
          <p
            className="hero-tagline text-xs tracking-[0.4em] uppercase mb-4 mt-2"
            style={{ color: 'var(--accent)' }}
          >
            Next-Gen Logistics Platform
          </p>

          {/* Two-column layout */}
          <div className="flex flex-1 items-start gap-8">
            {/* LEFT: Headline + Stats */}
            <div className="flex flex-col justify-between h-full flex-1 max-w-xl">
              {/* Headline letters */}
              <div ref={headlineRef} style={{ perspective: '600px' }}>
                <div className="flex flex-wrap gap-x-[0.12em] gap-y-0 leading-none">
                  {letters.map((char, i) => (
                    <span
                      key={i}
                      className="letter-char inline-block"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
                        color: char === ' ' ? 'transparent' : 'var(--text)',
                        letterSpacing: '0.05em',
                        lineHeight: 1,
                        minWidth: char === ' ' ? '0.5em' : undefined,
                      }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed max-w-sm" style={{ color: 'rgba(240,237,232,0.45)' }}>
                  Redefining last-mile delivery with intelligent routing,
                  real-time tracking, and customer-first pick-up solutions.
                </p>
              </div>

              {/* Stats grid */}
              <div
                ref={statsRef}
                className="grid grid-cols-2 gap-3 mt-auto pt-8"
              >
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="stat-card rounded-xl p-4"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <div
                      className="text-3xl font-light mb-1 leading-none"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: i % 2 === 0 ? 'var(--accent)' : 'var(--accent2)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {s.icon} {s.value}
                    </div>
                    <div className="text-xs leading-snug" style={{ color: 'rgba(240,237,232,0.45)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Car */}
            <div className="flex-1 flex items-center justify-center relative">
              {/* Grid lines behind car */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(200,255,0,0.04) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(200,255,0,0.04) 1px, transparent 1px)
                  `,
                  backgroundSize: '60px 60px',
                  maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
                }}
              />

              {/* Corner brackets */}
              {[
                'top-6 left-6 border-t border-l',
                'top-6 right-6 border-t border-r',
                'bottom-6 left-6 border-b border-l',
                'bottom-6 right-6 border-b border-r',
              ].map((cls, i) => (
                <div
                  key={i}
                  className={`absolute w-8 h-8 ${cls}`}
                  style={{ borderColor: 'rgba(200,255,0,0.25)' }}
                />
              ))}

              {/* Speed lines */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[15, 35, 55, 70, 85].map((top, i) => (
                  <div
                    key={i}
                    className="absolute h-px"
                    style={{
                      top: `${top}%`,
                      left: 0,
                      width: `${25 + i * 8}%`,
                      background: `linear-gradient(90deg, transparent, rgba(200,255,0,${0.04 + i * 0.015}), transparent)`,
                    }}
                  />
                ))}
              </div>

              {/* Car image */}
              <div
                ref={carRef}
                className="car-glow relative z-10 w-full max-w-lg"
                style={{ willChange: 'transform' }}
              >
                <img
                  src="https://paraschaturvedi.github.io/car-scroll-animation/McLaren%20720S%202022%20top%20view.png"
                  alt="McLaren 720S"
                  className="w-full h-auto object-contain select-none"
                  draggable={false}
                  style={{ transform: 'rotate(-15deg)' }}
                />

                {/* Reflection */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, transparent 60%, rgba(200,255,0,0.04) 100%)',
                  }}
                />
              </div>

              {/* Floating badge */}
              <div
                className="absolute bottom-16 right-4 px-3 py-2 rounded-lg text-xs font-medium z-20"
                style={{
                  background: 'rgba(200,255,0,0.1)',
                  border: '1px solid rgba(200,255,0,0.2)',
                  color: 'var(--accent)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                ↓ Scroll to explore
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="relative z-20 flex items-center justify-between px-8 py-4 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
            © 2025 ItzFizz
          </span>
          <div className="flex gap-6">
            {['Twitter', 'LinkedIn', 'GitHub'].map((s) => (
              <span key={s} className="text-xs tracking-wide cursor-pointer hover:opacity-80 transition-opacity" style={{ color: 'var(--muted)' }}>
                {s}
              </span>
            ))}
          </div>
          <span className="text-xs tracking-widest" style={{ color: 'var(--muted)' }}>
            v2.4.0
          </span>
        </div>
      </section>

      {/* ── CONTENT BELOW HERO ───────────────────────────────────── */}
      <section
        className="relative z-20 min-h-screen flex flex-col items-center justify-center px-8"
        style={{ background: 'var(--bg)' }}
      >
        <div className="max-w-3xl text-center">
          <p className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: 'var(--accent)' }}>
            Platform Overview
          </p>
          <h2
            className="text-5xl md:text-7xl mb-8 leading-none"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
          >
            Built for speed.
            <br />
            <span style={{ color: 'var(--accent)' }}>Designed for scale.</span>
          </h2>
          <p className="text-sm leading-relaxed max-w-lg mx-auto" style={{ color: 'rgba(240,237,232,0.45)' }}>
            ItzFizz combines intelligent routing algorithms with a customer-first
            experience to transform how packages reach their destinations.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-16 w-full max-w-4xl">
          {[
            { title: 'Smart Routing', desc: 'AI-optimized paths that adapt in real time to traffic, weather, and demand.', icon: '⚡' },
            { title: 'Live Tracking', desc: 'Customers follow their parcel every step of the journey with zero latency.', icon: '📍' },
            { title: 'Pick-up Network', desc: '10,000+ collection points nationwide for flexible, convenient delivery.', icon: '🏪' },
          ].map((f, i) => (
            <div
              key={i}
              className="stat-card rounded-2xl p-6"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <div
                className="text-xl mb-2"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
              >
                {f.title}
              </div>
              <div className="text-xs leading-relaxed" style={{ color: 'rgba(240,237,232,0.45)' }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
