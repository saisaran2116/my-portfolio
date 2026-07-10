import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import AchievementsSection from './sections/AchievementsSection';
import ContactSection from './sections/ContactSection';
import LightRays from './components/LightRays';
import TargetCursor from './components/TargetCursor';
import CyberBackground from './components/CyberBackground';

export default function App() {
  return (
    <>
      <TargetCursor 
        targetSelector="a, button, .cursor-target, .live-project-btn"
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        cursorColor="#00ffff"
        cursorColorOnTarget="#ffffff"
      />
      <CyberBackground />
      <div className="fixed inset-0 z-[-2]" style={{ background: '#0C0C0C', pointerEvents: 'none' }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
        />
      </div>
      <main style={{ overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </>
  );
}
