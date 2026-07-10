import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { Mail } from 'lucide-react';

const ContactTerminalWidget = () => {
  const [lines, setLines] = useState<string[]>([]);
  const fullLines = [
    "> scanning_network...",
    "> locating_developer...",
    "> Sai_Saran.profile_found",
    "> AI_engineer_status: ACTIVE",
    "> email: gaddantisaisaran@gmail.com",
    "> location: Vijayawada, India",
    "> collaboration_mode: ENABLED",
    "> ready_to_build = true"
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < fullLines.length) {
        setLines(prev => [...prev, fullLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[400px] lg:min-h-full p-5 sm:p-8 rounded-2xl bg-[#0a0b0e]/80 border border-cyan-500/30 backdrop-blur-xl shadow-[inset_0_0_30px_rgba(34,211,238,0.05)] font-mono text-xs sm:text-sm md:text-base lg:text-lg flex flex-col">
      <div className="flex gap-2 mb-6 border-b border-white/5 pb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
        <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
      </div>
      <div className="flex flex-col justify-between flex-1 py-4">
        {lines.map((line, i) => (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            key={i}
            className={
              i >= 3
                ? "text-cyan-400 font-bold drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"
                : "text-gray-400"
            }
          >
            {line}
          </motion.span>
        ))}
        {lines.length < fullLines.length && (
          <span className="w-2 sm:w-2.5 md:w-3 h-4 sm:h-5 md:h-6 bg-cyan-400 animate-pulse inline-block mt-1 shadow-[0_0_8px_rgba(34,211,238,1)]" />
        )}
      </div>
    </div>
  );
};

export default function ContactSection() {
  return (
    <section id="contact" className="relative w-full min-h-screen flex flex-col overflow-hidden bg-transparent">

      <div className="flex-1 flex flex-col items-center justify-center w-full pt-16 pb-12 sm:pt-20 sm:pb-16 z-20">
        {/* ── Heading Area ── */}
        <div className="flex flex-col items-center w-full px-5">


        <div className="flex items-end justify-center overflow-hidden w-full">
          <FadeIn delay={0.1} y={40} className="w-full flex justify-center">
            <h2
              className="hero-heading font-black uppercase leading-[0.8] tracking-tighter select-none"
              style={{
                fontSize: 'clamp(4rem, 16vw, 16rem)',
                display: 'inline-block',
                paddingBottom: '20px'
              }}
            >
              CONTACT
            </h2>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} y={20} className="mt-4 md:mt-8 max-w-2xl text-center">
          <p className="text-gray-300 font-light leading-relaxed text-base sm:text-lg md:text-xl">
            Let's build intelligent systems together.<br className="hidden sm:block" />
            Open for <span className="text-cyan-400 font-semibold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">AI collaborations</span>,{" "}
            <span className="text-cyan-400 font-semibold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">full-stack projects</span>,
            and <span className="text-cyan-400 font-semibold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">innovative product ideas</span>.
          </p>
        </FadeIn>
      </div>

      {/* ── 2-Column Dashboard Layout ── */}
        <div className="w-full max-w-6xl mx-auto px-5 mt-10 sm:mt-16 flex flex-col lg:flex-row items-stretch gap-10 lg:gap-16">

          {/* LEFT COLUMN: Status & Links */}
          <div className="flex flex-col justify-center gap-6 w-full lg:w-5/12">

          <FadeIn delay={0.3} y={20}>
            <div className="p-6 rounded-2xl bg-[#0a0b0e]/60 border border-cyan-500/20 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 group">
              <div className="flex items-center gap-3 mb-5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,1)]"></span>
                </span>
                <span className="text-white font-black tracking-widest text-sm uppercase drop-shadow-md">SYSTEM ACTIVE</span>
              </div>
              <div className="flex flex-col gap-2 text-xs font-mono text-cyan-400/80 font-bold tracking-widest pl-2 border-l-2 border-cyan-500/30">
                <span className="text-gray-500 mb-1">OPEN FOR:</span>
                <span className="hover:text-cyan-300 transition-colors cursor-default">&gt; AI PROJECTS</span>
                <span className="hover:text-cyan-300 transition-colors cursor-default">&gt; INTERNSHIPS</span>
                <span className="hover:text-cyan-300 transition-colors cursor-default">&gt; HACKATHONS</span>
                <span className="hover:text-cyan-300 transition-colors cursor-default">&gt; COLLABORATIONS</span>
              </div>
            </div>
          </FadeIn>

          <div className="flex flex-col gap-4">
            <FadeIn delay={0.4} y={20}>
              <a href="mailto:gaddantisaisaran@gmail.com" className="block w-full">
                <motion.div whileHover={{ scale: 1.02, rotate: -1, y: -2 }} className="flex items-center gap-4 p-5 rounded-2xl bg-[#0a0b0e]/60 border border-white/10 backdrop-blur-lg hover:border-cyan-400/50 hover:bg-cyan-500/5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all shadow-[inset_0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[inset_0_0_20px_rgba(34,211,238,0.2)]">
                    <Mail className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0)] group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-xs tracking-widest uppercase mb-1">Email</span>
                    <span className="text-gray-400 text-[11px] sm:text-xs font-mono group-hover:text-cyan-400/80 transition-colors">gaddantisaisaran@gmail.com</span>
                  </div>
                </motion.div>
              </a>
            </FadeIn>

            <FadeIn delay={0.5} y={20}>
              <a href="https://linkedin.com/in/sai-saran-gaddanti" target="_blank" rel="noreferrer" className="block w-full">
                <motion.div whileHover={{ scale: 1.02, rotate: 1, y: -2 }} className="flex items-center gap-4 p-5 rounded-2xl bg-[#0a0b0e]/60 border border-white/10 backdrop-blur-lg hover:border-cyan-400/50 hover:bg-cyan-500/5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all shadow-[inset_0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[inset_0_0_20px_rgba(34,211,238,0.2)]">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" alt="LinkedIn" className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" style={{ filter: 'grayscale(100%) sepia(100%) hue-rotate(180deg) saturate(300%) brightness(0.8)' }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-xs tracking-widest uppercase mb-1">LinkedIn</span>
                    <span className="text-gray-400 text-xs font-mono group-hover:text-cyan-400/80 transition-colors">Let's Connect</span>
                  </div>
                </motion.div>
              </a>
            </FadeIn>

            <FadeIn delay={0.6} y={20}>
              <a href="https://github.com/saisaran2116" target="_blank" rel="noreferrer" className="block w-full">
                <motion.div whileHover={{ scale: 1.02, rotate: -1, y: -2 }} className="flex items-center gap-4 p-5 rounded-2xl bg-[#0a0b0e]/60 border border-white/10 backdrop-blur-lg hover:border-cyan-400/50 hover:bg-cyan-500/5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all shadow-[inset_0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[inset_0_0_20px_rgba(34,211,238,0.2)]">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity" style={{ filter: 'invert(1)' }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-xs tracking-widest uppercase mb-1">GitHub</span>
                    <span className="text-gray-400 text-xs font-mono group-hover:text-cyan-400/80 transition-colors">View AI Projects</span>
                  </div>
                </motion.div>
              </a>
            </FadeIn>
          </div>
        </div>

        {/* RIGHT COLUMN: Terminal Widget */}
          <div className="flex flex-col justify-center w-full lg:w-7/12">
            <FadeIn delay={0.5} y={20} className="h-full w-full flex">
              <ContactTerminalWidget />
            </FadeIn>
          </div>
        </div>
      </div>

      {/* ── Footer Signature ── */}
      <div className="w-full mt-auto pt-12 pb-12 border-t border-white/10 flex flex-col items-center justify-center gap-3 z-20 bg-black/40 backdrop-blur-lg relative overflow-hidden">

        {/* Animated bottom glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.5)]" />

        <div className="flex flex-col items-center text-center gap-2 z-10">
          <span className="text-cyan-400 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
            Build the future with collaboration
          </span>
          <span className="text-gray-400 text-[10px] sm:text-xs font-mono tracking-[0.1em] mt-1">
            Made by <span className="text-white font-bold">Gaddanti Sai Saran</span> © 2026
          </span>
        </div>
      </div>

    </section>
  );
}
