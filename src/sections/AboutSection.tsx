import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import Shuffle from '../components/Shuffle';
import ContactButton from '../components/ContactButton';

const ABOUT_TEXT =
  "I'm Gaddanti Sai Saran, a Computer Science student specializing in AI & Future Technologies at SRM University AP. I build intelligent AI systems, scalable full-stack applications, and innovative digital products that solve real-world problems.";

const DECORATIONS = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Moon icon',
    posClass: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    sizeClass: 'w-[120px] sm:w-[160px] md:w-[210px]',
    fadeX: -80,
    fadeDelay: 0.1,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D object',
    posClass: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    sizeClass: 'w-[100px] sm:w-[140px] md:w-[180px]',
    fadeX: -80,
    fadeDelay: 0.25,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Lego icon',
    posClass: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    sizeClass: 'w-[120px] sm:w-[160px] md:w-[210px]',
    fadeX: 80,
    fadeDelay: 0.15,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D group',
    posClass: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    sizeClass: 'w-[130px] sm:w-[170px] md:w-[220px]',
    fadeX: 80,
    fadeDelay: 0.3,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center
        px-5 sm:px-8 md:px-10 py-20"
      style={{ background: '#0C0C0C' }}
    >
      {/* Corner decoration images */}
      {DECORATIONS.map((dec) => (
        <FadeIn
          key={dec.alt}
          delay={dec.fadeDelay}
          x={dec.fadeX}
          y={0}
          duration={0.9}
          className={`absolute pointer-events-none select-none ${dec.posClass}`}
        >
          <img
            src={dec.src}
            alt={dec.alt}
            className={`object-contain ${dec.sizeClass}`}
            loading="lazy"
          />
        </FadeIn>
      ))}

      {/* Center content */}
      <div className="flex flex-col items-center text-center
        gap-10 sm:gap-14 md:gap-16 relative z-10 max-w-3xl">
        {/* Heading */}
        <FadeIn delay={0} y={40}>
          <Shuffle
            text="About me"
            shuffleDirection="up"
            duration={0.4}
            animationMode="random"
            shuffleTimes={2}
            ease="power3.out"
            stagger={0.03}
            tag="h2"
            className="font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#D7E2EA' }}
          />
        </FadeIn>

        {/* Animated paragraph */}
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px]"
          />

          <ContactButton href="#contact" />
        </div>
      </div>
    </section>
  );
}
