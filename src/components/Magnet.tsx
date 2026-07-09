import { useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    transform: 'translate3d(0,0,0)',
    transition: inactiveTransition,
    willChange: 'transform' as const,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const dist = Math.hypot(dx, dy);
    const threshold = rect.width / 2 + padding;

    if (dist < threshold) {
      setStyle({
        transform: `translate3d(${dx / strength}px, ${dy / strength}px, 0)`,
        transition: activeTransition,
        willChange: 'transform',
      });
    } else {
      setStyle({
        transform: 'translate3d(0,0,0)',
        transition: inactiveTransition,
        willChange: 'transform',
      });
    }
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'translate3d(0,0,0)',
      transition: inactiveTransition,
      willChange: 'transform',
    });
  };

  return (
    <div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      {children}
    </div>
  );
}
