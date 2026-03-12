'use client'

import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView()
  
  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export function ImpactSection() {
  const { ref, inView } = useInView()

  const places = [
    {  name: 'Barangay Halls', desc: 'Community centers serving local residents daily' },
    {  name: 'Schools', desc: 'Monitoring student and staff health year-round' },
    {  name: 'Health Centers', desc: 'Supporting local healthcare workers with data' },
    {  name: 'Public Spaces', desc: 'Accessible to everyone, anywhere, anytime' },
  ]

  return (
    <section id="impact" className="relative py-32 overflow-hidden bg-[#f8fafb]">
      {/* Decorative */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0d9488 0%, transparent 60%)', filter: 'blur(80px)' }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-teal-600 uppercase mb-4 border border-teal-200 bg-teal-50 px-4 py-2 rounded-full" style={{fontFamily: 'var(--font-body)'}}>
            Impact
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-none mb-6" style={{
            fontFamily: 'var(--font-display)', 
            letterSpacing: '-0.03em'
          }}>
            Healthcare Made
            <br />
            <span className="text-teal-600">More Accessible.</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed font-light" style={{fontFamily: 'var(--font-body)'}}>
            The eVital kiosk helps communities monitor their health more conveniently by providing accessible self-service health monitoring in public spaces.
          </p>
        </div>

        {/* Stats row */}
<div
  className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 transition-all duration-1000 delay-200 ${
    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`}
>
  {[
    { value: 5, suffix: '+', label: 'Health Metrics', color: '#0d9488' },
    { value: 10, suffix: ' min', label: 'Process Time', color: '#0d9488' },
    { text: 'None', label: 'Availability', color: '#0d9488' },
    { value: 100, suffix: '%', label: 'Self-Service', color: '#0d9488' },
  ].map((stat, i) => (
    <div
      key={stat.label}
      className="text-center p-8 bg-white rounded-3xl border border-slate-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300"
    >
      <div
        className="text-5xl font-black mb-2"
        style={{ fontFamily: 'var(--font-display)', color: stat.color }}
      >
        {'text' in stat ? (
          stat.text
        ) : (
          <AnimatedCounter target={stat.value} suffix={stat.suffix} />
        )}
      </div>

      <div
        className="text-slate-500 text-sm font-medium"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {stat.label}
      </div>
    </div>
  ))}
</div>

        {/* Where it's deployed */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {places.map((place, i) => (
            <div 
              key={place.name}
              className="group p-6 bg-white rounded-3xl border border-slate-100 hover:border-teal-300 hover:shadow-xl transition-all duration-400 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="text-4xl mb-4"></div>
              <h3 className="text-slate-900 font-bold text-lg mb-2" style={{fontFamily: 'var(--font-display)'}}>{place.name}</h3>
              <p className="text-slate-500 text-sm leading-relaxed" style={{fontFamily: 'var(--font-body)', fontWeight: 300}}>{place.desc}</p>
              <div className="mt-4 w-8 h-0.5 bg-teal-300 rounded-full group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ClosingSection() {
  const { ref, inView } = useInView()

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0f1a]">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1628] to-[#0a0f1a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #0d9488 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(13,148,136,0.3) 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-5xl mx-auto px-6 text-center">
        <div className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-teal-400 uppercase mb-8 border border-teal-500/20 bg-teal-500/10 px-4 py-2 rounded-full" style={{fontFamily: 'var(--font-body)'}}>
            The Future of Community Health
          </span>
          
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-8" style={{
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #ffffff 0%, #99f6e4 50%, #0d9488 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Technology Empowering Community Health
          </h2>
          
          <p className="text-white/50 text-xl leading-relaxed max-w-3xl mx-auto mb-16 font-light" style={{fontFamily: 'var(--font-body)'}}>
            eVital demonstrates how innovation and digital health technologies can support more inclusive and accessible healthcare for communities.
          </p>

          {/* Visual element */}
          <div className="flex justify-center mb-16">
  <div className="relative">

    {/* Glow behind logo */}
    <div
      className="absolute inset-0 rounded-full bg-teal-500 blur-2xl opacity-20 animate-ping"
      style={{ animationDuration: '3s' }}
    />

    {/* Logo */}
    <img
      src="/systemlogo.png"
      alt="eVital Logo"
      className="relative h-24 w-auto object-contain"
    />

  </div>
</div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#060a12] border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
          <div className="flex items-center gap-2 mb-4">
  <img
    src="/systemlogo.png"
    alt="eVital Logo"
    className="h-10 w-auto object-contain"
  />

  <span className="text-white font-semibold text-lg">
    eVital
  </span>
</div>
            <p className="text-white/30 text-sm leading-relaxed" style={{fontFamily: 'var(--font-body)', fontWeight: 300}}>
              Self-Service Health Check-Up Kiosk.<br/>Making healthcare accessible for all.
            </p>
          </div>

          {/* Project */}
          <div>
            <h4 className="text-white/60 text-xs font-bold tracking-widest uppercase mb-4" style={{fontFamily: 'var(--font-body)'}}>Project</h4>
            <div className="space-y-2">
              {['Capstone Project', 'Health Technology', 'Community Innovation', 'Digital Health'].map(item => (
                <div key={item} className="text-white/30 text-sm" style={{fontFamily: 'var(--font-body)'}}>{item}</div>
              ))}
            </div>
          </div>

          
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs" style={{fontFamily: 'var(--font-body)'}}>
            © 2025 eVital Capstone Project. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-white/20 text-xs" style={{fontFamily: 'var(--font-body)'}}>Designed to empower community health</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
