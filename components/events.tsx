import { Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const events = [
  {
    title: "Festa do Dia das Crianças",
    date: "Outubro",
    location: "Butantã, São Paulo",
    description: "Um dia especial repleto de brincadeiras, lanches e muita alegria para as crianças da comunidade. Voluntários preparam comidas e organizam atividades.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-efiM8dHfpFohUzg9DMYgxSDTKOzHjt.png",
  },
  {
    title: "Apadrinhamento de Natal",
    date: "Dezembro",
    location: "Butantã, São Paulo",
    description: "Campanha solidária onde padrinhos presenteiam crianças da comunidade com brinquedos e presentes de Natal.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-z5JhAfLUUMhvPLTz7giKzqjgYk1s18.png",
  },
  {
    title: "Aulas de Verão",
    date: "Janeiro",
    location: "Sede do Instituto",
    description: "Programação especial de férias com aulas de jiu-jitsu, capoeira e atividades culturais para os jovens da comunidade.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yrQx7SQ4BeM0X73zpGX8nQ1gHd2vUP.png",
  },
]

export function Events() {
  return (
    <section id="eventos" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Próximos eventos</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Participe dos nossos eventos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Organizamos eventos especiais ao longo do ano para levar alegria e esperança 
            para as famílias da comunidade.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <article 
              key={index} 
              className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg group"
            >
              {/* Event Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">{event.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{event.description}</p>
                
                {/* Event Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <Link href="#contato">Quero ser voluntário</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
