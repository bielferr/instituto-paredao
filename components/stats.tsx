"use client"

import { useEffect, useState, useRef } from "react"
import { Users, Calendar, Award, Heart } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: 30,
    suffix: "+",
    label: "Jovens Atendidos Semanalmente",
  },
  {
    icon: Calendar,
    value: 12,
    suffix: "+",
    label: "Anos de Atuação",
  },
  {
    icon: Award,
    value: 500,
    suffix: "+",
    label: "Famílias Beneficiadas",
  },
  {
    icon: Heart,
    value: 100,
    suffix: "%",
    label: "Dedicação da Equipe",
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, value])

  return (
    <div ref={ref} className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
      {count}{suffix}
    </div>
  )
}

export function Stats() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground mt-2 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
