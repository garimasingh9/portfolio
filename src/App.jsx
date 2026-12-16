import DepthInteractions from './components/DepthInteractions'
import SectionBackground from './components/SectionBackground'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import CodingProfiles from './components/CodingProfiles'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <DepthInteractions />
      <SectionBackground />
      <>
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <CodingProfiles />
            <Projects />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
      </>
    </>
  )
}

export default App
