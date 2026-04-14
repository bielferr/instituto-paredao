import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Activities } from "@/components/activities"
import { Gallery } from "@/components/gallery"
import { Impact } from "@/components/impact"
import { Events } from "@/components/events"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Activities />
      <Gallery />
      <Impact />
      <Events />
      <Contact />
      <Footer />
    </main>
  )
}
