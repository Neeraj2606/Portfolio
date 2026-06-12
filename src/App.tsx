import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="gradient-bg fixed top-0 left-0 right-0 z-[200] h-[3px] origin-left"
        style={{ scaleX: progress }}
      />

      {/* Background glows */}
      <div className="bg-glow h-[480px] w-[480px] bg-[#4338ca] -top-40 -right-30" />
      <div className="bg-glow h-[420px] w-[420px] bg-[#0e7490] -bottom-36 -left-36" />

      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
