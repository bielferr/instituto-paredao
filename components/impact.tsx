import { Gift, Package, Users } from "lucide-react"

const impacts = [
  {
    icon: Gift,
    title: "Eventos Comemorativos",
    description: "Organizamos eventos em datas comemorativas com o objetivo de trazer alegria para os moradores da região. Os nossos maiores projetos são a festa de Dia das Crianças e o Apadrinhamento do Natal.",
    highlight: "Centenas de crianças beneficiadas",
  },
  {
    icon: Package,
    title: "Assistência Social",
    description: "Durante a pandemia, iniciamos um trabalho emergencial de assistência social nas comunidades da região. Doamos cestas básicas e máscaras para famílias em situação de vulnerabilidade.",
    highlight: "500+ famílias assistidas",
  },
  {
    icon: Users,
    title: "Formação de Cidadãos",
    description: "A experiência dos últimos anos nos confirmou o poder das atividades socioesportivas e culturais na formação de seres humanos mais éticos, responsáveis e preparados para a vida.",
    highlight: "12+ anos de transformação",
  },
]

export function Impact() {
  return (
    <section id="impacto" className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary-foreground/80 uppercase tracking-wider">Nosso impacto</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-4 mb-6 text-balance">
            Transformando a comunidade
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Nossa atuação vai além das atividades semanais. Trabalhamos em três frentes 
            para criar um impacto real e duradouro na vida das famílias.
          </p>
        </div>

        {/* Impact Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {impacts.map((impact, index) => (
            <div 
              key={index} 
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20 hover:border-primary-foreground/40 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-foreground/20 mb-6">
                <impact.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary-foreground mb-4">{impact.title}</h3>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">{impact.description}</p>
              <div className="inline-flex items-center gap-2 text-primary-foreground text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                {impact.highlight}
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-20 text-center">
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground italic max-w-3xl mx-auto leading-relaxed">
            &ldquo;Acreditar é agir sobre o mundo e transformá-lo. 
            Cada jovem que formamos é uma semente de esperança plantada na comunidade.&rdquo;
          </blockquote>
          <p className="mt-6 text-primary-foreground/70">— Equipe Instituto Paredão</p>
        </div>
      </div>
    </section>
  )
}
