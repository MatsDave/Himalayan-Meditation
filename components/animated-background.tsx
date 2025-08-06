"use client"

import { useEffect, useState } from "react"

export default function AnimatedBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 10,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: "4s",
          }}
        />
      ))}

      {/* Floating meditation symbols */}
      <div
        className="absolute top-1/4 left-1/4 text-6xl text-white/10 animate-bounce"
        style={{ animationDuration: "6s" }}
      >
        🕉️
      </div>
      <div
        className="absolute top-3/4 right-1/4 text-4xl text-white/10 animate-bounce"
        style={{ animationDuration: "8s", animationDelay: "2s" }}
      >
        🧘‍♂️
      </div>
      <div
        className="absolute top-1/2 right-1/3 text-5xl text-white/10 animate-bounce"
        style={{ animationDuration: "7s", animationDelay: "4s" }}
      >
        🏔️
      </div>
    </div>
  )
}
