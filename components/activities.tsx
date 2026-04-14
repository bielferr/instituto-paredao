"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const activities = [
  {
    id: "jiu-jitsu",
    title: "Jiu-Jitsu",
    description: "Arte marcial que desenvolve disciplina, respeito e autoconfiança. Nossas aulas são ministradas aos sábados por instrutores voluntários qualificados que acreditam no poder transformador do esporte.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20191130-WA0069-f6lCm2dvIiS4xvq1CAiicWdOKxaiY1.jpg",
    benefits: ["Disciplina e foco", "Autodefesa", "Controle emocional", "Trabalho em equipe"],
  },
  {
    id: "capoeira",
    title: "Capoeira",
    description: "Manifestação cultural brasileira que une luta, dança e música. A capoeira resgata a cultura afro-brasileira e promove a expressão corporal, ritmo e integração entre os participantes.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4391.JPG-MtN5wAL0iZBuEk5eOBhyMMBnakscOD.jpeg",
    benefits: ["Cultura brasileira", "Expressão corporal", "Ritmo e música", "Identidade cultural"],
  },
  {
    id: "percussao",
    title: "Percussão",
    description: "Aulas de instrumentos de percussão que desenvolvem coordenação motora, ritmo e trabalho em grupo. Os alunos aprendem a tocar em conjunto, criando uma verdadeira orquestra de tambores.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4235.JPG-E07Q6wWATmsh6ubTbXMGSJq4rNTj33.jpeg",
    benefits: ["Coordenação motora", "Trabalho em grupo", "Criatividade", "Expressão artística"],
  },
]

export function Activities() {
  const [activeTab, setActiveTab] = useState("jiu-jitsu")

  const activeActivity = activities.find((a) => a.id === activeTab)

  return (
    <section id="atividades" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Nossas atividades</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Como fazemos a diferença
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Todos os sábados, oferecemos aulas gratuitas de jiu-jitsu, capoeira e percussão 
            para jovens da comunidade. O esporte e a cultura transformam vidas.
          </p>
        </div>

        {/* Activity Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {activities.map((activity) => (
            <button
              key={activity.id}
              onClick={() => setActiveTab(activity.id)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300",
                activeTab === activity.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              )}
            >
              {activity.title}
            </button>
          ))}
        </div>

        {/* Activity Content */}
        {activeActivity && (
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={activeActivity.image}
                  alt={activeActivity.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
              {/* Activity Badge */}
              <div className="absolute top-6 left-6 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                Aos Sábados
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                {activeActivity.title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {activeActivity.description}
              </p>

              {/* Benefits */}
              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Benefícios:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {activeActivity.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
