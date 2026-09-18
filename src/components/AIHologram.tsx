import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Terminal, Shield, Zap, Database, Activity } from 'lucide-react';

export const AIHologram: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const techBadges = [
    { label: 'PYTHON', angle: 0, distance: 140, icon: Terminal, color: '#00f0ff' },
    { label: 'LANGGRAPH', angle: 60, distance: 155, icon: Cpu, color: '#8b5cf6' },
    { label: 'AI AGENTS', angle: 120, distance: 140, icon: Zap, color: '#00f0ff' },
    { label: 'DATA STRUCTURES', angle: 180, distance: 155, icon: Shield, color: '#38bdf8' },
    { label: 'STREAMLIT', angle: 240, distance: 140, icon: Database, color: '#ec4899' },
    { label: 'SCIKIT-LEARN', angle: 300, distance: 155, icon: Activity, color: '#10b981' }
  ];

  // Mouse tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 20, y: y * -20 });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Canvas Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 440);
    let height = (canvas.height = 440);

    // Particle nodes
    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
    }> = [];

    const colors = ['#00f0ff', '#8b5cf6', '#38bdf8', '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.3
      });
    }

    let scanY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and draw particles & connection lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.fillStyle = p1.color;
        ctx.globalAlpha = p1.alpha;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 85) {
            ctx.strokeStyle = 'rgba(0, 240, 255, ' + (1 - dist / 85) * 0.2 + ')';
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Laser Scanner line
      scanY = (scanY + 1.2) % height;
      const scanGradient = ctx.createLinearGradient(0, scanY - 15, 0, scanY + 15);
      scanGradient.addColorStop(0, 'rgba(0, 240, 255, 0)');
      scanGradient.addColorStop(0.5, 'rgba(0, 240, 255, 0.35)');
      scanGradient.addColorStop(1, 'rgba(0, 240, 255, 0)');
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanY - 15, width, 30);

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] mx-auto flex items-center justify-center perspective-1000 select-none group"
    >
      {/* Container floating tilt */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
        }}
      >
        {/* Background Particle Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full rounded-full pointer-events-none opacity-80"
        />

        {/* HUD Ambient Outer Glow */}
        <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full bg-cyan-500/10 blur-3xl animate-pulse-glow" />
        <div className="absolute w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] rounded-full bg-purple-600/10 blur-2xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

        {/* Outer Rotating HUD Ring 1 */}
        <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full border border-cyan-500/20 border-dashed animate-spin-slow pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_10px_#00f0ff]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-purple-400 rounded-full" />
        </div>

        {/* Counter-Rotating Inner Ring 2 */}
        <div className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] rounded-full border border-purple-500/30 animate-spin-reverse pointer-events-none">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full" />
        </div>

        {/* Futuristic Core Sphere */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-cyan-900/60 via-slate-900/90 to-purple-900/60 border border-cyan-400/50 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(0,240,255,0.4)] backdrop-blur-md animate-float">
          {/* Core Inner Glow Orb */}
          <div className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cyan-400/20 blur-md animate-ping" style={{ animationDuration: '3s' }} />
          
          <Cpu className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-400 drop-shadow-[0_0_12px_#00f0ff] animate-pulse" />
          <span className="mt-1 font-mono text-[10px] tracking-widest text-cyan-300 font-bold uppercase">
            NEURAL CORE
          </span>
          <span className="font-mono text-[8px] text-cyan-400/70 tracking-tighter">
            v2.4 ACTIVE
          </span>
        </div>

        {/* Orbiting Tech Badges */}
        {techBadges.map((badge, idx) => {
          const rad = (badge.angle * Math.PI) / 180;
          const x = Math.cos(rad) * badge.distance;
          const y = Math.sin(rad) * badge.distance;
          const IconComp = badge.icon;

          return (
            <div
              key={idx}
              className="absolute z-10 transition-all duration-300 hover:scale-110"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              data-cursor={badge.label}
            >
              <div className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full glass-panel border border-cyan-500/30 flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.15)] hover:border-cyan-400 hover:bg-slate-900/90 transition-all">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: badge.color, boxShadow: `0 0 8px ${badge.color}` }}
                />
                <IconComp className="w-3.5 h-3.5 text-slate-300" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold text-slate-200 tracking-wider">
                  {badge.label}
                </span>
              </div>
            </div>
          );
        })}

        {/* Decorative HUD Crosshairs & Corner Marks */}
        <div className="absolute top-2 left-2 font-mono text-[9px] text-cyan-500/60 font-semibold">
          [SYS_RADAR: ONLINE]
        </div>
        <div className="absolute bottom-2 right-2 font-mono text-[9px] text-purple-400/60 font-semibold">
          [AGENT_GRAPH: READY]
        </div>
      </div>
    </div>
  );
};
