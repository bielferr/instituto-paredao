import Link from "next/link"
import { Heart, Instagram, MessageCircle, Mail, Linkedin } from "lucide-react"

const WHATSAPP_NUMBER = "5511999081023"

const quickLinks = [
  { href: "#sobre", label: "Sobre nós" },
  { href: "#atividades", label: "O que fazemos" },
  { href: "#impacto", label: "Nosso impacto" },
  { href: "#eventos", label: "Eventos" },
  { href: "#contato", label: "Contato" },
]

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.jpg" 
                alt="Instituto Paredão" 
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <span className="font-serif font-bold text-accent-foreground text-xl block">Instituto Paredão</span>
                <span className="text-accent-foreground/70 text-sm">Transformando vidas desde 2013</span>
              </div>
            </Link>
            <p className="text-accent-foreground/80 leading-relaxed max-w-md mb-6">
              ONG dedicada a transformar a realidade de jovens da comunidade Jardim Ivana 
              através de atividades socioesportivas e culturais. Acreditar é agir sobre o mundo 
              e transformá-lo.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/institutoparedao/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-foreground/10 hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-accent-foreground" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-foreground/10 hover:bg-primary transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-accent-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-accent-foreground text-lg mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-accent-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-accent-foreground text-lg mb-6">Contato</h3>
            <div className="space-y-4">
              <div>
                <p className="text-accent-foreground/80 text-sm">WhatsApp</p>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-foreground hover:text-primary transition-colors font-medium"
                >
                  +55 11 99908-1023
                </a>
              </div>
              <div>
                <p className="text-accent-foreground/80 text-sm">Localização</p>
                <p className="text-accent-foreground font-medium">Butantã - São Paulo - SP</p>
              </div>
              <div>
                <p className="text-accent-foreground/80 text-sm">Instagram</p>
                <a 
                  href="https://www.instagram.com/institutoparedao/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-foreground hover:text-primary transition-colors font-medium"
                >
                  @institutoparedao
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-accent-foreground/10">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-accent-foreground/70 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Instituto Paredão. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4 text-accent-foreground/70 text-sm">
              <span className="flex items-center gap-1">
                Feito com <Heart className="w-4 h-4 text-primary" /> por Gabriel
              </span>
              <a 
                href="mailto:gabrielferreiradesouza5513@gmail.com"
                className="hover:text-primary transition-colors"
                aria-label="E-mail do desenvolvedor"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/bielferr/?locale=pt"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="LinkedIn do desenvolvedor"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
