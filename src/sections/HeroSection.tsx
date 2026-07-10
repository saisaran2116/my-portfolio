import FadeIn from '../components/FadeIn';
import GooeyNav from '../components/GooeyNav';
import LightRays from '../components/LightRays';

const navLinks = ['About', 'Stack', 'Projects', 'Achievements', 'Contact'];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  const gooeyItems = navLinks.map(link => ({
    label: link,
    onClick: () => scrollTo(link)
  }));

  return (
    <section
      className="relative h-[100dvh] flex flex-col overflow-x-clip bg-transparent"
    >
      {/* ── LightRays — local hero background ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
      >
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

      {/* ── Navbar ── */}
      <FadeIn delay={0} y={-20} className="w-full flex-shrink-0 relative z-20">
        <div className="flex items-center justify-start md:justify-center pt-8 md:pt-10 pb-2 uppercase tracking-widest font-medium overflow-x-auto no-scrollbar px-4 md:px-0" style={{ fontSize: '13px' }}>
          <GooeyNav items={gooeyItems} />
        </div>
      </FadeIn>

      {/* ── Hero Heading ── */}
      <div className="flex flex-col justify-center flex-1 overflow-hidden px-4 md:px-8 relative z-10">
        <FadeIn delay={0.15} y={20} className="w-full">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-[0.4em] leading-none mb-2 md:mb-3"
            style={{ fontSize: 'clamp(0.9rem, 2vw, 1.8rem)' }}
          >
            Hi, i&apos;m
          </p>
        </FadeIn>

        <div className="overflow-hidden w-full">
          <FadeIn delay={0.25} y={60} className="w-full">
            <h1
              className="hero-heading font-black uppercase tracking-tight leading-[0.9] whitespace-nowrap w-full"
              style={{ fontSize: 'clamp(3.5rem, 19vw, 22rem)' }}
            >
              Sai Saran
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="flex-shrink-0 flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10">
        {/* Left description */}
        <FadeIn delay={0.4} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug
              max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            turning ideas into intelligent ai-powered real world solutions
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
