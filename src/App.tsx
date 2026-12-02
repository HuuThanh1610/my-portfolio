import Dock from '@/components/ui/Dock'
import TopBar from '@/components/ui/TopBar'
import Footer from '@/components/ui/Footer'
import InteractiveBackground from '@/components/ui/InteractiveBackground'
import Hero from '@/components/sections/Hero'
import Contribution from '@/components/sections/Contribution'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Process from '@/components/sections/Process'
import Contact from '@/components/sections/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen bg-transparent">
      <InteractiveBackground />
      <div className="grain" aria-hidden />
      <Dock />
      <div className="page-shell relative z-10">
        <TopBar />
        <main>
          <Hero />
          <About />
          <Contribution />
          <Projects />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
