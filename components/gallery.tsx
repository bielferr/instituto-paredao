"use client"

import { useState } from "react"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20191130-WA0056-vZN0v1je22Zr724JHtdHrGtUOo2ORt.jpg",
    alt: "Treino de jiu-jitsu com instrutor e criança",
    category: "Jiu-Jitsu",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0850.JPG-etU2S7OgN0Idf7p1YERffF9Xxpyrn9.jpeg",
    alt: "Jovens praticando jiu-jitsu",
    category: "Jiu-Jitsu",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dj2O33fMZOF6BqTaPFUjs9oK7oehRy.png",
    alt: "Turma de jiu-jitsu em frente ao mural",
    category: "Jiu-Jitsu",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tPV5UY8qTK84SDPvzkp0eiC7N79hyw.png",
    alt: "Instrutor ensinando técnicas de jiu-jitsu",
    category: "Jiu-Jitsu",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4316.JPG-omBMVdcJaaMHhBinnrY58kTdJtPwop.jpeg",
    alt: "Evento cultural com apresentação de rap",
    category: "Eventos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4257.JPG-JHsJPvEqWQrDxrgCz8SRy1M0YPPejR.jpeg",
    alt: "Voluntários do Instituto Paredão",
    category: "Equipe",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VX8HXjhRTimRlg9NLegAy8jFL8PSS0.png",
    alt: "Atendimento em evento comunitário",
    category: "Eventos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4235.JPG-E07Q6wWATmsh6ubTbXMGSJq4rNTj33.jpeg",
    alt: "Aula de música e percussão",
    category: "Música",
  },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="galeria" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Galeria</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Momentos que transformam
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Confira registros das nossas atividades e eventos que fazem a diferença 
            na vida de jovens da comunidade.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image.src)}
              className="group relative aspect-square overflow-hidden rounded-xl bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
                  {image.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
            aria-label="Fechar"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Imagem ampliada"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
