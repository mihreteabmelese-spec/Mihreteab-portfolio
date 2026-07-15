import { motion, useTransform, useSpring, useMotionValue, MotionValue } from "motion/react";
import { Monitor, Terminal, Layout, Database, Sparkles, Layers, Cpu, Code2 } from "lucide-react";

interface HeroAnimationProps {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}

export function HeroAnimation({ mouseX, mouseY }: HeroAnimationProps) {
  // Safe default values if parent does not provide them
  const fallbackMouseX = useMotionValue(0);
  const fallbackMouseY = useMotionValue(0);
  const mX = mouseX || fallbackMouseX;
  const mY = mouseY || fallbackMouseY;

  // GPU-accelerated spring-based mappings for 3D Perspective Tilt & Parallax
  const rotateX = useTransform(mY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mX, [-0.5, 0.5], [-8, 8]);

  // Floating side panel displacement mappings (creates a rich depth illusion)
  const leftPanelX = useTransform(mX, [-0.5, 0.5], [-12, 12]);
  const leftPanelY = useTransform(mY, [-0.5, 0.5], [-12, 12]);

  const rightPanelX = useTransform(mX, [-0.5, 0.5], [12, -12]);
  const rightPanelY = useTransform(mY, [-0.5, 0.5], [12, -12]);

  // Ambient glow displacement
  const bgGlowX = useTransform(mX, [-0.5, 0.5], [-30, 30]);
  const bgGlowY = useTransform(mY, [-0.5, 0.5], [-30, 30]);

  // Micro-parallax displacements for small floating elements
  const icon1X = useTransform(mX, [-0.5, 0.5], [-45, 45]);
  const icon1Y = useTransform(mY, [-0.5, 0.5], [-45, 45]);

  const icon2X = useTransform(mX, [-0.5, 0.5], [35, -35]);
  const icon2Y = useTransform(mY, [-0.5, 0.5], [-35, 35]);

  const icon3X = useTransform(mX, [-0.5, 0.5], [-35, 35]);
  const icon3Y = useTransform(mY, [-0.5, 0.5], [35, -35]);

  const icon4X = useTransform(mX, [-0.5, 0.5], [45, -45]);
  const icon4Y = useTransform(mY, [-0.5, 0.5], [45, -45]);

  return (
    <div className="relative mx-auto w-full max-w-4xl h-[280px] md:h-[400px] flex items-center justify-center [perspective:1200px] overflow-hidden mb-8 md:mb-12 mt-4 md:mt-0 select-none">
      {/* Background ambient glow - shifts gently with mouse */}
      <motion.div
        style={{ x: bgGlowX, y: bgGlowY }}
        className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-accent/15 rounded-full blur-[110px] opacity-60 pointer-events-none transition-transform duration-300"
      />

      {/* Central Browser Mockup with 3D Rotate and continuous micro-float */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10"
      >
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.95 }}
          animate={{
            y: [0, -8, 0],
            opacity: 1,
            scale: 1,
          }}
          transition={{
            y: {
              repeat: Infinity,
              duration: 6,
              ease: "easeInOut",
            },
            default: { duration: 1, type: "spring", bounce: 0.2 },
          }}
          className="relative w-[320px] md:w-[500px] h-[210px] md:h-[310px] bg-secondary/85 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden"
        >
          {/* Browser Top Bar with gloss light effect */}
          <div className="h-8 md:h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-black/30 relative">
            <div className="flex gap-1.5 z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            </div>
            <div className="mx-auto w-32 md:w-56 h-4 md:h-5 rounded-full bg-white/5 border border-white/5 z-10 flex items-center justify-center">
              <span className="text-[6px] md:text-[8px] font-mono text-slate-500 tracking-wider">
                mihreteab.dev
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent h-1/2 top-0 pointer-events-none" />
          </div>

          {/* Browser Content */}
          <div className="flex-1 p-3 md:p-5 flex flex-col gap-2.5 md:gap-3.5 relative overflow-hidden bg-slate-950/45">
            {/* Mock Navigation Header */}
            <div className="flex items-center justify-between pb-1 md:pb-1.5 border-b border-white/5 text-[7px] md:text-[9px]">
              <div className="flex items-center gap-1 font-bold text-white tracking-wider">
                <div className="w-3.5 h-3.5 rounded bg-primary/20 flex items-center justify-center text-primary text-[7px]">
                  M
                </div>
                <span>MIHRETEAB</span>
              </div>
              <div className="flex gap-2.5 text-slate-400 font-medium">
                <span>Work</span>
                <span>About</span>
                <span className="text-primary">Contact</span>
              </div>
            </div>

            {/* Inner Hero Section Grid */}
            <div className="grid grid-cols-12 gap-2 md:gap-3 flex-1 items-center">
              {/* Left Column: Hero Text */}
              <div className="col-span-7 flex flex-col justify-center text-left">
                <span className="text-[5px] md:text-[7px] uppercase tracking-widest text-accent font-semibold mb-0.5">
                  Full-Stack Dev
                </span>
                <h4 className="text-[10px] md:text-[15px] font-black text-white leading-tight mb-1 md:mb-1.5 tracking-tight">
                  Mihreteab's Portfolio
                </h4>
                <p className="text-[6px] md:text-[9px] text-slate-400 leading-normal line-clamp-2 mb-1.5 md:mb-2">
                  Building premium websites with clean code, fast loading, and fluid responsiveness.
                </p>
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1">
                  {["React", "TS", "Tailwind", "Cloudflare"].map((t) => (
                    <span
                      key={t}
                      className="px-1 py-0.5 rounded bg-white/5 border border-white/5 text-[5px] md:text-[7px] text-slate-300 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Abstract UI Graphics representing web development */}
              <div className="col-span-5 h-full flex items-center justify-center relative">
                {/* Dynamic abstract grid / cloudflare nodes visual */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-white/5 p-1.5 flex flex-col justify-between shadow-inner">
                  <div className="flex items-center justify-between text-[5px] md:text-[7px] font-mono text-slate-500">
                    <span>STATUS</span>
                    <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                  </div>

                  {/* Floating geometric connection node */}
                  <div className="flex-1 flex items-center justify-center relative">
                    {/* Glowing center */}
                    <div className="absolute w-5 h-5 md:w-8 md:h-8 rounded-full bg-primary/25 blur-md animate-pulse" />

                    <svg className="w-full h-full" viewBox="0 0 60 40">
                      <line
                        x1="10"
                        y1="30"
                        x2="30"
                        y2="10"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="0.75"
                      />
                      <line
                        x1="50"
                        y1="30"
                        x2="30"
                        y2="10"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="0.75"
                      />
                      <line
                        x1="10"
                        y1="30"
                        x2="50"
                        y2="30"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="0.75"
                      />
                      <circle cx="30" cy="10" r="2.5" fill="#2dd4bf" />
                      <circle cx="10" cy="30" r="2" fill="#3b82f6" />
                      <circle cx="50" cy="30" r="2" fill="#f43f5e" />
                    </svg>
                  </div>

                  <div className="text-[5px] md:text-[6px] font-mono text-slate-400 text-center bg-black/40 py-0.5 rounded border border-white/5">
                    100% Core Web Vitals
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Miniature Project Cards */}
            <div className="grid grid-cols-3 gap-1.5 mt-auto pt-1.5 border-t border-white/5">
              {[
                { name: "Horizon Web", color: "from-blue-500 to-indigo-500", desc: "Development" },
                { name: "Agoza Leather", color: "from-amber-500 to-orange-600", desc: "Corporate" },
                {
                  name: "Eyosiyas Import",
                  color: "from-emerald-500 to-teal-500",
                  desc: "Logistics",
                },
              ].map((proj, idx) => (
                <div
                  key={idx}
                  className="rounded border border-white/5 bg-slate-900/50 p-1 flex flex-col justify-between hover:bg-white/5 hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-1 mb-0.5">
                    <div className={`w-1 h-1 rounded-full bg-gradient-to-br ${proj.color}`} />
                    <span className="text-[5px] md:text-[7px] font-bold text-white truncate max-w-[45px] md:max-w-[65px]">
                      {proj.name}
                    </span>
                  </div>
                  <span className="text-[4px] md:text-[6px] text-slate-500 truncate">
                    {proj.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* Premium light sheen reflection */}
            <motion.div
              animate={{
                x: ["-150%", "250%"],
                opacity: [0, 0.4, 0],
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Code Window (Left) - Parallax slides and slow float */}
      <motion.div
        style={{ x: leftPanelX, y: leftPanelY }}
        className="absolute left-[3%] md:left-[8%] top-[18%] md:top-[12%] z-0 hidden sm:block pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: -8,
            y: [0, -10, 0],
          }}
          transition={{
            y: {
              repeat: Infinity,
              duration: 8,
              ease: "easeInOut",
            },
            default: { duration: 1.2, delay: 0.2, type: "spring" },
          }}
          className="w-[140px] md:w-[220px] bg-neutral-950/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_15px_40px_-5px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          <div className="h-6 md:h-8 border-b border-white/5 flex items-center px-3 gap-2 bg-white/[0.02]">
            <Terminal className="w-3 h-3 text-accent" />
            <span className="text-[10px] md:text-xs text-muted-foreground font-mono">
              worker.ts
            </span>
          </div>
          <div className="p-3 space-y-1.5 font-mono text-[8px] md:text-[10px] text-slate-300 select-none">
            <div className="flex gap-1.5">
              <span className="text-purple-400">const</span>
              <span className="text-blue-300">stack</span>
              <span className="text-purple-400">=</span>
              <span className="text-slate-400">[</span>
            </div>
            <div className="pl-3 text-emerald-400">
              "React"<span className="text-slate-400">,</span>
            </div>
            <div className="pl-3 text-emerald-400">
              "TypeScript"<span className="text-slate-400">,</span>
            </div>
            <div className="pl-3 text-emerald-400">"Tailwind"</div>
            <div className="text-slate-400">];</div>
            <div className="flex gap-1.5 pt-1">
              <span className="text-purple-400">export</span>
              <span className="text-purple-400">default</span>
              <span className="text-blue-300">stack</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* UI Component Window (Right) - Opposite Parallax and slow float */}
      <motion.div
        style={{ x: rightPanelX, y: rightPanelY }}
        className="absolute right-[3%] md:right-[8%] bottom-[18%] md:bottom-[12%] z-20 hidden sm:block"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 6,
            y: [0, -12, 0],
          }}
          transition={{
            y: {
              repeat: Infinity,
              duration: 7,
              ease: "easeInOut",
            },
            default: { duration: 1.2, delay: 0.3, type: "spring" },
          }}
          className="w-[125px] md:w-[185px] bg-secondary/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_15px_40px_-5px_rgba(0,0,0,0.6)] p-3 md:p-4 cursor-pointer hover:border-accent/30 transition-colors"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span className="text-[9px] md:text-[11px] font-medium text-foreground">
                Worker.ts
              </span>
            </div>
            <span className="text-[7px] md:text-[9px] text-emerald-400 font-mono font-semibold">
              99ms
            </span>
          </div>
          <div className="space-y-2">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="h-8 md:h-10 rounded-lg bg-primary/10 border border-primary/20 flex flex-col justify-center px-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[7px] md:text-[9px] text-slate-400 font-mono">CF Edge</span>
                <span className="text-[7px] md:text-[9px] text-emerald-400 font-semibold font-mono">
                  100%
                </span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
                <div className="w-full h-full bg-emerald-500 rounded-full" />
              </div>
            </motion.div>

            {/* Miniature analytics line or code */}
            <div className="h-14 md:h-16 rounded-lg bg-black/40 border border-white/5 p-2 flex flex-col justify-between font-mono text-[7px] md:text-[9px] text-slate-400">
              <div className="flex justify-between">
                <span>GET /api/work</span>
                <span className="text-emerald-400 font-semibold">200 OK</span>
              </div>
              <div className="w-full h-px bg-white/5 my-1" />
              <div className="text-[6px] md:text-[8px] text-slate-500">
                HorizonWeb Deploy: OK
                <br />
                Ready for scale...
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Elements & Particles with Custom Multi-Layered Parallax Offset */}
      {[
        {
          Icon: Code2,
          x: "-30%",
          y: "-40%",
          color: "text-blue-400",
          delay: 0.5,
          pX: icon1X,
          pY: icon1Y,
          floatDir: 1,
        },
        {
          Icon: Layers,
          x: "35%",
          y: "-35%",
          color: "text-purple-400",
          delay: 0.7,
          pX: icon2X,
          pY: icon2Y,
          floatDir: -1,
        },
        {
          Icon: Cpu,
          x: "-35%",
          y: "40%",
          color: "text-accent",
          delay: 0.9,
          pX: icon3X,
          pY: icon3Y,
          floatDir: 1.5,
        },
        {
          Icon: Sparkles,
          x: "30%",
          y: "45%",
          color: "text-yellow-400",
          delay: 1.1,
          pX: icon4X,
          pY: icon4Y,
          floatDir: -1.5,
        },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: item.delay, duration: 0.8, type: "spring" }}
          style={{
            x: item.pX,
            y: item.pY,
            marginLeft: item.x,
            marginTop: item.y,
          }}
          className="absolute left-1/2 top-1/2 z-30"
        >
          <motion.div
            animate={{ y: [0, -12 * item.floatDir, 0], rotate: [0, 5 * item.floatDir, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            className="bg-black/60 backdrop-blur-md border border-white/10 hover:border-white/20 p-2 md:p-3 rounded-xl shadow-lg flex items-center justify-center group/icon cursor-pointer"
          >
            <item.Icon
              className={`w-4 h-4 md:w-5 md:h-5 ${item.color} group-hover/icon:scale-110 transition-transform duration-300`}
            />
          </motion.div>
        </motion.div>
      ))}

      {/* Animated connecting lines/dots (abstract) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" overflow="visible">
        <motion.path
          d="M 200,100 C 300,50 400,200 500,100"
          fill="none"
          stroke="url(#gradient-line)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.35 }}
          transition={{ duration: 2.5, delay: 1 }}
          className="hidden md:block"
        />
        <defs>
          <linearGradient id="gradient-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
