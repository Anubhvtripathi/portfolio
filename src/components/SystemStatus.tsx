import React, { useEffect, useState, useRef } from 'react';
import { Terminal, MapPin, Cpu, FolderGit2, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const SystemStatus: React.FC = () => {
  const [inView, setInView] = useState(false);
  const [projectCount, setProjectCount] = useState(0);
  const [techCount, setTechCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Number Counter Animation
  useEffect(() => {
    if (!inView) return;

    let p = 0;
    const pTimer = setInterval(() => {
      p += 1;
      setProjectCount(p);
      if (p >= 3) clearInterval(pTimer);
    }, 150);

    let t = 0;
    const tTimer = setInterval(() => {
      t += 2;
      setTechCount(t);
      if (t >= 20) {
        setTechCount(20);
        clearInterval(tTimer);
      }
    }, 40);

    return () => {
      clearInterval(pTimer);
      clearInterval(tTimer);
    };
  }, [inView]);

  return (
    <section ref={sectionRef} className="py-6 bg-slate-950/80 border-y border-cyan-500/15 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-xl p-4 sm:p-5 border border-cyan-500/20 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
            {/* Header label */}
            <div className="col-span-2 md:col-span-1 flex items-center gap-2 border-r border-slate-800 pr-4">
              <Terminal className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <div className="font-mono text-[10px] text-cyan-400/70 uppercase tracking-widest font-semibold">
                  CONSOLE LOG
                </div>
                <div className="font-mono text-xs font-bold text-slate-100 uppercase tracking-wider">
                  SYSTEM STATUS
                </div>
              </div>
            </div>

            {/* Status indicator */}
            <div className="col-span-2 md:col-span-1 flex items-center gap-2 border-r border-slate-800 pr-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <div>
                <div className="font-mono text-[9px] text-slate-400 uppercase">AVAILABILITY</div>
                <div className="font-mono text-xs font-semibold text-emerald-400 tracking-tight">
                  ● {PERSONAL_INFO.availability}
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 md:border-r border-slate-800 pr-4">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="font-mono text-[9px] text-slate-400 uppercase">LOCATION</div>
                <div className="font-mono text-xs font-semibold text-slate-200">
                  {PERSONAL_INFO.location} (IST)
                </div>
              </div>
            </div>

            {/* Core Focus */}
            <div className="flex items-center gap-2 md:border-r border-slate-800 pr-4">
              <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <div className="font-mono text-[9px] text-slate-400 uppercase">CORE FOCUS</div>
                <div className="font-mono text-xs font-semibold text-purple-300 truncate">
                  AI • Software • Data
                </div>
              </div>
            </div>

            {/* Projects Count */}
            <div className="flex items-center gap-2 md:border-r border-slate-800 pr-4">
              <FolderGit2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="font-mono text-[9px] text-slate-400 uppercase">FEATURED PROJECTS</div>
                <div className="font-mono text-sm font-bold text-cyan-300">
                  {projectCount < 10 ? `0${projectCount}+` : `${projectCount}+`}
                </div>
              </div>
            </div>

            {/* Tech Stack Count */}
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="font-mono text-[9px] text-slate-400 uppercase">TECHNOLOGIES</div>
                <div className="font-mono text-sm font-bold text-cyan-300">
                  {techCount}+
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
