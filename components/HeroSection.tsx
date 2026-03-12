'use client'

import { useEffect, useRef, useState } from 'react'

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const parallax = scrollY * 0.4

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0a0f1a]">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Deep gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a] via-[#0d1628] to-[#0a1a1f]" />
        
        {/* Teal glow orbs */}
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #0d9488 0%, #0ea5e9 40%, transparent 70%)',
            transform: `translate(-50%, calc(-50% + ${parallax * 0.3}px))`,
            filter: 'blur(60px)',
          }}
        />
        <div 
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #0ea5e9 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        {/* Grid pattern */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(13, 148, 136, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(13, 148, 136, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Scanline effect */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }}
        />
      </div>

     {/* Navigation */}
<nav className="relative z-20 flex items-center justify-between px-4 md:px-8 py-6">

  {/* LEFT SIDE - LOGO */}
  <div className="flex items-center gap-2">
  <img
    src="/systemlogo.png"
    alt="eVital Logo"
    className="h-16 w-auto object-contain"
  />

  <span
    className="text-white font-semibold text-lg tracking-wide"
    style={{ fontFamily: 'var(--font-body)' }}
  >
    eVital
  </span>
</div>

  {/* CENTER LINKS */}
  <div className="hidden md:flex items-center gap-8">
{['System', 'How It Works', 'Impact', 'Creators'].map((item) => (      <a
        key={item}
        href={`#${item.toLowerCase().replace(/ /g, '-')}`}
        className="text-white/60 hover:text-white text-sm transition-colors duration-200"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {item}
      </a>
    ))}
  </div>

  {/* RIGHT SIDE */}
  <div>
    <span
      className="text-xs text-teal-400/80 font-medium tracking-widest uppercase"
      style={{ fontFamily: 'var(--font-body)' }}
    >
      Capstone Project
    </span>
  </div>

</nav>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-8 pb-24">
        {/* Eyebrow */}
        <div 
          className={`inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 rounded-full px-4 py-2 mb-8 transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-teal-400" style={{animation: 'pulse-ring 2s ease infinite'}} />
          <span className="text-teal-300 text-xs font-medium tracking-widest uppercase" style={{fontFamily: 'var(--font-body)'}}>
            Healthcare Innovation
          </span>
        </div>

        {/* Main headline */}
        <h1 
          className={`text-8xl md:text-[10rem] lg:text-[12rem] font-black leading-none mb-4 transition-all duration-1200 delay-400 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{
            fontFamily: 'var(--font-display)',
            background: 'linear-gradient(135deg, #ffffff 0%, #a5f3fc 40%, #0d9488 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.04em',
          }}
        >
          eVital
        </h1>

        {/* Subheadline */}
        <p 
          className={`text-xl md:text-2xl lg:text-3xl text-white/80 font-light max-w-2xl mb-4 leading-snug transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{fontFamily: 'var(--font-display)', fontStyle: 'italic'}}
        >
          A smarter way for communities to monitor health.
        </p>

        <p 
          className={`text-sm md:text-base text-white/40 max-w-lg mb-12 leading-relaxed transition-all duration-1000 delay-600 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{fontFamily: 'var(--font-body)', fontWeight: 300}}
        >
          A self-service health check-up kiosk designed to make basic health monitoring more accessible.
        </p>

        {/* CTA */}
        <a 
          href="#system"
          className={`group relative inline-flex items-center gap-3 transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-teal-500 blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
            <button 
              className="relative bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white px-8 py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-300 group-hover:scale-105"
              style={{fontFamily: 'var(--font-body)'}}
            >
              Explore the System
            </button>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 group-hover:border-teal-400/50 transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white/60 group-hover:text-teal-300 rotate-90 transition-colors">
              <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </a>

        {/* Vital stats strip */}
        <div 
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 md:gap-16 transition-all duration-1000 delay-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          {[
            { value: '5+', label: 'Vital Signs' },
            { value: '100%', label: 'Self-Service' },
            { value: '∞', label: 'Community Impact' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-teal-400" style={{fontFamily: 'var(--font-display)'}}>{stat.value}</div>
              <div className="text-xs text-white/30 uppercase tracking-widest mt-1" style={{fontFamily: 'var(--font-body)'}}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Kiosk illustration */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xs md:max-w-sm opacity-30 pointer-events-none"
        style={{ transform: `translate(-50%, ${parallax * 0.2}px)` }}
      >
        <KioskSVG />
      </div>
    </section>
  )
}

function KioskSVG() {
  return (
    <svg viewBox="0 0 280 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full float">
      {/* Kiosk body */}
      <rect x="60" y="40" width="160" height="280" rx="16" fill="url(#kioskGrad)" opacity="0.9"/>
      <rect x="65" y="45" width="150" height="270" rx="14" fill="none" stroke="rgba(13,148,136,0.4)" strokeWidth="1"/>
      
      {/* Screen */}
      <rect x="75" y="60" width="130" height="180" rx="8" fill="url(#screenGrad)"/>
      <rect x="75" y="60" width="130" height="180" rx="8" fill="none" stroke="rgba(20,184,166,0.6)" strokeWidth="1"/>
      
      {/* Screen content - health icons */}
      <circle cx="140" cy="100" r="20" fill="none" stroke="rgba(20,184,166,0.8)" strokeWidth="1.5"/>
      <path d="M132 100 h4 l3-8 4 16 3-10 3 6 3-4 h4" stroke="rgba(20,184,166,1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      
      <rect x="90" y="130" width="40" height="6" rx="3" fill="rgba(20,184,166,0.3)"/>
      <rect x="90" y="142" width="60" height="4" rx="2" fill="rgba(20,184,166,0.15)"/>
      <rect x="90" y="152" width="50" height="4" rx="2" fill="rgba(20,184,166,0.15)"/>
      
      <rect x="90" y="168" width="100" height="28" rx="6" fill="rgba(13,148,136,0.4)"/>
      <text x="140" y="187" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="var(--font-body)">Start Check-Up</text>
      
      {/* Sensors panel */}
      <rect x="80" y="255" width="50" height="40" rx="6" fill="rgba(13,148,136,0.2)" stroke="rgba(20,184,166,0.3)" strokeWidth="1"/>
      <rect x="150" y="255" width="50" height="40" rx="6" fill="rgba(13,148,136,0.2)" stroke="rgba(20,184,166,0.3)" strokeWidth="1"/>
      
      {/* Finger sensor icon */}
      <circle cx="105" cy="272" r="8" fill="none" stroke="rgba(20,184,166,0.6)" strokeWidth="1"/>
      <path d="M101 272 c0-2 2-4 4-4 s4 2 4 4" fill="rgba(20,184,166,0.4)"/>
      
      {/* BP cuff icon */}
      <rect x="158" y="265" width="34" height="20" rx="10" fill="none" stroke="rgba(20,184,166,0.6)" strokeWidth="1"/>
      <rect x="160" y="270" width="30" height="10" rx="5" fill="rgba(20,184,166,0.3)"/>
      
      {/* Stand */}
      <rect x="110" y="320" width="60" height="10" rx="4" fill="url(#standGrad)"/>
      <rect x="100" y="330" width="80" height="8" rx="4" fill="url(#standGrad)"/>
      <rect x="85" y="338" width="110" height="12" rx="4" fill="url(#standGrad)"/>
      
      {/* Glow effect */}
      <ellipse cx="140" cy="350" rx="60" ry="10" fill="rgba(13,148,136,0.3)" filter="url(#glow)"/>
      
      <defs>
        <linearGradient id="kioskGrad" x1="60" y1="40" x2="220" y2="320" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1e3a4a"/>
          <stop offset="1" stopColor="#0d2233"/>
        </linearGradient>
        <linearGradient id="screenGrad" x1="75" y1="60" x2="205" y2="240" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0a1f2e"/>
          <stop offset="1" stopColor="#0d2a3a"/>
        </linearGradient>
        <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#1e3a4a"/>
          <stop offset="0.5" stopColor="#2a4a5e"/>
          <stop offset="1" stopColor="#1e3a4a"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
    </svg>
  )
}
