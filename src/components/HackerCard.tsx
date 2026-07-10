import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Terminal, Bot, Trophy, Zap, GitCommit } from 'lucide-react';

export default function HackerCard({ avatarUrl = "/avatar2.jpg" }: { avatarUrl?: string }) {
  // 3D Tilt Effect State
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2rem] bg-[#0A0B0E]/60 backdrop-blur-2xl border border-cyan-400/80 shadow-[0_0_30px_rgba(34,211,238,0.25)] z-10 flex flex-col justify-between p-8 font-mono overflow-visible transition-shadow hover:shadow-[0_0_50px_rgba(34,211,238,0.4)] group"
    >
      
      {/* --- Background Image Overlay --- */}
      <div 
        className="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none bg-[#0A0B0E] shadow-[inset_0_0_60px_rgba(34,211,238,0.15)]"
        style={{ transform: "translateZ(-30px)" }} // Push background slightly back for 3D depth
      >
        <img 
          src={avatarUrl} 
          alt="Profile Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-90 brightness-[1.1] contrast-[1.3]"
        />
        {/* Gradient to darken the bottom for text readability, keeping the top/face clear */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/60 to-transparent" />
        

      </div>

      {/* --- Top Left: Terminal Icon --- */}
      <div 
        style={{ transform: "translateZ(40px)" }}
        className="absolute top-8 left-8 w-12 h-12 rounded-2xl bg-[#0a0b0e]/80 backdrop-blur-xl border border-cyan-500/40 flex items-center justify-center shadow-lg"
      >
        <Terminal className="text-cyan-400 w-6 h-6" />
      </div>

      {/* --- Top Right: System Ready Pill --- */}
      <div 
        style={{ transform: "translateZ(40px)" }}
        className="absolute top-8 right-8 px-4 py-1.5 rounded-full border border-cyan-500/60 bg-[#0a0b0e]/80 backdrop-blur-xl flex items-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
        <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase">System_Ready</span>
      </div>

      {/* --- Floating Box 1: AI SYSTEMS BUILDER --- */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0], transition: { rotate: { duration: 0.3, repeat: Infinity, repeatType: "mirror" } } }}
        style={{ transform: "translateZ(60px)" }}
        className="absolute top-24 -right-12 w-40 rounded-2xl bg-[#0a0b0e]/80 backdrop-blur-xl border border-cyan-500/50 p-4 flex flex-col items-center justify-center gap-3 shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-20 cursor-default"
      >
        <Bot className="text-cyan-400 w-8 h-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
        <div className="text-white text-[10px] font-black text-center leading-tight tracking-[0.2em] uppercase">
          AI Systems<br />Builder
        </div>
      </motion.div>

      {/* --- Floating Box 2: 2X HACKATHON RUNNER-UP --- */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        whileHover={{ scale: 1.05, rotate: [0, 3, -3, 0], transition: { rotate: { duration: 0.3, repeat: Infinity, repeatType: "mirror" } } }}
        style={{ transform: "translateZ(50px)" }}
        className="absolute top-64 -left-10 rounded-xl bg-[#0a0b0e]/80 backdrop-blur-xl border border-cyan-500/50 p-3 flex items-center gap-3 shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-20 cursor-default"
      >
        <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          <Trophy className="text-cyan-400 w-5 h-5" />
        </div>
        <div className="flex flex-col pr-2">
          <span className="text-white font-black text-xl leading-none">2X</span>
          <span className="text-gray-400 text-[8px] font-bold tracking-[0.15em] mt-1 uppercase">Hackathon<br/>Runner-Up</span>
        </div>
      </motion.div>

      {/* --- Floating Box 3: 10+ NATIONAL HACKATHONS --- */}
      <motion.div 
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        whileHover={{ scale: 1.05, rotate: [0, -3, 3, 0], transition: { rotate: { duration: 0.3, repeat: Infinity, repeatType: "mirror" } } }}
        style={{ transform: "translateZ(55px)" }}
        className="absolute bottom-32 -right-12 rounded-xl bg-[#0a0b0e]/80 backdrop-blur-xl border border-cyan-500/50 p-3 flex items-center gap-3 shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-20 cursor-default"
      >
        <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          <Zap className="text-cyan-400 w-5 h-5" />
        </div>
        <div className="flex flex-col pr-2">
          <span className="text-white font-black text-xl leading-none">10+</span>
          <span className="text-gray-400 text-[8px] font-bold tracking-[0.15em] mt-1 uppercase">National Hackathons<br/>Participated</span>
        </div>
      </motion.div>

      {/* --- Floating Box 4: 100+ GIT COMMITS --- */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
        whileHover={{ scale: 1.05, rotate: [0, 3, -3, 0], transition: { rotate: { duration: 0.3, repeat: Infinity, repeatType: "mirror" } } }}
        style={{ transform: "translateZ(45px)" }}
        className="absolute bottom-8 -left-8 rounded-xl bg-[#0a0b0e]/80 backdrop-blur-xl border border-cyan-500/50 p-3 flex items-center gap-3 shadow-[0_15px_40px_rgba(0,0,0,0.8)] z-20 cursor-default"
      >
        <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.4)]">
          <GitCommit className="text-cyan-400 w-5 h-5" />
        </div>
        <div className="flex flex-col pr-2">
          <span className="text-white font-black text-xl leading-none">100+</span>
          <span className="text-gray-400 text-[8px] font-bold tracking-[0.15em] mt-1 uppercase">Github<br/>Commits</span>
        </div>
      </motion.div>

      {/* --- Bottom Center: Name & Signature --- */}
      <div 
        style={{ transform: "translateZ(25px)" }}
        className="absolute bottom-8 left-0 right-0 flex flex-col items-center justify-center gap-2 z-10 pointer-events-none"
      >
        <h1 className="text-white text-7xl font-black tracking-tighter shadow-black drop-shadow-2xl" style={{ fontFamily: "'Inter', sans-serif" }}>
          GSS
        </h1>
        <div className="flex flex-col items-center bg-[#060608]/80 px-4 py-2 rounded-xl backdrop-blur-lg border border-cyan-500/30 shadow-[0_5px_20px_rgba(0,0,0,0.5)]">
          <span className="text-cyan-400 text-[9px] font-black tracking-[0.3em] uppercase">Building The Future With AI</span>
          <span className="text-gray-500 text-[8px] font-bold tracking-[0.2em] mt-1">© 2028</span>
        </div>
      </div>
      
    </motion.div>
  );
}
