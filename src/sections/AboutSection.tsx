import { useState, useEffect } from 'react';
import FadeIn from '../components/FadeIn';
import Lanyard from '../components/Lanyard';
import { MapPin, GraduationCap, Code2, Globe } from 'lucide-react';

const roles = [
  "> Agentic AI Engineer_",
  "> Full Stack Developer_",
  "> Mobile App Developer_",
  "> MERN Stack Developer_"
];

const Typewriter = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const role = roles[currentRole];

    if (isDeleting) {
      if (currentText === "> ") {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
        setTypingSpeed(100);
      } else {
        setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, 30); // Faster delete
      }
    } else {
      if (currentText === role) {
        setTimeout(() => setIsDeleting(true), 2500); // Pause before delete
      } else {
        setTimeout(() => {
          setCurrentText(role.slice(0, currentText.length + 1));
        }, typingSpeed);
      }
    }
  }, [currentText, isDeleting, currentRole, typingSpeed]);

  return (
    <span className="text-cyan-400 font-mono text-lg sm:text-[22px] font-bold tracking-tight h-8 block mt-3 whitespace-nowrap overflow-visible min-w-[280px] sm:min-w-[340px]">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center text-left
        gap-10 sm:gap-14 lg:gap-20 relative z-10 max-w-7xl w-full justify-between">

        {/* Left text column */}
        <div className="flex flex-col items-start gap-8 max-w-2xl">

          {/* Header area */}
          <div className="flex flex-col items-start">


            <FadeIn delay={0.1} y={30} className="overflow-hidden w-full">
              <h2
                className="hero-heading font-black uppercase leading-[0.8] tracking-tighter select-none whitespace-nowrap"
                style={{
                  fontSize: 'clamp(2.5rem, 8vw, 8rem)',
                  display: 'inline-block',
                  paddingBottom: '10px'
                }}
              >
                ABOUT ME
              </h2>
            </FadeIn>

            <FadeIn delay={0.2} y={30} className="mt-8 flex flex-col gap-1">
              <h3 className="text-white/95 text-4xl sm:text-5xl font-black font-sans tracking-tighter drop-shadow-lg">
                Gaddanti Sai Saran
              </h3>

              <div className="flex items-center gap-2 mt-3 mb-2 px-4 py-1.5 bg-[#0a0b0e]/80 border border-cyan-500/30 rounded-full w-fit backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
                <span className="text-cyan-400 text-xs font-bold tracking-[0.15em] uppercase">Building AI Products</span>
              </div>

              <Typewriter />
            </FadeIn>
          </div>

          {/* Paragraph */}
          <FadeIn delay={0.3} y={30}>
            <p className="text-white/80 font-normal leading-[1.9] max-w-[580px] text-lg sm:text-[19px] mt-2">
              I'm Gaddanti Sai Saran, a Computer Science student specializing in{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] font-bold">AI & Future Technologies</span>{" "}
              at SRM University AP.
              <br /><br />
              I build intelligent{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] font-bold">AI systems</span>, scalable{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)] font-bold">full-stack applications</span>,
              and innovative digital products that solve real-world problems.
            </p>
          </FadeIn>

          {/* Info Grid */}
          <FadeIn delay={0.4} y={30} className="w-full mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
              {/* Item 1 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <MapPin className="text-cyan-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Location</span>
                  <span className="text-white/95 font-semibold text-sm sm:text-base tracking-wide">Vijayawada, India</span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <GraduationCap className="text-cyan-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Education</span>
                  <span className="text-white/95 font-semibold text-sm sm:text-base tracking-wide">B.Tech CS (2028)</span>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <Code2 className="text-cyan-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Focus</span>
                  <span className="text-white/95 font-semibold text-sm sm:text-base tracking-wide">AI & Full-Stack</span>
                </div>
              </div>

              {/* Item 4 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                  <Globe className="text-cyan-400 w-5 h-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase mb-1">Interests</span>
                  <span className="text-white/95 font-semibold text-sm sm:text-base tracking-wide">Agentic AI & Web</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right profile card column */}
        <FadeIn delay={0.5} y={40} className="w-full h-[400px] sm:h-[600px] lg:h-[750px] max-w-[400px] sm:max-w-[600px] lg:max-w-[700px] lg:mt-0 self-center">
          <Lanyard
            position={[0, 0, 12.5]}
            gravity={[0, -40, 0]}
            frontImage="/avatar.png"
            backImage="/card-back.svg"
            lanyardImage="/lanyard-pattern.svg"
            imageFit="cover"
          />
        </FadeIn>
      </div>
    </section>
  );
}
