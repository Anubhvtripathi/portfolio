import React, { useRef, useState } from 'react';
import portraitImg from '../assets/profile.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ProfilePortrait: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: y * -6, ry: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 w-full max-w-[360px] sm:max-w-[390px] mx-auto lg:ml-auto select-none"
    >
      <div
        className="relative transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Subtle Offset Architectural Backing Frame */}
        <div
          aria-hidden="true"
          className="absolute -inset-2.5 rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none"
        />

        {/* Corner Precision Ticks */}
        <div aria-hidden="true" className="absolute -top-3 -left-3 w-3 h-3 border-t border-l border-sky-400/60" />
        <div aria-hidden="true" className="absolute -bottom-3 -right-3 w-3 h-3 border-b border-r border-sky-400/60" />

        {/* Permanent Asymmetric Framed Portrait */}
        <div className="relative aspect-square rounded-tl-[44px] rounded-tr-2xl rounded-bl-2xl rounded-br-[44px] overflow-hidden bg-[#111216] border border-white/[0.12] hover:border-white/[0.24] transition-all duration-300 shadow-[0_24px_60px_rgba(0,0,0,0.65)] group">
          <img
            src={portraitImg}
            alt={`${PERSONAL_INFO.name} — Software Developer`}
            draggable={false}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] pointer-events-none"
          />

          {/* Subtle bottom contrast gradient & caption */}
          <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none">
            <p className="font-display text-sm font-semibold text-zinc-100">
              {PERSONAL_INFO.name}
            </p>
            <p className="font-mono text-[11px] text-zinc-300">
              B.Tech CSE (Data Science) • LPU
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
