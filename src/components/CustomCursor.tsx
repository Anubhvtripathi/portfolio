import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable custom cursor on mobile touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, [data-cursor], input, textarea');
        if (interactive) {
          setIsPointer(true);
          const cursorAttr = interactive.getAttribute('data-cursor');
          if (cursorAttr) {
            setIsHovered(true);
            setHoverText(cursorAttr);
          } else {
            setIsHovered(false);
            setHoverText('');
          }
        } else {
          setIsPointer(false);
          setIsHovered(false);
          setHoverText('');
        }
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        className="fixed top-0 left-0 w-3 h-3 bg-cyan-400 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 shadow-[0_0_10px_#00f0ff]"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${isPointer ? 1.5 : 1})`,
        }}
      />
      {/* Expanding Ring Halo */}
      <div
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 flex items-center justify-center font-mono text-[10px] uppercase tracking-wider font-semibold ${
          isHovered
            ? 'w-16 h-16 bg-cyan-500/15 border border-cyan-400 text-cyan-200 backdrop-blur-xs scale-100 shadow-[0_0_20px_rgba(0,240,255,0.3)]'
            : isPointer
            ? 'w-10 h-10 border border-cyan-400/40 bg-cyan-500/5 scale-100'
            : 'w-8 h-8 border border-white/20 bg-transparent scale-100 opacity-60'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      >
        {isHovered && hoverText}
      </div>
    </>
  );
};
