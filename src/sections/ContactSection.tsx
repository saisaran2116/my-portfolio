import FadeIn from '../components/FadeIn';
import Shuffle from '../components/Shuffle';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full min-h-[50vh] flex flex-col items-center justify-center overflow-hidden
        px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32"
      style={{ background: '#0C0C0C' }}
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <Shuffle
          text="Contact"
          shuffleDirection="up"
          duration={0.4}
          animationMode="random"
          shuffleTimes={2}
          ease="power3.out"
          stagger={0.03}
          tag="h2"
          className="font-black uppercase leading-none tracking-tight text-center mb-12"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#D7E2EA' }}
        />
      </FadeIn>

      <FadeIn delay={0.2} y={30} className="text-center max-w-2xl text-gray-400 text-lg mb-12">
        <p>
          I'm always open to new opportunities, collaborations, and interesting projects. 
          Feel free to reach out to me through any of the platforms below!
        </p>
      </FadeIn>

      <FadeIn delay={0.4} y={20}>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="mailto:gaddantisaisaran@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-105 transition-transform duration-300"
          >
            <img 
              src="https://img.shields.io/badge/-gaddantisaisaran@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white" 
              alt="Email" 
              className="h-8 sm:h-10"
            />
          </a>
          
          <a
            href="https://www.linkedin.com/in/sai-saran-gaddanti/"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-105 transition-transform duration-300"
          >
            <img 
              src="https://img.shields.io/badge/LinkedIn-Sai--Saran--Gaddanti-0A66C2?style=flat-square&logo=linkedin&logoColor=white" 
              alt="LinkedIn" 
              className="h-8 sm:h-10"
            />
          </a>
          
          <a
            href="https://github.com/saisaran2116"
            target="_blank"
            rel="noreferrer"
            className="hover:scale-105 transition-transform duration-300"
          >
            <img 
              src="https://img.shields.io/badge/GitHub-saisaran2116-181717?style=flat-square&logo=github&logoColor=white" 
              alt="GitHub" 
              className="h-8 sm:h-10"
            />
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
