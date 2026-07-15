import { motion } from "motion/react";
import {
  Download,
  Eye,
  FileText,
  Globe,
  Terminal,
  Cpu,
  Layers,
  Code2,
  Sparkles,
  Database,
  CheckCircle2,
  Zap,
} from "lucide-react";

export function PortfolioPDF() {
  return (
    <section id="portfolio-pdf" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-secondary/20 border-y border-white/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 opacity-50 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start"
          >
            <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary mb-6 ring-1 ring-primary/20">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">
              Portfolio <span className="text-display italic text-muted-foreground">PDF</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
              Want a complete overview of my skills, services, and featured work? View or download
              my professional portfolio PDF to learn more about my experience and capabilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="/mihreteab-portfolio.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 text-base font-semibold transition-all hover:scale-[1.02] shadow-xl shadow-primary/20"
              >
                <Eye className="h-5 w-5" /> View Portfolio PDF
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-white/20 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
              </a>

              <a
                href="/mihreteab-portfolio.pdf"
                download
                className="group relative inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-secondary/80 backdrop-blur-sm px-6 py-4 text-base font-semibold transition-all hover:bg-white hover:text-black hover:scale-[1.02]"
              >
                <Download className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />{" "}
                Download Portfolio PDF
              </a>
            </div>
          </motion.div>

          {/* PDF Mockup Visual (3D Layered Developer Portfolio Mockup) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[450px] mx-auto h-[480px] md:h-[540px] flex items-center justify-center [perspective:1500px] select-none"
          >
            {/* Background glowing aura */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 rounded-full blur-[90px] opacity-70 pointer-events-none" />

            {/* 3D Container with smooth continuous tilt float */}
            <motion.div
              animate={{
                rotateY: [-5, 5, -5],
                rotateX: [6, -2, 6],
                y: [-8, 8, -8],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-[280px] md:w-[320px] aspect-[1/1.38] bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden group"
            >
              {/* Browser Window Top bar */}
              <div className="h-8 md:h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-black/30 relative">
                <div className="flex gap-1.5 z-10">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <div className="mx-auto w-32 md:w-44 h-4 rounded-full bg-white/5 border border-white/5 z-10 flex items-center justify-center">
                  <span className="text-[6px] md:text-[7px] font-mono text-slate-500 tracking-wider">
                    mihreteab-portfolio.pdf
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent h-1/2 top-0 pointer-events-none" />
              </div>

              {/* Main Content Areas */}
              <div className="flex-1 p-4 flex flex-col gap-3 relative overflow-hidden bg-slate-950/40">
                {/* PDF Label Header */}
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center text-primary text-[8px] font-bold">
                      M
                    </div>
                    <span className="text-[7px] md:text-[9px] font-mono font-bold tracking-widest text-slate-200">
                      MIHRETEAB
                    </span>
                  </div>
                  <span className="text-[6px] md:text-[8px] font-mono text-primary flex items-center gap-1 font-semibold uppercase">
                    <Zap className="w-2 h-2 fill-primary" /> Active Deploy
                  </span>
                </div>

                {/* Mihreteab Title Branding */}
                <div className="text-left py-1.5">
                  <span className="text-[5px] md:text-[7px] text-accent font-bold tracking-widest uppercase mb-0.5 block">
                    DIGITAL PORTFOLIO
                  </span>
                  <h3 className="text-sm md:text-lg font-black tracking-tight text-white leading-tight uppercase">
                    MIHRETEAB'S PORTFOLIO
                  </h3>
                  <p className="text-[7px] md:text-[9px] text-slate-400 font-medium tracking-wide mt-0.5 uppercase">
                    BUILDING MODERN DIGITAL EXPERIENCES
                  </p>
                </div>

                {/* Abstract Developer Graphics: Interactive Metrics & API Flow */}
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {/* Performance Audit Graphic */}
                  <div className="rounded-lg bg-black/45 border border-white/5 p-2 flex flex-col justify-between h-20 md:h-24">
                    <div className="flex justify-between items-center text-[5px] md:text-[7px] text-slate-500 font-mono">
                      <span>AUDIT REPORT</span>
                      <span>PASS</span>
                    </div>
                    {/* Ring score layout */}
                    <div className="flex items-center justify-center gap-1.5 my-1">
                      <div className="relative w-8 h-8 flex items-center justify-center rounded-full border-2 border-emerald-500/20">
                        <div className="absolute inset-0.5 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin duration-1000" />
                        <span className="text-[8px] md:text-[10px] font-bold text-emerald-400 font-mono">
                          100
                        </span>
                      </div>
                      <div className="text-left">
                        <div className="text-[6px] md:text-[8px] font-bold text-slate-200">
                          Core Vitals
                        </div>
                        <div className="text-[5px] md:text-[6px] text-slate-400">SEO & Speed</div>
                      </div>
                    </div>
                    <div className="text-[5px] md:text-[6px] text-emerald-400 font-mono flex items-center gap-0.5">
                      <CheckCircle2 className="w-1.5 h-1.5" /> High Performance
                    </div>
                  </div>

                  {/* Code editor snippet window */}
                  <div className="rounded-lg bg-slate-950/80 border border-white/5 p-2 flex flex-col justify-between h-20 md:h-24 font-mono text-[5px] md:text-[7px]">
                    <div className="flex items-center gap-1 border-b border-white/5 pb-1 mb-1">
                      <Code2 className="w-2 h-2 text-primary" />
                      <span className="text-slate-500 text-[5px] md:text-[6px]">portfolio.ts</span>
                    </div>
                    <div className="flex-1 space-y-0.5 text-slate-300">
                      <div>
                        <span className="text-purple-400">const</span> skills{" "}
                        <span className="text-purple-400">=</span> [
                      </div>
                      <div className="pl-2">"React", "TS",</div>
                      <div className="pl-2">"Tailwind", "Node"</div>
                      <div>];</div>
                    </div>
                    <div className="text-[5px] text-slate-500 text-right mt-1">compiled 100%</div>
                  </div>
                </div>

                {/* Abstract Node Flow representing full-stack connections */}
                <div className="rounded-lg bg-slate-900/35 border border-white/5 p-2 flex-1 flex flex-col justify-between mt-1">
                  <div className="text-[5px] md:text-[6px] font-mono text-slate-500 uppercase tracking-wider flex justify-between">
                    <span>Edge Infrastructure</span>
                    <span>Cloudflare CDN</span>
                  </div>
                  <div className="flex items-center justify-around py-2.5 relative">
                    <div className="flex flex-col items-center gap-1 z-10">
                      <Globe className="w-4 h-4 text-sky-400" />
                      <span className="text-[4px] md:text-[6px] font-mono text-slate-400">
                        Visitor
                      </span>
                    </div>
                    <div className="w-10 h-0.5 border-t border-dashed border-white/20 relative">
                      <div
                        className="absolute w-1 h-1 rounded-full bg-sky-400 -top-[3px] animate-ping"
                        style={{ left: "50%" }}
                      />
                    </div>
                    <div className="flex flex-col items-center gap-1 z-10">
                      <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-[4px] md:text-[6px] font-mono text-slate-400">
                        Worker
                      </span>
                    </div>
                    <div className="w-10 h-0.5 border-t border-dashed border-white/20" />
                    <div className="flex flex-col items-center gap-1 z-10">
                      <Database className="w-4 h-4 text-purple-400" />
                      <span className="text-[4px] md:text-[6px] font-mono text-slate-400">
                        Database
                      </span>
                    </div>
                  </div>
                </div>

                {/* Static light sheen highlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08] pointer-events-none" />
              </div>
            </motion.div>

            {/* FLOATING CARD 1: Horizon Web Development (Top Right Overlay) */}
            <motion.div
              style={{ transformStyle: "preserve-3d" }}
              animate={{
                y: [0, -6, 0],
                x: [0, 4, 0],
                rotateZ: [1, -1, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-6 md:-top-10 -right-[8%] md:-right-[12%] w-[160px] md:w-[195px] bg-slate-950/85 backdrop-blur-xl border border-emerald-500/20 p-3 rounded-xl shadow-2xl z-20 flex flex-col gap-2 overflow-hidden hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-1">
                <span className="text-[7px] md:text-[9px] font-mono font-black text-emerald-400 tracking-wider">
                  01. HORIZON WEB
                </span>
                <Globe className="w-2.5 h-2.5 text-emerald-500 animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="text-[9px] font-bold text-white leading-tight">
                  Web Development Agency
                </div>
                <p className="text-[6px] md:text-[8px] text-slate-400 leading-normal">
                  Highly optimized, responsive React agency experience.
                </p>
                {/* Speed metrics bar */}
                <div className="bg-emerald-950/30 border border-emerald-500/10 rounded p-1 flex flex-col justify-between mt-1">
                  <div className="flex justify-between items-center text-[5px] md:text-[6px] text-slate-400 font-mono">
                    <span>Performance Rating</span>
                    <span className="text-emerald-400 font-bold">100%</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-0.5">
                    <div className="w-[100%] h-full bg-emerald-500 rounded-full" />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-0.5 mt-1">
                {["React", "TS", "Tailwind", "Workers"].map((b) => (
                  <span
                    key={b}
                    className="px-1 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[5px] md:text-[6px] text-emerald-300 font-mono"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* FLOATING CARD 2: Agoza Leather (Bottom Left Overlay) */}
            <motion.div
              style={{ transformStyle: "preserve-3d" }}
              animate={{
                y: [0, 8, 0],
                x: [0, -3, 0],
                rotateZ: [-2, 1, -2],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 md:-bottom-10 -left-[8%] md:-left-[15%] w-[155px] md:w-[190px] bg-slate-950/90 backdrop-blur-xl border border-amber-500/20 p-3 rounded-xl shadow-2xl z-20 flex flex-col gap-2 overflow-hidden hover:border-amber-500/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-1">
                <span className="text-[7px] md:text-[9px] font-mono font-black text-amber-500 tracking-wider">
                  02. AGOZA LEATHER
                </span>
                <Layers className="w-2.5 h-2.5 text-amber-500" />
              </div>
              <div className="space-y-1">
                <div className="text-[9px] font-bold text-white leading-tight">
                  Luxury Leather Brand
                </div>
                <div className="h-10 bg-gradient-to-br from-amber-950/30 to-orange-950/10 border border-amber-500/10 rounded relative overflow-hidden flex items-center justify-center my-1">
                  <div className="w-7 h-7 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <Sparkles className="w-2.5 h-2.5 text-amber-400 animate-pulse" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-[5px] md:text-[7px] text-slate-400 font-mono">
                  <span>Showcase UI</span>
                  <span className="text-amber-400 font-bold">Premium Layout</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-0.5">
                {["UX Design", "Elegant Branding", "Tailwind"].map((b) => (
                  <span
                    key={b}
                    className="px-1 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[5px] md:text-[6px] text-amber-300 font-mono"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* FLOATING CARD 3: Eyosiyas Import & Export (Bottom Right Overlay) */}
            <motion.div
              style={{ transformStyle: "preserve-3d" }}
              animate={{
                y: [0, -8, 0],
                x: [0, -4, 0],
                rotateZ: [2, -2, 2],
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-10 md:-bottom-14 -right-[6%] md:-right-[10%] w-[160px] md:w-[195px] bg-slate-950/85 backdrop-blur-xl border border-sky-500/20 p-3 rounded-xl shadow-2xl z-20 flex flex-col gap-2 overflow-hidden hover:border-sky-500/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-1">
                <span className="text-[7px] md:text-[9px] font-mono font-black text-sky-400 tracking-wider">
                  03. EYOSIYAS IMPORT
                </span>
                <Cpu className="w-2.5 h-2.5 text-sky-400" />
              </div>
              <div className="space-y-1">
                <div className="text-[9px] font-bold text-white leading-tight">
                  Global Trade Dashboard
                </div>
                <div className="bg-sky-950/20 border border-sky-500/10 rounded p-1 flex flex-col justify-between mt-1 h-9">
                  <div className="flex items-end gap-1 h-full justify-between pt-1">
                    <div className="w-1.5 h-2.5 bg-sky-500/40 rounded-sm" />
                    <div className="w-1.5 h-4 bg-sky-500/60 rounded-sm" />
                    <div className="w-1.5 h-5 bg-sky-500/80 rounded-sm animate-pulse" />
                    <div className="w-1.5 h-3 bg-sky-500/50 rounded-sm" />
                    <div className="w-1.5 h-4.5 bg-sky-500/70 rounded-sm" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-[5px] md:text-[7px] text-slate-400 font-mono mt-0.5">
                  <span>Active Shipments</span>
                  <span className="text-sky-400 font-bold">Live Cargo</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-0.5">
                {["Logistics", "Business Analytics", "Vite"].map((b) => (
                  <span
                    key={b}
                    className="px-1 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 text-[5px] md:text-[6px] text-sky-300 font-mono"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Soft floor perspective shadow */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[85%] h-8 bg-black/65 blur-2xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
