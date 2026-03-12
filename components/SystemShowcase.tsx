'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

export default function SystemShowcase() {
  const { ref, inView } = useInView()

  const vitals = [
    { icon: '🫀', label: 'Heart Rate', unit: 'BPM', color: '#ef4444' },
    { icon: '🩸', label: 'Blood Pressure', unit: 'mmHg', color: '#f59e0b' },
    { icon: '🌡️', label: 'Temperature', unit: '°C', color: '#3b82f6' },
    { icon: '💧', label: 'SpO₂', unit: '%', color: '#14b8a6' },
    { icon: '⚖️', label: 'BMI Index', unit: 'kg/m²', color: '#8b5cf6' },
  ]

  return (
    <section id="system" className="relative py-32 overflow-hidden bg-[#f8fafb]">
      {/* Decorative */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #0d9488 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-teal-600 uppercase mb-4 border border-teal-200 bg-teal-50 px-4 py-2 rounded-full">
            The System
          </span>

          <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-none">
            Built for Everyone.
          </h2>

          <p className="text-lg text-slate-500 mt-4 font-light max-w-xl mx-auto">
            Accessible. Smart. Community-Focused.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">

          {/* LEFT SIDE - SYSTEM IMAGE */}
          <div
            className={`transition-all duration-1200 delay-200 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">

              {/* Background glow */}
              <div className="absolute inset-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl -z-10" />

              {/* System Image */}
              <div className="flex justify-center py-12 px-8">
  <div className="relative animate-system">
    <img
      src="/system.png"
      alt="eVital System Interface"
      className="w-[380px] md:w-[420px] object-contain"
    />
  </div>
</div>

            </div>
          </div>

          {/* RIGHT SIDE - DESCRIPTION */}
          <div
            className={`transition-all duration-1200 delay-400 ${
              inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <p className="text-4xl font-light text-slate-800 leading-tight mb-6">
              A self-service kiosk that allows individuals to check vital signs and receive 
              <em className="text-teal-600"> instant health data</em> securely.
            </p>

            <p className="text-slate-500 leading-relaxed mb-10">
              Designed for public spaces and local health centers, eVital empowers individuals
              to take control of their health with zero wait time and zero cost.
            </p>

            {/* Vital Signs */}
            <div className="space-y-3">
              {vitals.map((v, i) => (
                <div
                  key={v.label}
                  className={`flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 hover:border-teal-200 transition-all duration-700 ${
                    inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: `${500 + i * 80}ms` }}
                >
                  <span className="text-xl">{v.icon}</span>

                  <span className="flex-1 text-slate-700 font-medium text-sm">
                    {v.label}
                  </span>

                  <span
                    className="text-xs font-semibold px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: `${v.color}15`,
                      color: v.color,
                    }}
                  >
                    {v.unit}
                  </span>

                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: v.color, opacity: 0.6 }}
                  />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}