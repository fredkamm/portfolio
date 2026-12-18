import useScrollMotion from "./hooks/useScrollMotion"
import Header from "./components/sections/Header"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import WhatIDo from "./components/sections/WhatIDo"
import Work from "./components/sections/Work"
import Skills from "./components/sections/Skills"
import Reviews from "./components/sections/Reviews"
import Contact from "./components/sections/Contact"
import Footer from "./components/sections/Footer"

export default function App() {
  useScrollMotion()
  return (
    <>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      </div>
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <WhatIDo />
          <Work />
          <Skills />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
