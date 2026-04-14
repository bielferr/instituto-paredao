import { Target, Eye, Sparkles } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Sobre nós</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Quem somos
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0908.JPG-2z190TdtKThDjsKUtHAyxKzjsiVouu.jpeg"
                alt="Jovens atletas de jiu-jitsu do Instituto Paredão"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              O <strong className="text-foreground">Instituto Paredão</strong> é uma ONG fundada em 2013 com a difícil 
              tarefa de transformar a realidade das famílias da região do <strong className="text-foreground">Jardim Ivana</strong>, 
              um bairro da zona oeste de São Paulo.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tínhamos o sonho de trazer esperança para toda uma geração de jovens da nossa comunidade, 
              e foi nesse contexto que surgiu a ideia de <strong className="text-foreground">ressignificar um espaço</strong> anteriormente 
              utilizado para práticas inadequadas e ilícitas.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hoje, esse espaço é sinônimo de <strong className="text-primary">transformação</strong>, 
              <strong className="text-primary"> esperança</strong> e <strong className="text-primary">oportunidade</strong> para 
              dezenas de jovens da comunidade.
            </p>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">Missão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Transformar a realidade de jovens em situação de vulnerabilidade social através de atividades 
              socioesportivas e culturais que promovam cidadania, ética e responsabilidade.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
              <Eye className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">Visão</h3>
            <p className="text-muted-foreground leading-relaxed">
              Ser referência em transformação social na zona oeste de São Paulo, inspirando outras comunidades 
              a acreditarem no poder da educação e do esporte como ferramentas de mudança.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6">
              <Sparkles className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground mb-4">Valores</h3>
            <p className="text-muted-foreground leading-relaxed">
              Respeito, disciplina, solidariedade e amor ao próximo. Acreditamos que o esporte e a cultura 
              têm o poder de formar seres humanos mais éticos e responsáveis.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
