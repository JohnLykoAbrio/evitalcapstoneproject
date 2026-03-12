'use client'

import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.1) {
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

const steps = [
  {
    number: '01',
    title: 'Start Check-Up',
    description: 'The user approaches the kiosk and begins the self-service health monitoring process with a simple tap. Clear step-by-step instructions are displayed on the screen, allowing the user to easily operate the system by following the provided guidance throughout the process.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12h8M12 8l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#0d9488',
    bg: 'from-teal-500/10 to-teal-500/5',
    border: 'border-teal-500/20',
    badge: 'bg-teal-50 text-teal-700',
  },
  {
    number: '02',
    title: 'Measure Vital Signs',
    description: 'Advanced sensors measure body temperature, heart rate, blood pressure, and oxygen saturation simultaneously.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#ef4444',
    bg: 'from-red-500/10 to-red-500/5',
    border: 'border-red-500/20',
    badge: 'bg-red-50 text-red-700',
  },
  {
    number: '03',
    title: 'Data Processing',
    description: 'The system processes collected data and calculates health metrics including Body Mass Index (BMI) instantly.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 8h4M7 11h2M13 8l2 3-2 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#8b5cf6',
    bg: 'from-violet-500/10 to-violet-500/5',
    border: 'border-violet-500/20',
    badge: 'bg-violet-50 text-violet-700',
  },
  {
    number: '04',
    title: 'Instant Results',
    description: 'Results are displayed in an easy-to-read format, allowing the user to capture the results using their phone or print a copy for personal reference.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#0ea5e9',
    bg: 'from-sky-500/10 to-sky-500/5',
    border: 'border-sky-500/20',
    badge: 'bg-sky-50 text-sky-700',
  },
  {
    number: '05',
    title: 'Health Monitoring Support',
    description: 'Aggregated health data assists local health centers in monitoring and improving community health conditions over time.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: '#f59e0b',
    bg: 'from-amber-500/10 to-amber-500/5',
    border: 'border-amber-500/20',
    badge: 'bg-amber-50 text-amber-700',
  },
]

export default function WorkflowSection() {
  const { ref, inView } = useInView(0.05)
  const [activeStep, setActiveStep] = useState(0)
const [paused, setPaused] = useState(false)

  useEffect(() => {
  if (!inView || paused) return

  const interval = setInterval(() => {
    setActiveStep((p) => (p + 1) % steps.length)
  }, 2800)

  return () => clearInterval(interval)
}, [inView, paused])

  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden bg-[#0a0f1a]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a] to-[#0d1628]" />
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(13, 148, 136, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(13, 148, 136, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-6">
        
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-teal-400 uppercase mb-4 border border-teal-500/20 bg-teal-500/10 px-4 py-2 rounded-full" style={{fontFamily: 'var(--font-body)'}}>
            Process
          </span>
          <h2 className="text-5xl md:text-7xl font-black leading-none mb-6" style={{
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #ffffff 0%, #99f6e4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            How eVital Works
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light" style={{fontFamily: 'var(--font-body)'}}>
            Five seamless steps from approach to actionable health insights.
          </p>
        </div>

        {/* Desktop: horizontal steps */}
        <div className="hidden lg:block">
          {/* Step indicators */}
          <div className="flex items-center justify-between mb-16 relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent -translate-y-1/2" />
            {steps.map((step, i) => (
              <button
  key={i}
  onMouseDown={() => setPaused(true)}
  onMouseUp={() => setPaused(false)}
  onMouseLeave={() => setPaused(false)}
  onClick={() => setActiveStep(i)}
  className={`relative z-10 flex flex-col items-center gap-3 transition-all duration-500 ${
    activeStep === i
      ? 'scale-110'
      : 'scale-100 opacity-50 hover:opacity-75'
  }`}
>
                <div 
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 border ${activeStep === i ? `border-opacity-100 shadow-lg` : 'border-white/10 bg-white/5'}`}
                  style={activeStep === i ? { 
                    backgroundColor: `${step.color}20`, 
                    borderColor: `${step.color}50`,
                    boxShadow: `0 0 24px ${step.color}30`,
                    color: step.color,
                  } : { color: 'rgba(255,255,255,0.3)' }}
                >
                  {step.icon}
                </div>
                <span className="text-xs font-semibold tracking-widest" style={{
                  fontFamily: 'var(--font-body)',
                  color: activeStep === i ? step.color : 'rgba(255,255,255,0.3)'
                }}>
                  {step.number}
                </span>
              </button>
            ))}
          </div>

          {/* Active step detail */}
          <div 
            className="relative rounded-3xl p-12 border transition-all duration-700 overflow-hidden"
            style={{ 
              backgroundColor: `${steps[activeStep].color}08`, 
              borderColor: `${steps[activeStep].color}20` 
            }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-5"
              style={{ background: `radial-gradient(circle, ${steps[activeStep].color} 0%, transparent 70%)`, filter: 'blur(40px)' }} />
            
            <div className="grid grid-cols-2 gap-16 items-center relative z-10">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${steps[activeStep].color}20`, color: steps[activeStep].color }}
                  >
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest mb-1" style={{ color: steps[activeStep].color, fontFamily: 'var(--font-body)' }}>
                      STEP {steps[activeStep].number}
                    </div>
                    <h3 className="text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                      {steps[activeStep].title}
                    </h3>
                  </div>
                </div>
                <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Step visual */}
              <div className="flex justify-center">
                <StepVisual step={activeStep} color={steps[activeStep].color} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: vertical cards */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, i) => (
            <div 
              key={i}
              className={`relative rounded-2xl p-6 border transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ 
                transitionDelay: `${i * 100}ms`,
                backgroundColor: `${step.color}08`,
                borderColor: `${step.color}20`,
              }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${step.color}20`, color: step.color }}>
                  {step.icon}
                </div>
                <div>
                  <div className="text-xs font-bold tracking-widest mb-1" style={{ color: step.color, fontFamily: 'var(--font-body)' }}>
                    STEP {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}>{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className={`flex justify-center gap-2 mt-12 transition-all duration-1000 delay-500 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          {steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: activeStep === i ? '24px' : '8px',
                height: '8px',
                backgroundColor: activeStep === i ? step.color : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function StepVisual({ step, color }: { step: number; color: string }) {
  const visuals = [
    // Step 1: Touchscreen
    <svg key="0" width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" fill={`${color}10`} stroke={`${color}20`} strokeWidth="1"/>
      <circle cx="80" cy="80" r="50" fill={`${color}08`} stroke={`${color}15`} strokeWidth="1"/>
      <rect x="50" y="50" width="60" height="60" rx="12" fill={`${color}20`} stroke={`${color}40`} strokeWidth="1.5"/>
      <path d="M70 80 h20 M80 70 v20" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="80" cy="80" r="5" fill={color} opacity="0.6"/>
    </svg>,
    
    // Step 2: Waveform
    <svg key="1" width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" fill={`${color}10`} stroke={`${color}20`} strokeWidth="1"/>
      <path d="M20 80 h20 l10-30 15 60 10-40 10 25 8-15 12 20 8-5 h27" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="80" cy="80" r="4" fill={color}/>
    </svg>,
    
    // Step 3: Database/CPU
    <svg key="2" width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" fill={`${color}10`} stroke={`${color}20`} strokeWidth="1"/>
      <rect x="55" y="55" width="50" height="50" rx="8" fill={`${color}20`} stroke={`${color}40`} strokeWidth="1.5"/>
      <rect x="65" y="65" width="30" height="30" rx="4" fill={`${color}30`}/>
      {[60,70,80,90].map(y => <line key={y} x1="45" y1={y} x2="55" y2={y} stroke={color} strokeWidth="1.5" strokeLinecap="round"/>)}
      {[60,70,80,90].map(y => <line key={y} x1="105" y1={y} x2="115" y2={y} stroke={color} strokeWidth="1.5" strokeLinecap="round"/>)}
    </svg>,
    
    // Step 4: Checkmark/results
    <svg key="3" width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" fill={`${color}10`} stroke={`${color}20`} strokeWidth="1"/>
      <circle cx="80" cy="80" r="35" fill={`${color}20`} stroke={`${color}40`} strokeWidth="1.5"/>
      <path d="M60 80 l14 14 26-26" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>,
    
    // Step 5: Community/users
    <svg key="4" width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" fill={`${color}10`} stroke={`${color}20`} strokeWidth="1"/>
      <circle cx="60" cy="70" r="12" fill={`${color}30`} stroke={`${color}50`} strokeWidth="1.5"/>
      <circle cx="100" cy="70" r="12" fill={`${color}30`} stroke={`${color}50`} strokeWidth="1.5"/>
      <circle cx="80" cy="60" r="14" fill={`${color}40`} stroke={`${color}60`} strokeWidth="1.5"/>
      <path d="M42 105 c0-15 8-20 18-20 s18 5 18 20" fill={`${color}20`} stroke={`${color}40`} strokeWidth="1"/>
      <path d="M82 105 c0-15 8-20 18-20 s18 5 18 20" fill={`${color}20`} stroke={`${color}40`} strokeWidth="1"/>
      <path d="M55 105 c0-18 10-24 25-24 s25 6 25 24" fill={`${color}30`} stroke={`${color}50`} strokeWidth="1.5"/>
    </svg>,
  ]

  return (
    <div className="relative">
      <div 
        className="absolute inset-0 rounded-full opacity-20"
        style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, filter: 'blur(30px)' }}
      />
      <div className="float relative z-10">
        {visuals[step]}
      </div>
    </div>
  )
}
