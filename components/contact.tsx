"use client"

import { MapPin, Instagram, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const WHATSAPP_NUMBER = "5511999081023"

export function Contact() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Fale conosco</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Entre em contato
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Quer ser voluntário, fazer uma doação ou saber mais sobre nosso trabalho? 
            Estamos prontos para conversar com você.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <MessageCircle className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-2">WhatsApp</h3>
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                +55 11 99908-1023
              </a>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Instagram className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Instagram</h3>
              <a 
                href="https://www.instagram.com/institutoparedao/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                @institutoparedao
              </a>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-medium text-foreground mb-2">Localização</h3>
              <p className="text-muted-foreground text-sm">
                Butantã - São Paulo - SP
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 rounded-full text-lg font-semibold"
            >
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Fale conosco pelo WhatsApp
              </a>
            </Button>
          </div>

          {/* Map */}
          <div className="mt-12 aspect-video rounded-xl overflow-hidden bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14628.169894036947!2d-46.76!3d-23.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM0JzQ4LjAiUyA0NsKwNDUnMzYuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Instituto Paredão"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
