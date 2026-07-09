import FadeIn from '../components/FadeIn';
import Shuffle from '../components/Shuffle';
import ElectricBorder from '../components/ElectricBorder';

interface Achievement {
  icon: string;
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
    icon: '🏆',
    title: 'Runner-Up - Omnitrix National Hackathon',
    description: 'Built "Sanjeevan", an innovative real-world solution and secured Runner-Up position among competing teams.',
    repoLink: 'https://github.com/AnuragTummapudi/Sanjeevani.git'
  },
  {
    icon: '🏆',
    title: 'Runner-Up - CodeFusion Hackathon (RD Conclave 2026)',
    description: 'Developed "Vaaradhi AI", a real-time patient healthcare management system powered by AI agents.',
    repoLink: 'https://github.com/AnuragTummapudi/Vaaradhi-AI.git'
  },
  {
    icon: '🚀',
    title: 'Hackathon Experience',
    description: 'Participated in 10+ hackathons, became finalist in 6+ competitions, and built multiple AI-driven and full-stack projects.'
  },
  {
    icon: '💻',
    title: 'Full Stack Development Journey',
    description: 'Completed a 62-hour Full Stack Development course and built production-level web and mobile applications.'
  },
  {
    icon: '🤖',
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
      style={{ background: '#0C0C0C' }}
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <Shuffle
          text="Achievements"
          shuffleDirection="up"
          duration={0.4}
          animationMode="random"
          shuffleTimes={2}
          ease="power3.out"
          stagger={0.03}
          tag="h2"
          className="font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)', color: '#D7E2EA' }}
        />
      </FadeIn>

      <div className="w-full max-w-5xl flex flex-col gap-6 sm:gap-8">
        {ACHIEVEMENTS.map((item, i) => (
          <FadeIn key={i} delay={i * 0.1} y={40} className="w-full">
            <ElectricBorder
              color="#5227FF"
              speed={1.5}
              chaos={0.15}
              borderRadius={24}
              className="w-full"
            >
              <div 
                className="w-full rounded-[24px] p-6 sm:p-8 md:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8"
                style={{
                  background: 'linear-gradient(180deg, rgba(20, 20, 20, 0.9) 0%, rgba(10, 10, 10, 0.9) 100%)',
                  boxShadow: 'inset 0px 1px 1px rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255,255,255,0.05)'
                }}
              >
                <div className="text-4xl sm:text-5xl shrink-0 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  {item.icon}
                </div>
                <div className="flex flex-col gap-3 w-full sm:w-auto flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                    
                    {item.repoLink && (
                      <a 
                        href={item.repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors shrink-0 w-fit text-sm font-medium text-white/90"
                      >
                        <GithubIcon />
                        View Repo
                      </a>
                    )}
                  </div>
                  <p className="text-[#A0A0A0] text-sm sm:text-base leading-relaxed">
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
