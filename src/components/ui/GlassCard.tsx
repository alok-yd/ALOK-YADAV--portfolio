import React, { useRef, useState } from 'react';
import { soundEngine } from '../../utils/audio';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'violet' | 'emerald' | 'amber' | 'blue';
  interactive?: boolean;
  onClick?: () => void;
  id?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'cyan',
  interactive = true,
  onClick,
  id,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !interactive) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg tilt
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotation({ x: rotateX, y: rotateY });
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    if (!interactive) return;
    setIsHovered(true);
    soundEngine.playHover();
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  const handleClick = () => {
    if (onClick) {
      soundEngine.playClick();
      onClick();
    }
  };

  const borderGlows = {
    cyan: 'hover:border-cyan-500/60 hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]',
    violet: 'hover:border-violet-500/60 hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]',
    emerald: 'hover:border-emerald-500/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)]',
    amber: 'hover:border-amber-500/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]',
    blue: 'hover:border-blue-500/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]',
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        transform: interactive
          ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) translateZ(${isHovered ? 8 : 0}px)`
          : undefined,
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
      className={`relative overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950/70 p-6 backdrop-blur-md transition-colors duration-300 ${
        interactive ? `cursor-pointer ${borderGlows[glowColor]}` : ''
      } ${className}`}
    >
      {/* Holographic specular glare highlight */}
      {interactive && isHovered && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 60%)`,
          }}
        />
      )}

      {/* Cyber Corner Decors */}
      <div className="absolute left-0 top-0 h-2 w-2 border-l border-t border-cyan-400/50" />
      <div className="absolute right-0 top-0 h-2 w-2 border-r border-t border-cyan-400/50" />
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-cyan-400/50" />
      <div className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-cyan-400/50" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
