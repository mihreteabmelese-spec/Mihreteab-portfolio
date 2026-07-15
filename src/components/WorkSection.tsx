import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Layers, Globe, TrendingUp, ExternalLink } from "lucide-react";

// Project Data following Featured Projects structure exactly
const projects = [
  {
    title: "Horizon Web Development",
    category: "Web Development Agency",
    desc: "A premium web development agency website created to showcase modern design, responsive development, and high-performance user experiences. Built to establish trust, generate leads, and convert visitors into long-term clients.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Responsive Design"],
    url: "https://horizonweb.horizonweb.workers.dev/",
    featured: true,
    accent: "text-blue-400 border-blue-500/20 bg-blue-500/10",
    gradient: "from-blue-600 via-indigo-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.45)",
    artwork: "horizon",
  },
  {
    title: "Agoza Leather",
    category: "Leather Manufacturing Company",
    desc: "A modern corporate website designed for a leather manufacturing company, showcasing premium leather products through elegant visuals, smooth animations, and a refined user experience that reflects quality craftsmanship.",
    tech: ["React", "Responsive Design", "Modern UI", "Performance Optimization"],
    url: "https://agoza-leathers.netlify.app/",
    featured: false,
    accent: "text-amber-400 border-amber-500/20 bg-amber-500/10",
    gradient: "from-amber-600 via-orange-600 to-amber-500",
    glowColor: "rgba(245, 158, 11, 0.45)",
    artwork: "leather",
  },
  {
    title: "Eyosiyas Import & Export",
    category: "Import & Export Company",
    desc: "A professional business website created for an international import and export company, designed to strengthen credibility, showcase products, and create a modern online presence for global business opportunities.",
    tech: ["React", "Responsive Design", "SEO Optimization", "Modern UI"],
    url: "https://eyosiyas-import-export.netlify.app/",
    featured: false,
    accent: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10",
    gradient: "from-emerald-500 via-teal-500 to-green-500",
    glowColor: "rgba(16, 185, 129, 0.45)",
    artwork: "import-export",
  },
];

// --- ARTWORK 1: Horizon Web Development ---
// Futuristic, cyber-luxe tech stack visual with glowing IDE layers, analytics charts and coding panels
function HorizonArtwork() {
  return (
    <div className="relative w-full h-full bg-[#0a0d16] flex items-center justify-center p-4 md:p-6 overflow-hidden">
      {/* Tech Grid Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Light Sweeps and Ambient Lighting */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-all duration-700" />
      <div className="absolute -bottom-12 -right-12 w-52 h-52 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/20 transition-all duration-700" />

      {/* Futuristic IDE Mockup panel */}
      <div className="w-full max-w-[380px] rounded-2xl border border-white/10 bg-slate-950/75 backdrop-blur-md p-4 flex flex-col gap-3 shadow-2xl relative z-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
        {/* IDE Header Bar */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono tracking-tight bg-slate-900/50 px-2 py-0.5 rounded border border-white/5">
            <Code2 className="w-3 h-3 text-blue-400" /> index.tsx
          </div>
          <div className="w-10" />
        </div>

        {/* IDE Code block layout */}
        <div className="font-mono text-[10px] md:text-[11px] text-slate-300 space-y-1.5 flex flex-col select-none">
          <div className="flex gap-1.5">
            <span className="text-purple-400">import</span>
            <span className="text-blue-300">{"{ motion }"}</span>
            <span className="text-purple-400">from</span>
            <span className="text-emerald-400">"motion/react"</span>
          </div>
          <div className="flex gap-1.5">
            <span className="text-purple-400">const</span>
            <span className="text-yellow-400">HorizonNode</span>
            <span className="text-purple-400">=</span>
            <span className="text-blue-300">()</span>
            <span className="text-purple-400">=&gt;</span>
            <span className="text-blue-300">{"{"}</span>
          </div>
          <div className="pl-4 flex gap-1.5">
            <span className="text-purple-400">return</span>
            <span className="text-slate-400">&lt;</span>
            <span className="text-blue-400">div</span>
            <span className="text-slate-400">className=</span>
            <span className="text-emerald-400">"glow"</span>
            <span className="text-slate-400">&gt;</span>
          </div>

          {/* Overlapping Interactive Floating Analytics Widget */}
          <div className="mt-2 rounded-xl border border-white/10 bg-[#090b11]/90 p-3 shadow-xl relative overflow-hidden transition-all duration-500 group-hover:border-blue-500/30">
            {/* Soft inner glow */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />

            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                Conversion rate
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5">
                <TrendingUp className="w-2.5 h-2.5" /> +28.4%
              </span>
            </div>

            {/* Minimal chart path */}
            <svg className="w-full h-10 overflow-visible" viewBox="0 0 100 30">
              <defs>
                <linearGradient id="horizon-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 25 Q 15 5 30 18 T 60 8 T 90 2 L 100 2 L 100 30 L 0 30 Z"
                fill="url(#horizon-grad)"
              />
              <path
                d="M 0 25 Q 15 5 30 18 T 60 8 T 90 2"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="90" cy="2" r="2.5" fill="#3b82f6" className="animate-ping" />
              <circle cx="90" cy="2" r="2" fill="#3b82f6" />
            </svg>
          </div>

          <div className="pl-4 flex gap-1.5 mt-1.5">
            <span className="text-slate-400">&lt;/</span>
            <span className="text-blue-400">div</span>
            <span className="text-slate-400">&gt;</span>
          </div>
          <div>
            <span className="text-blue-300">{"}"}</span>
          </div>
        </div>

        {/* Floating Abstract Element Indicators */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <div className="w-1.5 h-8 rounded-full bg-blue-500/20 overflow-hidden">
            <div className="w-full h-1/2 bg-blue-400 rounded-full" />
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
        </div>
      </div>
    </div>
  );
}

// --- ARTWORK 2: Agoza Leather ---
// Luxury studio branding scene focusing on leather materials, premium curves and stitching lines
function AgozaLeatherArtwork() {
  return (
    <div className="relative w-full h-full bg-[#140b05] flex items-center justify-center p-4 md:p-6 overflow-hidden">
      {/* Rich Golden Radial Highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-500/5 rounded-full blur-[90px] pointer-events-none group-hover:scale-125 transition-transform duration-700" />
      <div className="absolute bottom-4 left-6 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Layered luxury leather panel curves styled using SVG and CSS */}
      <div className="absolute inset-4 rounded-xl border border-amber-900/10 overflow-hidden bg-neutral-950/20 backdrop-blur-[2px]">
        {/* Luxury stitch lines across the canvas background */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 group-hover:opacity-40 transition-opacity duration-700"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M -20,100 C 100,50 200,180 350,110 C 450,60 550,120 600,80"
            fill="none"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M -20,140 C 100,90 200,220 350,150 C 450,100 550,160 600,120"
            fill="none"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Diagonal premium folded leather texture overlap visual */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-gradient-to-tr from-[#3a1d08] to-[#1e0f04] shadow-2xl border border-amber-800/10 rotate-[25deg] group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
          <div className="w-56 h-56 rounded-full border border-dashed border-amber-700/15" />
        </div>

        <div className="absolute -left-16 -top-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#2a1303] to-[#0f0701] shadow-xl border border-amber-900/10 rotate-[-15deg] group-hover:scale-105 transition-transform duration-700" />

        {/* Minimal branding glass container label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] rounded-2xl border border-white/10 bg-[#160d06]/75 backdrop-blur-md p-6 flex flex-col items-center gap-4 text-center shadow-2xl relative z-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]">
          {/* Subtle gold line sweep on hover */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-amber-400/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

          {/* Premium emblem */}
          <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center shadow-inner">
            <span className="text-amber-400 text-xs font-serif font-bold italic tracking-widest">
              A
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-200">
              Agoza Leathers
            </h4>
            <p className="text-[9px] font-medium tracking-widest text-amber-600 uppercase">
              CRAFTSMANSHIP & DESIGN
            </p>
          </div>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

          <div className="flex gap-4 items-center">
            <span className="text-[8px] tracking-[0.15em] text-amber-500/70 font-semibold uppercase">
              EST. 2026
            </span>
            <span className="text-[8px] tracking-[0.15em] text-amber-500/70 font-semibold uppercase">
              •
            </span>
            <span className="text-[8px] tracking-[0.15em] text-amber-500/70 font-semibold uppercase">
              PREMIUM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ARTWORK 3: Eyosiyas Import & Export ---
// Global logistics, marine shipping routes and trading networks visual
function EyosiyasArtwork() {
  return (
    <div className="relative w-full h-full bg-[#050b12] flex items-center justify-center p-4 md:p-6 overflow-hidden">
      {/* Oceanic Blue Grid and Pulse Radar Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Glow highlight */}
      <div className="absolute -top-12 right-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors duration-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Modern abstract supply chain map HUD with pulsing connections */}
      <div className="w-full max-w-[380px] aspect-[16/10] rounded-2xl border border-white/15 bg-[#070e17]/85 backdrop-blur-md p-5 flex flex-col justify-between shadow-2xl relative z-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.02]">
        {/* Map HUD Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
          <div className="flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-emerald-400 animate-spin-slow" />
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider font-mono">
              GLOBAL CARGO HUD
            </span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest font-semibold animate-pulse">
            Active Routes
          </span>
        </div>

        {/* Shipping network node map */}
        <div className="relative flex-1 py-4 flex items-center justify-center">
          {/* Simulated world map dots */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:8px_8px] opacity-60" />

          {/* SVG Arched flow lines representing trade routes */}
          <svg
            className="absolute inset-0 w-full h-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 30,80 Q 110,15 180,45"
              fill="none"
              stroke="rgba(16, 185, 129, 0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="route-flow"
            />
            <path
              d="M 180,45 Q 220,105 290,75"
              fill="none"
              stroke="rgba(20, 184, 166, 0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="route-flow-reverse"
            />
          </svg>

          {/* Trade Nodes */}
          {/* Node 1: Origin */}
          <div className="absolute left-[15%] top-[60%] flex flex-col items-center group/node">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 relative flex items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            </span>
            <span className="text-[8px] font-mono font-semibold text-slate-400 mt-1 uppercase tracking-widest">
              ADD
            </span>
          </div>

          {/* Node 2: Hub */}
          <div className="absolute left-[55%] top-[30%] flex flex-col items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 ring-4 ring-teal-400/20 relative flex items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 animate-ping" />
            </span>
            <span className="text-[8px] font-mono font-semibold text-slate-400 mt-1 uppercase tracking-widest">
              DXB
            </span>
          </div>

          {/* Node 3: Destination */}
          <div className="absolute right-[15%] top-[55%] flex flex-col items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20 relative flex items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
            </span>
            <span className="text-[8px] font-mono font-semibold text-slate-400 mt-1 uppercase tracking-widest">
              ROT
            </span>
          </div>
        </div>

        {/* Telemetry data overlay */}
        <div className="flex justify-between items-center border-t border-white/5 pt-2 font-mono text-[9px] text-slate-400">
          <div>LAT: 8.9806° N</div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>EST SYNCED</span>
          </div>
          <div>LON: 38.7578° E</div>
        </div>
      </div>
    </div>
  );
}

// Animation configurations for staggered scrolling
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.98, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 65,
      damping: 15,
      mass: 0.8,
    },
  },
};

export function Work() {
  const containerRef = useRef<HTMLDivElement>(null);

  const getArtworkComponent = (type: string) => {
    switch (type) {
      case "horizon":
        return <HorizonArtwork />;
      case "leather":
        return <AgozaLeatherArtwork />;
      case "import-export":
        return <EyosiyasArtwork />;
      default:
        return null;
    }
  };

  return (
    <section id="work" className="py-24 md:py-32 px-6 relative overflow-hidden" ref={containerRef}>
      {/* Background Ambient Spotlights */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Combined Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-block"
          >
            <span className="rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase border border-primary/20 bg-primary/5 text-primary">
              My Portfolio
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-white"
          >
            Selected{" "}
            <span className="text-display italic text-muted-foreground font-normal">Work</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            Explore a showcase of real websites I've personally designed and developed. Each project
            combines futuristic artwork visuals with clean code structures, highlighting modern
            design, performance optimization, and organic visibility.
          </motion.p>
        </div>

        {/* Combined Grid Showcase */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{
                scale: 1.01,
                transition: { type: "spring", stiffness: 400, damping: 25 },
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/5 bg-neutral-950/40 p-5 md:p-6 transition-all duration-500 hover:border-white/15 hover:bg-neutral-900/30 hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.6)] h-full"
            >
              {/* Dynamic Color Blur Overlays on Card Hover */}
              <div
                className={`absolute -inset-1 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700 rounded-3xl blur-2xl -z-10`}
              />
              <div
                className={`absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Visual Project Showcase at the TOP */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/5 bg-black mb-6 flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500">
                    {/* Hover inner color overlay */}
                    <div className="absolute inset-0 bg-neutral-900/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

                    {/* Custom Vector Artwork Component */}
                    <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                      {getArtworkComponent(project.artwork)}
                    </div>

                    {/* Glassy Overlay for CTA Fade-In */}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-background/30 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity duration-500 z-20 flex items-center justify-center pointer-events-none group-hover:pointer-events-auto cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs md:text-sm font-semibold text-black shadow-2xl transform translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                        View Live Website <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>

                  {/* Project Metadata Lines (Below the visual) */}
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {/* Featured Project Badge */}
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-neutral-900 border border-amber-500/20 px-2.5 py-0.5 text-[9px] font-bold text-amber-400 shadow">
                        ⭐ Featured
                      </span>
                    )}
                    {/* Category Badge */}
                    <span
                      className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${project.accent}`}
                    >
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold mb-3 tracking-tight text-white transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Footer details: technologies and CTA */}
                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 bg-secondary/50 border border-white/5 rounded-md text-[11px] text-foreground/80 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* View Live Link Button */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-6 py-3 text-xs md:text-sm font-semibold overflow-hidden transition-all hover:scale-[1.02] shadow-md shadow-white/5 w-full"
                  >
                    <span className="relative z-10 flex items-center gap-1.5 justify-center">
                      View Live Website{" "}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </span>
                    <div className="absolute inset-0 bg-neutral-200 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
