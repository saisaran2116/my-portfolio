import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');

  return (
    <p ref={ref} className={`relative ${className}`} aria-label={text}>
      {chars.map((char, i) => {
        const start = i / chars.length;
        const end = start + 1 / chars.length;

        return (
          <span key={i} className="relative inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
            {/* invisible placeholder to preserve layout */}
            <span className="invisible">{char}</span>
            {/* animated overlay */}
            <motion.span
              className="absolute inset-0"
              style={{
                opacity: useTransform(scrollYProgress, [start, end], [0.2, 1]),
              }}
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}
