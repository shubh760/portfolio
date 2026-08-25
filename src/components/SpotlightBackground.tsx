import React, { useEffect, useState } from 'react';

export default function SpotlightBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dynamic Cursor Spotlight */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 transition-transform duration-300 ease-out blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.4) 0%, rgba(168,85,247,0.2) 50%, transparent 70%)',
          transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
        }}
      />

      {/* Parallax Floating Ambient Orbs */}
      <div
        className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[150px] transition-transform duration-700"
        style={{ transform: `translateY(${scrollY * -0.15}px)` }}
      />
      <div
        className="absolute top-[40%] left-[-150px] w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[180px] transition-transform duration-700"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />
      <div
        className="absolute bottom-[-100px] right-[10%] w-[550px] h-[550px] rounded-full bg-blue-600/10 blur-[160px] transition-transform duration-700"
        style={{ transform: `translateY(${scrollY * -0.08}px)` }}
      />

      {/* Subtle Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
    </div>
  );
}
