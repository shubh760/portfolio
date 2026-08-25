import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Html, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { Flame, Video, CreditCard, HeartPulse, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import { sfx } from '../utils/audio';

interface PhoneProps {
  activeApp: number;
  setActiveApp: (id: number) => void;
}

const appsData = [
  {
    id: 0,
    name: 'Kounter',
    subtitle: 'Brand Loyalty Engine',
    metric: '⚡ 50% Speedup | 0 Crashes',
    color: 'from-cyan-500 to-blue-600',
    icon: Flame,
    highlights: ['Refactored state architecture', 'Squashed memory leaks', 'Multi-brand rewards engine'],
    badge: 'Loyalty Platform'
  },
  {
    id: 1,
    name: 'Omniva Telehealth',
    subtitle: 'Real-time Video & Chat',
    metric: '🎥 10+ Video Callers | Agora SDK',
    color: 'from-purple-500 to-indigo-600',
    icon: Video,
    highlights: ['Low-latency group video', 'Socket.IO chat channels', 'Multi-currency checkout'],
    badge: 'Telehealth System'
  },
  {
    id: 2,
    name: 'EKissan FinTech',
    subtitle: 'Digital Loan Workflows',
    metric: '🌾 Multi-Crop Loan Engine',
    color: 'from-emerald-500 to-teal-600',
    icon: CreditCard,
    highlights: ['Land record API integration', 'Aadhaar auth workflow', 'Zero manual paperwork'],
    badge: 'Fintech Engine'
  },
  {
    id: 3,
    name: 'PetMojo',
    subtitle: 'Pet Grooming Booking',
    metric: '🐶 Razorpay Payment Pipeline',
    color: 'from-amber-500 to-orange-600',
    icon: HeartPulse,
    highlights: ['Pixel-perfect Figma execution', 'Service catalog engine', 'Proactive Crashlytics'],
    badge: 'Service App'
  }
];

function Interactive3DPhone({ activeApp, setActiveApp }: PhoneProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const targetX = (state.pointer.y * 0.22);
      const targetY = (state.pointer.x * 0.3);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.08);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.08);
    }
  });

  const currentApp = appsData[activeApp];

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.02 : 1}
      >
        {/* Outer Phone Chassis */}
        <RoundedBox args={[3.2, 6.4, 0.32]} radius={0.3} smoothness={8}>
          <meshPhysicalMaterial
            color="#090d16"
            metalness={0.95}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </RoundedBox>

        {/* Bezel Glow */}
        <RoundedBox args={[3.24, 6.44, 0.3]} radius={0.31} smoothness={8} position={[0, 0, -0.01]}>
          <meshBasicMaterial color="#38bdf8" wireframe opacity={0.12} transparent />
        </RoundedBox>

        {/* Display Screen */}
        <mesh position={[0, 0, 0.17]}>
          <planeGeometry args={[3.0, 6.1]} />
          <meshBasicMaterial color="#05070d" />
        </mesh>

        {/* HTML Interface Overlay */}
        <Html
          transform
          position={[0, 0, 0.18]}
          distanceFactor={3.2}
          className="w-[340px] h-[690px] select-none rounded-[36px] overflow-hidden bg-slate-950 text-white shadow-2xl flex flex-col border border-slate-800/80"
        >
          {/* Status Bar */}
          <div className="bg-slate-950 px-5 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 text-[11px] text-slate-400 font-mono">
            <span className="font-bold text-cyan-400 flex items-center gap-1">
              <span>09:41</span>
              <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1 rounded">5G</span>
            </span>
            <div className="w-16 h-4 bg-black rounded-full flex items-center justify-center gap-1 border border-slate-800">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></div>
            </div>
            <div className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="text-[10px]">0 Crashes</span>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 p-5 flex flex-col justify-between bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden relative">
            <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${currentApp.color} opacity-20 blur-3xl transition-all duration-700`}></div>
            
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${currentApp.color} text-white shadow-lg`}>
                    <currentApp.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white font-heading leading-tight">{currentApp.name}</h3>
                    <p className="text-xs text-slate-400">{currentApp.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Metric Card */}
              <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-3 border border-slate-800 flex items-center justify-between text-xs text-cyan-300 font-mono">
                <span>{currentApp.metric}</span>
                <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400" />
              </div>

              {/* Highlights */}
              <div className="space-y-2 pt-1">
                <p className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Engineering Highlights</p>
                {currentApp.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/70 p-2.5 rounded-xl border border-slate-800/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hot Reload Button */}
            <div className="relative z-10">
              <button
                onClick={() => {
                  sfx.playPop();
                  setActiveApp((activeApp + 1) % appsData.length);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Next Product Preview</span>
              </button>
            </div>

            {/* App Icons Dock */}
            <div className="relative z-10 bg-slate-900/90 backdrop-blur-md rounded-2xl p-2 border border-slate-800 flex items-center justify-around">
              {appsData.map((app, idx) => {
                const IconComponent = app.icon;
                const isActive = idx === activeApp;
                return (
                  <button
                    key={app.id}
                    onClick={() => {
                      sfx.playPop();
                      setActiveApp(idx);
                    }}
                    className={`p-2.5 rounded-xl transition-all relative ${
                      isActive
                        ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white scale-110 shadow-lg shadow-cyan-500/30'
                        : 'text-slate-500 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {isActive && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white"></span>}
                  </button>
                );
              })}
            </div>

          </div>
        </Html>
      </group>
    </Float>
  );
}

export default function Phone3DCanvas({ activeApp, setActiveApp }: PhoneProps) {
  return (
    <div className="w-full h-[540px] sm:h-[640px] relative flex items-center justify-center">
      <Canvas style={{ width: '100%', height: '100%' }}>
        <PerspectiveCamera makeDefault position={[0, 0, 8.5]} fov={45} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} color="#38bdf8" />
        <directionalLight position={[-5, -5, -2]} intensity={1.2} color="#a855f7" />
        <pointLight position={[0, 0, 3]} intensity={2} color="#00f0ff" />
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
        <Interactive3DPhone activeApp={activeApp} setActiveApp={setActiveApp} />
      </Canvas>
    </div>
  );
}
