import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CoreIdentity from './components/CoreIdentity'
import WhatIDo from './components/WhatIDo'
import FeaturedWork from './components/FeaturedWork'
import Process from './components/Process'
import Experience from './components/Experience'
import About from './components/About'

function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <Navbar />

      <main>
        <Hero />
        <CoreIdentity />
        <WhatIDo />
        <FeaturedWork />
        <Process />
        <Experience />
        <About />
        {/* Still to come: TechStack, Achievements, Footer (#contact) */}
      </main>
    </div>
  )
}

export default App
