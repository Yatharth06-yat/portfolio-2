import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DiagonalRibbons from './components/DiagonalRibbons';
import IllustrationStrip from './components/IllustrationStrip';
import About from './components/About';
import SkillsLandscape from './components/SkillsLandscape';
import ProjectShowcase from './components/ProjectShowcase';
import Timeline from './components/Timeline';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Journey from './components/Journey';
import Contact from './components/Contact';
import FloatingCTA from './components/FloatingCTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Scaler × Flow Minimal Floating Pill Navbar */}
      <Navbar />

      {/* Main Flow */}
      <main id="main-content">
        <Hero />
        <DiagonalRibbons />
        <IllustrationStrip />
        <About />
        <SkillsLandscape />
        <ProjectShowcase />
        <Timeline />
        <CompetitiveProgramming />
        <Journey />
        <Contact />
      </main>

      {/* Persistent Sticky Floating CTA */}
      <FloatingCTA />

      {/* Editorial Footer */}
      <Footer />
    </>
  );
}

export default App;
