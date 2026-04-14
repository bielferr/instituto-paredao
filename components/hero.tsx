"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Heart, MessageCircle } from "lucide-react"

const WHATSAPP_NUMBER = "5511999081023"
const WHATSAPP_MESSAGE = "Olá! Gostaria de apoiar o Instituto Paredão."

export function Hero() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Dark Overlay */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/video-ong1-GB8tkZSYboELKEe6kcIydDlGAVFQg1.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary rounded-full px-4 py-2 mb-8">
            <Heart className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">Transformando vidas desde 2013</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 text-balance">
            Acreditar é agir sobre o mundo e{" "}
            <span className="underline decoration-primary decoration-4 underline-offset-8">transformá-lo</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            Mudando a vida de jovens da comunidade Jardim Ivana através de atividades 
            socioesportivas e culturais como jiu-jitsu, capoeira e percussão.
          </p>

          {/* CTA Button */}
          <div className="flex items-center justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6 rounded-full font-semibold"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Abrace essa causa
              </a>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-white/60" />
        </div>
      </div>
    </section>
  )
}
