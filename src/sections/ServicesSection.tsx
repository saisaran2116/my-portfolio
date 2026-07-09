import FadeIn from '../components/FadeIn';
import Shuffle from '../components/Shuffle';

interface Tech {
  label: string;
  icon: string; // devicon CDN URL or shields badge
}

const ROWS: { category: string; techs: Tech[]; dir: 'left' | 'right' }[] = [
  {
    category: 'Frontend',
    dir: 'left',
    techs: [
      { label: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { label: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { label: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { label: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { label: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
      { label: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
      { label: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
      { label: 'Expo', icon: 'https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white' },
      { label: 'Framer Motion', icon: 'https://img.shields.io/badge/Framer-0055FF?style=flat-square&logo=framer&logoColor=white' },
    ],
  },
  {
    category: 'Backend',
    dir: 'right',
    techs: [
      { label: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { label: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
      { label: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { label: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      { label: 'JWT', icon: 'https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white' },
      { label: 'REST API', icon: 'https://img.shields.io/badge/REST_API-02569B?style=flat-square' },
      { label: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
      { label: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    ],
  },
  {
    category: 'AI Engineering',
    dir: 'left',
    techs: [
      { label: 'Gemini AI', icon: 'https://img.shields.io/badge/Gemini_AI-8E75B2?style=flat-square&logo=google&logoColor=white' },
      { label: 'Agentic AI', icon: 'https://img.shields.io/badge/Agentic_AI-7C3AED?style=flat-square' },
      { label: 'LLM Engineering', icon: 'https://img.shields.io/badge/LLM_Engineering-412991?style=flat-square' },
      { label: 'Prompt Engineering', icon: 'https://img.shields.io/badge/Prompt_Engineering-FF6F00?style=flat-square' },
      { label: 'RAG Systems', icon: 'https://img.shields.io/badge/RAG_Systems-6366F1?style=flat-square' },
      { label: 'Machine Learning', icon: 'https://img.shields.io/badge/Machine_Learning-0A66C2?style=flat-square' },
      { label: 'OpenAI', icon: 'https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white' },
      { label: 'LangChain', icon: 'https://img.shields.io/badge/LangChain-000000?style=flat-square' },
    ],
  },
  {
    category: 'Database',
    dir: 'right',
    techs: [
      { label: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
      { label: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
      { label: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
      { label: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
      { label: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    dir: 'left',
    techs: [
      { label: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg' },
      { label: 'Netlify', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg' },
      { label: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
      { label: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
      { label: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
      { label: 'Render', icon: 'https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black' },
    ],
  },
  {
    category: 'Tools & Design',
    dir: 'right',
    techs: [
      { label: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
      { label: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
      { label: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
      { label: 'Canva', icon: 'https://img.shields.io/badge/Canva-00C4CC?style=flat-square&logo=canva&logoColor=white' },
      { label: 'GitHub Copilot', icon: 'https://img.shields.io/badge/GitHub_Copilot-000000?style=flat-square&logo=githubcopilot' },
      { label: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg' },
    ],
  },
];

function isBadge(url: string) {
  return url.includes('shields.io') || url.includes('img.shields');
}

function TechItem({ tech }: { tech: Tech }) {
  return (
    <div className="flex items-center gap-3 flex-shrink-0 px-4 py-2 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.05)' }}>
      {isBadge(tech.icon) ? (
        <img src={tech.icon} alt={tech.label} className="h-5" loading="lazy" />
      ) : (
        <>
          <img src={tech.icon} alt={tech.label} className="w-7 h-7 object-contain" loading="lazy" />
          <span className="text-[#D7E2EA] font-medium text-sm whitespace-nowrap">{tech.label}</span>
        </>
      )}
    </div>
  );
}

function MarqueeRow({ techs, dir }: { techs: Tech[]; dir: 'left' | 'right' }) {
  const doubled = [...techs, ...techs, ...techs, ...techs];
  const animClass = dir === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  return (
    <div className="flex overflow-hidden w-full">
      <div className={`flex ${animClass}`} style={{ willChange: 'transform' }}>
        {doubled.map((tech, i) => (
          <TechItem key={`${tech.label}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="stack"
      className="relative bg-[#0C0C0C]
        rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]
        px-0 py-20 sm:py-24 md:py-32 overflow-hidden"
    >
      {/* ── Animated Heading ── */}
      <div className="px-5 sm:px-8 md:px-10 pt-4 pb-14 sm:pb-16 md:pb-20 overflow-hidden">

        {/* Eyebrow label */}
        <FadeIn delay={0} y={20}>
          <p className="text-center uppercase tracking-[0.4em] font-medium mb-6 md:mb-8"
            style={{ color: '#D7E2EA', opacity: 0.5, fontSize: 'clamp(0.65rem, 1.2vw, 0.9rem)' }}>
            Technologies &amp; Tools I work with
          </p>
        </FadeIn>

        {/* Giant animated "STACK" — each letter staggers in */}
        <div className="flex items-end justify-center overflow-hidden">
          <FadeIn delay={0.1} y={80} className="w-full flex justify-center">
            <Shuffle
              text="STACK"
              shuffleDirection="up"
              duration={0.4}
              animationMode="random"
              shuffleTimes={2}
              ease="power3.out"
              stagger={0.03}
              tag="h2"
              className="font-black uppercase leading-none tracking-tighter select-none"
              style={{
                fontSize: 'clamp(5rem, 22vw, 22rem)',
                color: '#BBCCD7',
                display: 'inline-block',
                lineHeight: 1,
                opacity: 0.8,
              }}
            />
          </FadeIn>
        </div>

        {/* Animated underline + floating tags row */}
        <FadeIn delay={0.55} y={20}>
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            {['Agentic AI', 'Full Stack', 'Mobile', 'Cloud'].map((tag, i) => (
              <span
                key={tag}
                className="text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border font-medium"
                style={{
                  borderColor: 'rgba(215,226,234,0.2)',
                  color: 'rgba(215,226,234,0.7)',
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Rows */}
      <div className="flex flex-col gap-0">
        {ROWS.map((row, i) => (
          <FadeIn key={row.category} delay={i * 0.08} y={20}>
            <div
              className="flex items-center gap-0 py-4 sm:py-5"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              {/* Category label — fixed left */}
              <div
                className="flex-shrink-0 w-[110px] sm:w-[140px] md:w-[160px] pl-5 sm:pl-8 md:pl-10 pr-4"
              >
                <span
                  className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold"
                  style={{ color: '#D7E2EA', opacity: 0.6 }}
                >
                  {row.category}
                </span>
              </div>

              {/* Separator */}
              <div className="w-px h-8 flex-shrink-0" style={{ background: 'rgba(255,255,255,0.15)' }} />

              {/* Scrolling icons */}
              <div className="flex-1 overflow-hidden">
                <MarqueeRow techs={row.techs} dir={row.dir} />
              </div>
            </div>
          </FadeIn>
        ))}

        {/* Bottom border */}
        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />
      </div>

      {/* Inline keyframe styles */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 22s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 22s linear infinite;
        }
      `}</style>
    </section>
  );
}
