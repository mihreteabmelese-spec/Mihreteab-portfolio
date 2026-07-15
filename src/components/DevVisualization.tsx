import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  Code2,
  Database,
  Cpu,
  Layers,
  Activity,
  CheckCircle2,
  Globe,
  Gauge,
  Terminal,
  Zap,
  Sparkles,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

export function DevVisualization() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Mouse tracking relative to container bounds
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Standard smooth springs for mouse tracking
  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Normalize coordinates from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredNode(null);
  };

  // Parallax layers (different depths for 3D effect)
  const bgTransformX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const bgTransformY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const midTransformX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const midTransformY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const fgTransformX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const fgTransformY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const shadowX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const shadowY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  return (
    <section className="relative w-full border-y border-white/5 py-12 md:py-20 overflow-hidden bg-neutral-950/20 select-none">
      {/* Background Radial Ambient Glows */}
      <motion.div
        style={{ x: bgTransformX, y: bgTransformY }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-radial from-emerald-500/10 via-transparent to-transparent blur-[120px] pointer-events-none -z-10"
      />
      <motion.div
        style={{ x: fgTransformX, y: fgTransformY }}
        className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-gradient-radial from-cyan-500/5 via-transparent to-transparent blur-[100px] pointer-events-none -z-10"
      />
      <motion.div
        style={{ x: midTransformX, y: midTransformY }}
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-gradient-radial from-purple-500/5 via-transparent to-transparent blur-[100px] pointer-events-none -z-10"
      />

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="mx-auto max-w-7xl px-4 md:px-8 relative w-full h-[550px] md:h-[650px] lg:h-[700px] flex items-center justify-center [perspective:1500px]"
      >
        {/* Animated Connecting SVG Networks */}
        {isClient && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible opacity-50 md:opacity-75">
            <defs>
              <linearGradient id="lineGrad-center-react" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="lineGrad-center-db" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="lineGrad-center-perf" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="lineGrad-center-ts" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="lineGrad-center-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="lineGrad-center-responsive" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Neural network data pipelines */}
            {/* 1. Core to React (Top-Left) */}
            <path
              d="M 50% 50% Q 35% 35%, 20% 25%"
              fill="none"
              stroke="url(#lineGrad-center-react)"
              strokeWidth="1.5"
              className="route-flow"
              id="path-react"
            />
            {/* 2. Core to DB (Bottom-Left) */}
            <path
              d="M 50% 50% Q 35% 65%, 22% 75%"
              fill="none"
              stroke="url(#lineGrad-center-db)"
              strokeWidth="1.5"
              className="route-flow-reverse"
              id="path-db"
            />
            {/* 3. Core to TS (Top-Right) */}
            <path
              d="M 50% 50% Q 65% 35%, 80% 25%"
              fill="none"
              stroke="url(#lineGrad-center-ts)"
              strokeWidth="1.5"
              className="route-flow"
              id="path-ts"
            />
            {/* 4. Core to Performance (Bottom-Right) */}
            <path
              d="M 50% 50% Q 65% 65%, 78% 75%"
              fill="none"
              stroke="url(#lineGrad-center-perf)"
              strokeWidth="1.5"
              className="route-flow-reverse"
              id="path-perf"
            />
            {/* 5. Core to Cloudflare (Middle-Left, Desktop only) */}
            <path
              d="M 50% 50% Q 30% 50%, 15% 48%"
              fill="none"
              stroke="url(#lineGrad-center-cloud)"
              strokeWidth="1.5"
              className="route-flow md:block hidden"
              id="path-cloud"
            />
            {/* 6. Core to Responsive Frame (Middle-Right, Desktop only) */}
            <path
              d="M 50% 50% Q 70% 50%, 85% 48%"
              fill="none"
              stroke="url(#lineGrad-center-responsive)"
              strokeWidth="1.5"
              className="route-flow-reverse md:block hidden"
              id="path-responsive"
            />

            {/* Simulated GPU-accelerated Light Particles flowing along pathways */}
            <circle r="3.5" fill="#06b6d4" className="shadow-[0_0_10px_#06b6d4]">
              <animateMotion
                dur="4.2s"
                repeatCount="indefinite"
                path="M 50% 50% Q 35% 35%, 20% 25%"
              />
            </circle>
            <circle r="3.5" fill="#8b5cf6" className="shadow-[0_0_10px_#8b5cf6]">
              <animateMotion
                dur="5.5s"
                repeatCount="indefinite"
                path="M 22% 75% Q 35% 65%, 50% 50%"
              />
            </circle>
            <circle r="3.5" fill="#3b82f6" className="shadow-[0_0_10px_#3b82f6]">
              <animateMotion
                dur="3.8s"
                repeatCount="indefinite"
                path="M 50% 50% Q 65% 35%, 80% 25%"
              />
            </circle>
            <circle r="3.5" fill="#10b981" className="shadow-[0_0_10px_#10b981]">
              <animateMotion
                dur="4.8s"
                repeatCount="indefinite"
                path="M 78% 75% Q 65% 65%, 50% 50%"
              />
            </circle>
            <circle r="3" fill="#f97316" className="shadow-[0_0_8px_#f97316] md:block hidden">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M 50% 50% Q 30% 50%, 15% 48%"
              />
            </circle>
            <circle r="3" fill="#ec4899" className="shadow-[0_0_8px_#ec4899] md:block hidden">
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path="M 85% 48% Q 70% 50%, 50% 50%"
              />
            </circle>
          </svg>
        )}

        {/* ----------------- LAYER 1: THE CORE NODE (CENTER) ----------------- */}
        <motion.div
          style={{
            x: midTransformX,
            y: midTransformY,
            z: 80,
            boxShadow: useTransform(
              smoothX,
              [-0.5, 0.5],
              ["-10px 10px 40px rgba(16,185,129,0.15)", "10px -10px 40px rgba(16,185,129,0.15)"],
            ),
          }}
          animate={{
            y: [0, -8, 0],
            rotate: [0, 0.5, -0.5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-30 w-[280px] md:w-[320px] aspect-[4/3] rounded-2xl border border-emerald-500/30 bg-neutral-900/85 p-5 md:p-6 shadow-2xl backdrop-blur-xl group hover:border-emerald-400/50 hover:bg-neutral-900/95 transition-colors duration-300 pointer-events-auto"
        >
          {/* Neon corner brackets */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-emerald-500/40 group-hover:border-emerald-400" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-emerald-500/40 group-hover:border-emerald-400" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-emerald-500/40 group-hover:border-emerald-400" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-emerald-500/40 group-hover:border-emerald-400" />

          {/* Core content */}
          <div className="flex flex-col h-full justify-between select-none">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 rounded-full animate-ping" />
                  <Cpu className="h-5 w-5 text-emerald-400 relative z-10" />
                </div>
                <span className="text-[10px] md:text-xs font-mono tracking-wider text-emerald-400 uppercase font-bold">
                  Ecosystem Hub
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-500/60 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Central Hologram Sphere */}
            <div className="flex-1 flex items-center justify-center my-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-radial from-emerald-500/10 to-transparent blur-md rounded-full" />
              {/* Spinning geometric wireframe core */}
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-emerald-500/20 border-dashed animate-spin-slow flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-emerald-400/40 flex items-center justify-center animate-pulse">
                  <Globe className="h-6 w-6 md:h-8 md:w-8 text-emerald-400/80" />
                </div>
              </div>
            </div>

            {/* Terminal logs Footer */}
            <div className="rounded-lg bg-black/40 border border-white/5 p-3 font-mono text-[8px] md:text-[10px] leading-relaxed text-slate-400/90 shadow-inner">
              <div className="flex items-center justify-between text-[8px] text-slate-500 mb-1 border-b border-white/5 pb-1">
                <span>console.log</span>
                <span>compiled 100%</span>
              </div>
              <p className="text-emerald-400/80 truncate">✓ App Server listening on :3000</p>
              <p className="text-cyan-400/80 truncate">⚙ HMR Client connection ready</p>
              <p className="text-purple-400/80 truncate">⚡ production build completed (42ms)</p>
            </div>
          </div>
        </motion.div>

        {/* ----------------- LAYER 2: SATELLITE NODES (FLOATING CORNERS) ----------------- */}

        {/* 1. TOP LEFT: REACT FRAMEWORK CARD */}
        <motion.div
          style={{ x: fgTransformX, y: fgTransformY, z: 120 }}
          animate={{
            y: [-10, 5, -10],
            rotate: [-1, 2, -1],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 160,
            boxShadow: "0 10px 30px rgba(6,182,212,0.2)",
          }}
          onHoverStart={() => setHoveredNode("react")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute top-[8%] left-[2%] md:left-[5%] lg:left-[10%] w-[160px] md:w-[190px] aspect-video rounded-xl border border-cyan-500/20 bg-neutral-900/75 p-3.5 shadow-xl backdrop-blur-md cursor-pointer transition-all duration-300 pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Code2 className="h-4 w-4 text-cyan-400" />
              </div>
              <span className="text-[10px] md:text-xs font-mono tracking-tight text-white font-medium">
                React View
              </span>
            </div>
            {/* Custom static / dynamic syntax mockup */}
            <div className="font-mono text-[8px] md:text-[9px] text-cyan-300/80 leading-relaxed pl-1">
              <p className="text-cyan-400/90">&lt;Layout&gt;</p>
              <p className="text-purple-400 pl-2">
                &lt;<span className="text-blue-400 font-bold">App</span> /&gt;
              </p>
              <p className="text-cyan-400/90">&lt;/Layout&gt;</p>
            </div>
            <div className="flex items-center justify-between text-[8px] font-mono text-cyan-500/60 border-t border-white/5 pt-1.5 mt-1">
              <span>Virtual DOM</span>
              <span className="animate-pulse">Active</span>
            </div>
          </div>
        </motion.div>

        {/* 2. TOP RIGHT: TYPESCRIPT SCHEMA CARD */}
        <motion.div
          style={{ x: fgTransformX, y: fgTransformY, z: 110 }}
          animate={{
            y: [5, -12, 5],
            rotate: [2, -1, 2],
          }}
          transition={{
            duration: 6.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 150,
            boxShadow: "0 10px 30px rgba(59,130,246,0.2)",
          }}
          onHoverStart={() => setHoveredNode("ts")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute top-[8%] right-[2%] md:right-[5%] lg:right-[10%] w-[160px] md:w-[190px] aspect-video rounded-xl border border-blue-500/20 bg-neutral-900/75 p-3.5 shadow-xl backdrop-blur-md cursor-pointer transition-all duration-300 pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-blue-500/10 border border-blue-500/20 font-mono text-[10px] font-bold text-blue-400 w-6 h-6 flex items-center justify-center">
                TS
              </div>
              <span className="text-[10px] md:text-xs font-mono tracking-tight text-white font-medium">
                Type Engine
              </span>
            </div>
            <div className="font-mono text-[8px] md:text-[9px] text-blue-300/80 leading-relaxed pl-1 truncate">
              <p className="text-purple-400">
                type <span className="text-blue-400">Props</span> = &#123;
              </p>
              <p className="text-slate-400 pl-2">
                loaded: <span className="text-orange-400">boolean</span>;
              </p>
              <p className="text-purple-400">&#125;</p>
            </div>
            <div className="flex items-center justify-between text-[8px] font-mono text-blue-500/60 border-t border-white/5 pt-1.5 mt-1">
              <span>Strict Types</span>
              <span className="text-blue-400 font-bold">100% Pass</span>
            </div>
          </div>
        </motion.div>

        {/* 3. BOTTOM LEFT: DATABASE CYLINDER & QUERIES */}
        <motion.div
          style={{ x: fgTransformX, y: fgTransformY, z: 130 }}
          animate={{
            y: [-5, 8, -5],
            rotate: [1, -2, 1],
          }}
          transition={{
            duration: 5.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 170,
            boxShadow: "0 10px 30px rgba(139,92,246,0.2)",
          }}
          onHoverStart={() => setHoveredNode("db")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute bottom-[8%] left-[2%] md:left-[5%] lg:left-[12%] w-[160px] md:w-[190px] aspect-video rounded-xl border border-purple-500/20 bg-neutral-900/75 p-3.5 shadow-xl backdrop-blur-md cursor-pointer transition-all duration-300 pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-purple-500/10 border border-purple-500/20">
                <Database className="h-4 w-4 text-purple-400" />
              </div>
              <span className="text-[10px] md:text-xs font-mono tracking-tight text-white font-medium">
                Cloud DB
              </span>
            </div>
            <div className="font-mono text-[8px] md:text-[9px] text-purple-300/80 leading-relaxed pl-1 truncate">
              <p className="text-slate-500">SELECT * FROM app_db</p>
              <p className="text-emerald-400/90 pl-1">↳ Query Response: 1ms</p>
            </div>
            <div className="flex items-center justify-between text-[8px] font-mono text-purple-500/60 border-t border-white/5 pt-1.5 mt-1">
              <span>Realtime Sync</span>
              <span className="text-purple-400 font-semibold">Active</span>
            </div>
          </div>
        </motion.div>

        {/* 4. BOTTOM RIGHT: CORE WEB VITALS (PERFORMANCE) */}
        <motion.div
          style={{ x: fgTransformX, y: fgTransformY, z: 140 }}
          animate={{
            y: [8, -6, 8],
            rotate: [-2, 1, -2],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 180,
            boxShadow: "0 10px 30px rgba(16,185,129,0.2)",
          }}
          onHoverStart={() => setHoveredNode("perf")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute bottom-[8%] right-[2%] md:right-[5%] lg:right-[12%] w-[160px] md:w-[190px] aspect-video rounded-xl border border-emerald-500/20 bg-neutral-900/75 p-3.5 shadow-xl backdrop-blur-md cursor-pointer transition-all duration-300 pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <Gauge className="h-4 w-4 text-emerald-400" />
              </div>
              <span className="text-[10px] md:text-xs font-mono tracking-tight text-white font-medium">
                Vitals Score
              </span>
            </div>
            <div className="flex items-center gap-2 pl-1 my-1">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="rgba(16,185,129,0.1)"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    fill="none"
                    strokeDasharray="81.68"
                    strokeDashoffset="1.6"
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className="absolute text-[8px] font-mono text-emerald-400 font-bold">
                  100
                </span>
              </div>
              <div className="font-mono text-[7px] md:text-[8px] text-slate-400">
                <p>LCP: 0.8s</p>
                <p>FID: 12ms</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] font-mono text-emerald-500/60 border-t border-white/5 pt-1.5 mt-1">
              <span>Speed Index</span>
              <span className="text-emerald-400 font-bold">A+ Perfect</span>
            </div>
          </div>
        </motion.div>

        {/* ----------------- MIDGROUND DESKTOP-ONLY EXTRA LAYER ----------------- */}

        {/* 5. MIDDLE LEFT: CLOUDFLARE EDGE CARD */}
        <motion.div
          style={{ x: midTransformX, y: midTransformY, z: 90 }}
          animate={{
            y: [6, -8, 6],
            rotate: [1, -1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 120,
            boxShadow: "0 10px 25px rgba(249,115,22,0.2)",
          }}
          onHoverStart={() => setHoveredNode("cloudflare")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute top-[38%] left-[1%] md:left-[3%] lg:left-[5%] w-[130px] md:w-[155px] aspect-video rounded-xl border border-orange-500/20 bg-neutral-900/60 p-3 shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-300 md:block hidden pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-orange-400 animate-pulse" />
              <span className="text-[9px] md:text-[10px] font-mono tracking-tight text-white font-medium">
                Serverless Edge
              </span>
            </div>
            <div className="font-mono text-[7px] md:text-[8px] text-orange-300/80 leading-relaxed pl-1 truncate">
              <p>Edge Nodes: 275+</p>
              <p className="text-emerald-400 font-bold">Latency: 12ms</p>
            </div>
            <div className="flex items-center justify-between text-[7px] font-mono text-orange-500/60 border-t border-white/5 pt-1 mt-0.5">
              <span>CDN Routing</span>
              <span className="text-orange-400 animate-pulse-dot">Active</span>
            </div>
          </div>
        </motion.div>

        {/* 6. MIDDLE RIGHT: RESPONSIVE FRAME */}
        <motion.div
          style={{ x: midTransformX, y: midTransformY, z: 95 }}
          animate={{
            y: [-8, 6, -8],
            rotate: [-1, 1, -1],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.05,
            z: 125,
            boxShadow: "0 10px 25px rgba(236,72,153,0.2)",
          }}
          onHoverStart={() => setHoveredNode("responsive")}
          onHoverEnd={() => setHoveredNode(null)}
          className="absolute top-[38%] right-[1%] md:right-[3%] lg:right-[5%] w-[130px] md:w-[155px] aspect-video rounded-xl border border-pink-500/20 bg-neutral-900/60 p-3 shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-300 md:block hidden pointer-events-auto"
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-pink-400" />
              <span className="text-[9px] md:text-[10px] font-mono tracking-tight text-white font-medium">
                Fluid Layout
              </span>
            </div>
            <div className="font-mono text-[7px] md:text-[8px] text-pink-300/80 leading-relaxed pl-1">
              <p className="text-pink-400 font-bold">Tailwind CSS v4</p>
              <p>w-full md:grid-cols-2</p>
            </div>
            <div className="flex items-center justify-between text-[7px] font-mono text-pink-500/60 border-t border-white/5 pt-1 mt-0.5">
              <span>Fluid Design</span>
              <span className="text-pink-400">Flex Grid</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
