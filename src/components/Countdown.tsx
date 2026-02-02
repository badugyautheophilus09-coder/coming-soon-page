'use client'

import { useState, useEffect } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [mounted, setMounted] = useState(false)

  // Set your launch date here (YYYY, MM-1, DD, HH, MM, SS)
  const launchDate = new Date()
  launchDate.setDate(launchDate.getDate() + 10) // 10 days from now
  launchDate.setHours(12, 0, 0) // Set to 12:00 PM

  useEffect(() => {
    setMounted(true)
    
    const calculateTimeLeft = () => {
      const difference = launchDate.getTime() - new Date().getTime()
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)
        const seconds = Math.floor((difference / 1000) % 60)
        
        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="flex justify-center space-x-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-20 h-20 bg-neutral-100 rounded-xl animate-pulse" />
        ))}
      </div>
    )
  }

  const timeUnits = [
    { value: timeLeft.days, label: 'Days', color: 'from-red-400 to-pink-600' },
    { value: timeLeft.hours, label: 'Hours', color: 'from-blue-400 to-indigo-600' },
    { value: timeLeft.minutes, label: 'Minutes', color: 'from-purple-400 to-pink-600' },
    { value: timeLeft.seconds, label: 'Seconds', color: 'from-green-400 to-teal-600' }
  ]

  const isExpired = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0

  if (isExpired) {
    return (
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-6 py-3 rounded-full">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="font-semibold text-lg">We're Live! 🎉</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold text-neutral-900 text-center mb-8">
        Launching In
      </h3>
      <div className="flex justify-center space-x-4 flex-wrap">
        {timeUnits.map((unit, index) => (
          <div
            key={unit.label}
            className="flex flex-col items-center space-y-2 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative">
              <div className={`w-20 h-20 bg-gradient-to-br ${unit.color} rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-105 hover:rotate-3`}>
                <span className="text-3xl font-bold text-white tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
              </div>
              {/* Glowing effect */}
              <div className={`absolute inset-0 w-20 h-20 bg-gradient-to-br ${unit.color} rounded-2xl opacity-20 blur-xl animate-pulse-slow`} />
            </div>
            <span className="text-sm font-medium text-neutral-600 uppercase tracking-wider">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-8 bg-neutral-200 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: `${100 - (timeLeft.days * 100 / 10)}%` // 10 days total countdown
          }}
        />
      </div>
      
      <p className="text-center text-sm text-neutral-500 mt-4">
        Get ready to capture the future of photography
      </p>
    </div>
  )
}
