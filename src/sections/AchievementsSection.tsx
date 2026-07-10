import FadeIn from '../components/FadeIn';
import ElectricBorder from '../components/ElectricBorder';

interface Achievement {
  title: string;
  description: string;
  repoLink?: string;
}

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.113.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Runner-Up - Omnitrix National Hackathon',
    description: 'Built "Sanjeevan", an innovative real-world solution and secured Runner-Up position among competing teams.',
    repoLink: 'https://github.com/AnuragTummapudi/Sanjeevani.git'
  },
  {
    title: 'Runner-Up - CodeFusion Hackathon (RD Conclave 2026)',
    description: 'Developed "Vaaradhi AI", a real-time patient healthcare management system powered by AI agents.',
    repoLink: 'https://github.com/AnuragTummapudi/Vaaradhi-AI.git'
  },
  {
    title: 'Hackathon Experience',
    description: 'Participated in 10+ hackathons, became finalist in 6+ competitions, and built multiple AI-driven and full-stack projects.'
  },
  {
    title: 'Full Stack Development Journey',
    description: 'Completed a 62-hour Full Stack Development course and built production-level web and mobile applications.'
  },
  {
    title: 'AI & Innovation',
    description: 'Created AI-powered projects using LLMs, AI Agents, Gemini API, and modern software technologies.'
  }
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative w-full flex flex-col items-center overflow-hidden
        px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24"
      style={{ background: 'transparent' }}
    >
      <div className="flex items-end justify-center overflow-hidden w-full mb-16 sm:mb-20 md:mb-24">
        <FadeIn delay={0} y={40} className="w-full flex justify-center">
          <h2
            className="hero-heading font-black uppercase leading-[0.8] tracking-tighter select-none"
            style={{
              fontSize: 'clamp(2.5rem, 9vw, 9rem)',
              display: 'inline-block',
              paddingBottom: '20px'
            }}
          >
            ACHIEVEMENTS
          </h2>
        </FadeIn>
      </div>

      <div className="w-full max-w-5xl flex flex-col gap-6 sm:gap-8">
        {ACHIEVEMENTS.map((item, i) => (
          <FadeIn key={i} delay={i * 0.1} y={40} className="w-full relative group">
            {/* Glowing backdrop layer */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-[24px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            {/* Main Card */}
            <ElectricBorder borderRadius={24} className="w-full transition-transform duration-500 hover:scale-[1.01]">
              <div
                className="relative w-full h-full rounded-[24px] p-6 sm:p-8 md:p-10 flex flex-col gap-4 sm:gap-5 overflow-hidden"
                style={{
                  background: 'rgba(10, 12, 16, 0.7)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}
              >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500/0 via-cyan-400 to-purple-500/0 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {/* Futuristic glowing dot instead of big icon */}
                  <div className="relative flex items-center justify-center shrink-0 w-3 h-3">
                    <div className="absolute w-full h-full bg-cyan-400 rounded-full animate-ping opacity-60" />
                    <div className="relative w-1.5 h-1.5 bg-cyan-300 rounded-full" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight drop-shadow-md">
                    {item.title}
                  </h3>
                </div>

                {item.repoLink && (
                  <a
                    href={item.repoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 shrink-0 w-fit text-sm font-semibold text-white group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] relative z-10"
                  >
                    <GithubIcon />
                    View Source
                  </a>
                )}
              </div>
              
              <div className="pl-7">
                <p className="text-[#94a3b8] text-base sm:text-lg leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
              </div>
            </ElectricBorder>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
