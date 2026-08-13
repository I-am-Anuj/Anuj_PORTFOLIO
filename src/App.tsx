import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import SkillsMatrix from './components/SkillsMatrix'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-obsidian-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <SkillsMatrix />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
