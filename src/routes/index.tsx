import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useScroll } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  User,
  Check,
  Mail,
  Calendar,
  ArrowUp,
  Zap,
  MessageCircle,
  Smile,
  Clock,
  Github,
  Linkedin,
  Smartphone,
  MapPin,
  ExternalLink,
  Send,
  Briefcase,
  Target,
  Monitor,
  Building2,
  Paintbrush,
  Gauge,
  LineChart,
  Laptop,
  Code2,
  Layers,
  Shield,
  Terminal,
  Palette,
  Globe,
  Sparkles,
  Accessibility,
} from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import logo from "@/assets/logo.png.asset.json";
// Imported premium unified Work section
import { Work } from "../components/WorkSection";

import { HeroAnimation } from "../components/HeroAnimation";
import { DevVisualization } from "../components/DevVisualization";

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  {
    title: "Business Websites",
    desc: "Modern, secure, and bespoke web solutions tailored to grow your business, establish industry authority, and streamline customer acquisition.",
    icon: Briefcase,
    span: "col-span-1 md:col-span-2",
    badge: "Enterprise Ready",
    gradient: "from-blue-600 via-indigo-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.45)",
    iconBg: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300",
    badgeStyle: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    title: "Landing Pages",
    desc: "Ultra-fast, high-converting layouts engineered with precise persuasive architecture to maximize lead generation and customer action.",
    icon: Target,
    span: "col-span-1",
    badge: "Conversion-Focused",
    gradient: "from-rose-500 via-pink-500 to-orange-500",
    glowColor: "rgba(244, 63, 94, 0.45)",
    iconBg: "bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 group-hover:text-rose-300",
    badgeStyle: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  {
    title: "Portfolio Websites",
    desc: "Immersive digital showcases custom-tailored to represent your unique personal brand, key credentials, and outstanding creative milestones.",
    icon: Monitor,
    span: "col-span-1",
    badge: "Personal Brand",
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    glowColor: "rgba(16, 185, 129, 0.45)",
    iconBg:
      "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:text-emerald-300",
    badgeStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  {
    title: "Company Corporate Sites",
    desc: "Clean corporate web frameworks built with scalable component architectures, robust security standards, and seamless service integrations.",
    icon: Building2,
    span: "col-span-1",
    badge: "Corporate Elite",
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    glowColor: "rgba(6, 182, 212, 0.45)",
    iconBg: "bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300",
    badgeStyle: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  },
  {
    title: "Website Redesign",
    desc: "Transform outdated frameworks into modern, blazing-fast, and elegant user-centric experiences that align perfectly with modern expectations.",
    icon: Paintbrush,
    span: "col-span-1 md:col-span-2",
    badge: "Modernize Layouts",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    glowColor: "rgba(245, 158, 11, 0.45)",
    iconBg: "bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 group-hover:text-amber-300",
    badgeStyle: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  {
    title: "Performance Optimization",
    desc: "Blazing-fast speed engineering targeting flawless Core Web Vitals score metrics, minimized payload, and instant fluid interactivity.",
    icon: Gauge,
    span: "col-span-1",
    badge: "Blazing Speed",
    gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
    glowColor: "rgba(139, 92, 246, 0.45)",
    iconBg:
      "bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 group-hover:text-violet-300",
    badgeStyle: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  },
  {
    title: "SEO Auditing & Visibility",
    desc: "Comprehensive structured schema integrations, technical optimizations, and organic search visibility boosts to scale traffic organically.",
    icon: LineChart,
    span: "col-span-1",
    badge: "Organic Growth",
    gradient: "from-teal-400 via-emerald-500 to-green-500",
    glowColor: "rgba(20, 184, 166, 0.45)",
    iconBg: "bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 group-hover:text-teal-300",
    badgeStyle: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  },
  {
    title: "Responsive Development",
    desc: "Precision engineering ensuring fluid layouts that transition and function perfectly across ultra-wide monitors, tablets, and mobile smartphones.",
    icon: Laptop,
    span: "col-span-1 md:col-span-3",
    badge: "Fluid Multi-Platform",
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-500",
    glowColor: "rgba(217, 70, 239, 0.45)",
    iconBg:
      "bg-fuchsia-500/10 text-fuchsia-400 group-hover:bg-fuchsia-500/20 group-hover:text-fuchsia-300",
    badgeStyle: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20",
  },
];

const navigationItems = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  useEffect(() => {
    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveSection("#");
        return;
      }

      let currentActive = "#";
      let smallestDistance = Number.POSITIVE_INFINITY;

      navigationItems.slice(1).forEach((item) => {
        const sectionId = item.href.replace("#", "");
        const section = document.getElementById(sectionId);

        if (!section) return;

        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - 140);

        if (rect.top <= 180 && rect.bottom >= 120 && distance < smallestDistance) {
          smallestDistance = distance;
          currentActive = item.href;
        }
      });

      setActiveSection(currentActive);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1200px,calc(100%-2rem))]">
      <div
        className="flex h-16 items-center justify-between gap-6 rounded-full border border-white/10 py-2 pl-4 pr-2 backdrop-blur-xl backdrop-saturate-150"
        style={{
          background:
            "linear-gradient(135deg, rgba(40,40,48,0.72) 0%, rgba(20,20,24,0.78) 55%, rgba(12,12,14,0.82) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -1px 0 rgba(0,0,0,0.4), 0 20px 40px -12px rgba(0,0,0,0.55), 0 8px 20px -8px rgba(0,0,0,0.5)",
        }}
      >
        <a
          href="#"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-neutral-700 to-neutral-900 text-[13px] font-semibold tracking-wide text-white"
        >
          MM
        </a>

        <nav className="hidden items-center gap-1 text-[15px] lg:flex">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.href;

            return (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-full px-3.5 py-2 transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden h-10 items-center gap-2 rounded-full border border-white/60 bg-white px-4 text-[15px] font-medium text-neutral-950 transition-transform hover:-translate-y-px lg:inline-flex"
        >
          Start Your Project
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <motion.button
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_40px_-18px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all lg:hidden"
          whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(74, 222, 128, 0.18)" }}
          whileTap={{ scale: 0.94 }}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="relative flex h-5 w-5 flex-col items-center justify-center">
            <motion.span
              className="absolute h-[2px] w-4 rounded-full bg-white"
              animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 0 : -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            />
            <motion.span
              className="h-[2px] w-4 rounded-full bg-white"
              animate={{ opacity: isMenuOpen ? 0 : 1, x: isMenuOpen ? 8 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            />
            <motion.span
              className="absolute h-[2px] w-4 rounded-full bg-white"
              animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? 0 : 5 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            />
          </div>
        </motion.button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.aside
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.9 }}
              className="fixed right-0 top-0 z-[70] flex h-screen w-[84vw] max-w-[360px] flex-col justify-between overflow-hidden border-l border-white/10 bg-[rgba(10,10,12,0.82)] p-5 pb-6 shadow-[0_0_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400/80">
                      Navigation
                    </p>
                    <p className="mt-1 text-sm text-white/70">Explore the site</p>
                  </div>
                  <motion.button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white/80 transition-colors hover:bg-white/10"
                    whileTap={{ scale: 0.94 }}
                  >
                    ×
                  </motion.button>
                </div>

                <nav className="mt-8 flex flex-col gap-2">
                  {navigationItems.map((item, index) => {
                    const isActive = activeSection === item.href;

                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ opacity: 0, x: 20, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ delay: 0.04 * index, type: "spring", stiffness: 240, damping: 24 }}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex min-h-[44px] items-center justify-between rounded-2xl border px-4 py-3 text-base font-medium transition-all ${
                          isActive
                            ? "border-emerald-400/30 bg-emerald-500/10 text-white shadow-[0_0_30px_rgba(74,222,128,0.12)]"
                            : "border-white/10 bg-white/5 text-white/75 hover:border-white/20 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-white/45">{index + 1}</span>
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <motion.a
                href="https://horizonweb.horizonweb.workers.dev/#start-project"
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, type: "spring", stiffness: 220, damping: 24 }}
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-200 shadow-[0_0_30px_rgba(74,222,128,0.14)] backdrop-blur-sm"
              >
                <Sparkles className="h-4 w-4" />
                Start Your Project
              </motion.a>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function AvailableBadge() {
  return (
    <a
      href="#contact"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex items-center gap-2 -translate-x-2 hover:translate-x-0 transition-transform"
    >
      <div className="h-px w-6 bg-accent/40" />
      <div className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent shadow-[0_0_40px_-8px_theme(colors.emerald.500)]">
        <span className="relative flex h-2 w-2">
          <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        Available for projects
        <ArrowUpRight className="h-3 w-3" />
      </div>
    </a>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // High-performance React Motion Coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Super smooth spring dampening for luxury parallax movement
  const springConfig = { stiffness: 60, damping: 24, mass: 0.6 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Parallax Scroll tracking
  const { scrollY } = useScroll();
  const scrollYSpring = useSpring(scrollY, { stiffness: 90, damping: 25 });
  const backgroundYParallax = useTransform(scrollYSpring, [0, 800], [0, 140]);
  const textYParallax = useTransform(scrollYSpring, [0, 800], [0, -35]);
  const elementYParallax = useTransform(scrollYSpring, [0, 800], [0, -70]);
  const opacityScroll = useTransform(scrollYSpring, [0, 600], [1, 0.25]);
  const scaleScroll = useTransform(scrollYSpring, [0, 600], [1, 0.96]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Normalized coordinate from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Mapped parallax movements for background orbs and glass fragments
  const orb1X = useTransform(smoothMouseX, [-0.5, 0.5], [-35, 35]);
  const orb1Y = useTransform(smoothMouseY, [-0.5, 0.5], [-35, 35]);

  const orb2X = useTransform(smoothMouseX, [-0.5, 0.5], [35, -35]);
  const orb2Y = useTransform(smoothMouseY, [-0.5, 0.5], [35, -35]);

  const glass1X = useTransform(smoothMouseX, [-0.5, 0.5], [-45, 45]);
  const glass1Y = useTransform(smoothMouseY, [-0.5, 0.5], [-45, 45]);

  const arrowVariants = {
    initial: { x: 0 },
    hover: { x: 4, transition: { type: "spring", stiffness: 300, damping: 12 } },
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-24 md:pt-32 pb-16 md:pb-24 text-center overflow-hidden min-h-[85vh] flex flex-col justify-center"
    >
      {/* 1. Subtle, Elegant Background Dotted Grid - moves with parallax scroll */}
      <motion.div
        style={{ y: backgroundYParallax }}
        className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none -z-20 opacity-90"
      />

      {/* 2. Soft Ambient Radial Glow Spotlight - breathes slowly */}
      <motion.div
        animate={{
          opacity: [0.35, 0.5, 0.35],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-gradient-radial from-primary/5 to-transparent blur-[110px] pointer-events-none -z-10"
      />

      {/* 3. Glowing Parallax Background Orbs */}
      <motion.div
        style={{ x: orb1X, y: orb1Y, y: backgroundYParallax }}
        className="absolute -top-16 left-[8%] w-80 h-80 rounded-full bg-primary/8 blur-[130px] pointer-events-none -z-10 transition-transform duration-300"
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y, y: backgroundYParallax }}
        className="absolute bottom-12 right-[8%] w-96 h-96 rounded-full bg-accent/8 blur-[140px] pointer-events-none -z-10 transition-transform duration-300"
      />

      {/* 4. Abstract Floating Glass UI blueprint (Top Right) */}
      <motion.div
        style={{ x: glass1X, y: glass1Y, y: elementYParallax, opacity: opacityScroll }}
        className="absolute right-[6%] top-[12%] w-52 h-24 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-[4px] p-4 hidden lg:flex flex-col justify-between -z-10 overflow-hidden pointer-events-none shadow-2xl"
      >
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent/60" />
          <div className="w-16 h-2 rounded-full bg-white/10" />
        </div>
        <div className="space-y-1.5">
          <div className="w-full h-1.5 rounded-full bg-white/5" />
          <div className="w-5/6 h-1.5 rounded-full bg-white/5" />
        </div>
        {/* Slow pulsing sweep glow */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent w-full h-full pointer-events-none"
        />
      </motion.div>

      {/* 5. Abstract Floating Glass UI blueprint (Bottom Left) */}
      <motion.div
        style={{ x: orb2X, y: orb1Y, y: elementYParallax, opacity: opacityScroll }}
        className="absolute left-[5%] bottom-[16%] w-44 h-28 rounded-2xl border border-white/5 bg-white/[0.01] backdrop-blur-[4px] p-4 hidden lg:flex flex-col justify-between -z-10 overflow-hidden pointer-events-none shadow-2xl"
      >
        <div className="flex justify-between items-center">
          <div className="w-10 h-2 rounded-full bg-primary/30" />
          <div className="w-3.5 h-3.5 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          </div>
        </div>
        <div className="h-10 w-full flex items-end gap-1.5">
          {[45, 65, 40, 80, 55, 95].map((h, i) => (
            <motion.div
              key={i}
              animate={{
                height: [
                  `${h}%`,
                  `${Math.max(20, Math.min(100, h + (i % 2 === 0 ? 15 : -15)))}%`,
                  `${h}%`,
                ],
              }}
              transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex-1 bg-gradient-to-t from-primary/10 to-primary/30 rounded-t-[2px]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Hero Illustration / Graphics - completely interactive */}
      <motion.div style={{ scale: scaleScroll, opacity: opacityScroll }}>
        <HeroAnimation mouseX={smoothMouseX} mouseY={smoothMouseY} />
      </motion.div>

      {/* Main typography title with rich flowing color highlights */}
      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, type: "spring", stiffness: 70, damping: 15 }}
        style={{ y: textYParallax, opacity: opacityScroll }}
        className="mt-8 md:mt-10 text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-[1.1] md:leading-[0.9]"
      >
        <motion.span
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="relative inline-block bg-gradient-to-r from-white via-neutral-300 to-white bg-[length:200%_auto] bg-clip-text text-transparent"
        >
          Web Designer & Developer
        </motion.span>
      </motion.h1>

      {/* Subtitle description */}
      <motion.p
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 70, damping: 16 }}
        style={{ y: textYParallax, opacity: opacityScroll }}
        className="mx-auto mt-6 md:mt-8 max-w-2xl text-base md:text-lg text-muted-foreground px-6"
      >
        Designing modern websites that look exceptional, perform flawlessly, and help businesses
        build trust, attract customers, and grow online.
      </motion.p>

      {/* Premium Tactile CTA buttons with high-end spring lift & sweeps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 70, damping: 17 }}
        style={{ y: textYParallax, opacity: opacityScroll }}
        className="mt-8 md:mt-10 flex items-center justify-center gap-4 flex-wrap relative z-20"
      >
        <motion.a
          href="#work"
          initial="initial"
          whileHover="hover"
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 md:px-6 md:py-3 text-base font-semibold transition-all shadow-[0_4px_20px_rgba(20,184,166,0.15)] hover:shadow-[0_12px_32px_rgba(20,184,166,0.35)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Play className="h-4 w-4 fill-current" /> View my work{" "}
            <motion.span variants={arrowVariants} className="inline-block">
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </span>
          {/* Inner hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-white/10 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Tactile light sweep shine */}
          <motion.div
            initial={{ x: "-110%" }}
            whileHover={{ x: "110%" }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none z-10"
          />
        </motion.a>

        <motion.a
          href="#about"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-secondary/80 backdrop-blur-md px-5 py-2.5 md:px-6 md:py-3 text-base font-semibold hover:bg-secondary hover:border-white/25 transition-all shadow-lg hover:shadow-black/40"
        >
          <User className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" /> About me
        </motion.a>
      </motion.div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 px-6 relative overflow-hidden">
      {/* Dynamic Background elements */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-radial from-primary/5 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-gradient-radial from-accent/5 to-transparent blur-[130px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase border border-primary/20 bg-primary/5 text-primary">
              Core Capabilities
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight mt-4 text-white"
          >
            What I Do
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 md:mt-4 text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            Professional web solutions designed to help businesses build trust, attract customers,
            and grow online.
          </motion.p>
        </div>

        <motion.div
          variants={skillsContainerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-10 md:mt-16 grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3"
        >
          {services.map((s) => {
            const IconComp = s.icon;
            return (
              <motion.div
                key={s.title}
                variants={skillCardVariants}
                whileHover={{
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 400, damping: 25 },
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-950/40 p-6 md:p-8 transition-all hover:border-white/15 hover:bg-neutral-900/40 shadow-xl flex flex-col justify-between ${s.span || ""}`}
                style={{
                  boxShadow: "0 4px 30px rgba(0, 0, 0, 0.4)",
                }}
              >
                {/* Colorful ambient glow overlay on hover */}
                <div
                  className={`absolute -inset-1 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl blur-xl -z-10`}
                />
                {/* Inner color overlay on hover */}
                <div
                  className={`absolute -inset-px bg-gradient-to-r ${s.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-2xl -z-10`}
                />
                {/* Top edge custom gradient line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10 flex flex-col h-full justify-between items-start text-left">
                  <div className="w-full">
                    {/* Icon & Badge Line */}
                    <div className="flex items-center justify-between w-full mb-6">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${s.iconBg}`}
                      >
                        <IconComp className="h-6 w-6" />
                      </div>
                      {s.badge && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase border ${s.badgeStyle}`}
                        >
                          {s.badge}
                        </span>
                      )}
                    </div>

                    {/* Title with gradient clip-text on hover */}
                    <h3
                      className={`text-lg md:text-xl font-bold text-white mb-2 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:${s.gradient} group-hover:bg-clip-text group-hover:text-transparent`}
                    >
                      {s.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mt-2">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

const skills = [
  {
    title: "Frontend Development",
    desc: "Building modern, responsive, and interactive user interfaces.",
    icon: Code2,
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
    badge: "Core Expertise",
    gradient: "from-blue-600 via-indigo-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.4)",
    borderHover: "hover:border-blue-500/30",
    iconBg: "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300",
    badgeStyle: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    title: "React",
    desc: "Creating scalable and high-performance web applications with reusable component architectures.",
    icon: Layers,
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
    badge: "Framework",
    gradient: "from-cyan-500 via-blue-500 to-teal-400",
    glowColor: "rgba(6, 182, 212, 0.4)",
    borderHover: "hover:border-cyan-500/30",
    iconBg: "bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300",
    badgeStyle: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  },
  {
    title: "TypeScript",
    desc: "Writing maintainable, type-safe, and reliable code.",
    icon: Shield,
    span: "col-span-1",
    gradient: "from-blue-600 to-indigo-600",
    glowColor: "rgba(37, 99, 235, 0.3)",
    borderHover: "hover:border-blue-600/30",
    iconBg: "bg-blue-600/10 text-blue-400 group-hover:bg-blue-600/20 group-hover:text-blue-300",
  },
  {
    title: "JavaScript (ES6+)",
    desc: "Developing dynamic, performant, and modern interactivity.",
    icon: Terminal,
    span: "col-span-1",
    gradient: "from-yellow-500 to-amber-500",
    glowColor: "rgba(245, 158, 11, 0.3)",
    borderHover: "hover:border-amber-500/30",
    iconBg: "bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 group-hover:text-amber-300",
  },
  {
    title: "Tailwind CSS",
    desc: "Building clean, ultra-responsive modern styles efficiently.",
    icon: Palette,
    span: "col-span-1",
    gradient: "from-sky-400 to-teal-400",
    glowColor: "rgba(56, 189, 248, 0.3)",
    borderHover: "hover:border-sky-400/30",
    iconBg: "bg-sky-400/10 text-sky-400 group-hover:bg-sky-400/20 group-hover:text-sky-300",
  },
  {
    title: "Performance Optimization",
    desc: "Optimizing websites for perfect Core Web Vitals and speed.",
    icon: Gauge,
    span: "col-span-1",
    gradient: "from-emerald-500 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.3)",
    borderHover: "hover:border-emerald-500/30",
    iconBg:
      "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:text-emerald-300",
  },
  {
    title: "UI/UX Design",
    desc: "Designing intuitive, user-focused visual layouts that guide and convert visitors into customers.",
    icon: Paintbrush,
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
    badge: "Design",
    gradient: "from-rose-500 via-pink-500 to-orange-500",
    glowColor: "rgba(244, 63, 94, 0.4)",
    borderHover: "hover:border-rose-500/30",
    iconBg: "bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20 group-hover:text-rose-300",
    badgeStyle: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  },
  {
    title: "Responsive Web Design",
    desc: "Ensuring perfect, fluid user experiences across ultra-wide monitors, tablets, and mobile devices.",
    icon: Smartphone,
    span: "col-span-1 sm:col-span-2 lg:col-span-2",
    badge: "Usability",
    gradient: "from-purple-500 via-fuchsia-500 to-pink-500",
    glowColor: "rgba(168, 85, 247, 0.4)",
    borderHover: "hover:border-purple-500/30",
    iconBg:
      "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 group-hover:text-purple-300",
    badgeStyle: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  {
    title: "SEO Optimization",
    desc: "Building structured websites optimized for maximum search visibility.",
    icon: LineChart,
    span: "col-span-1",
    gradient: "from-green-500 to-emerald-600",
    glowColor: "rgba(34, 197, 94, 0.3)",
    borderHover: "hover:border-green-500/30",
    iconBg: "bg-green-500/10 text-green-400 group-hover:bg-green-500/20 group-hover:text-green-300",
  },
  {
    title: "Cloudflare Workers",
    desc: "Deploying secure, highly scalable, global edge applications.",
    icon: Globe,
    span: "col-span-1",
    gradient: "from-orange-500 to-amber-600",
    glowColor: "rgba(249, 115, 22, 0.3)",
    borderHover: "hover:border-orange-500/30",
    iconBg:
      "bg-orange-500/10 text-orange-400 group-hover:bg-orange-500/20 group-hover:text-orange-300",
  },
  {
    title: "Modern Web Animations",
    desc: "Creating elegant, fluid interface transitions using premium performant tools.",
    icon: Sparkles,
    span: "col-span-1",
    gradient: "from-fuchsia-500 to-violet-600",
    glowColor: "rgba(217, 70, 239, 0.3)",
    borderHover: "hover:border-fuchsia-500/30",
    iconBg:
      "bg-fuchsia-500/10 text-fuchsia-400 group-hover:bg-fuchsia-500/20 group-hover:text-fuchsia-300",
  },
  {
    title: "Accessibility",
    desc: "Building highly inclusive websites usable by everyone with clean semantic markup.",
    icon: Accessibility,
    span: "col-span-1",
    gradient: "from-teal-400 to-emerald-500",
    glowColor: "rgba(20, 184, 166, 0.3)",
    borderHover: "hover:border-teal-500/30",
    iconBg: "bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 group-hover:text-teal-300",
  },
];

const skillsContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const skillCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14,
    },
  },
};

function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight">
          About <span className="text-display italic text-muted-foreground">Me</span>
        </h2>
        <div className="mt-10 md:mt-16 rounded-3xl border border-white/10 bg-card/40 p-6 md:p-8 lg:p-10">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Bio Column */}
            <div className="lg:col-span-7">
              <h3 className="text-2xl md:text-3xl font-medium">
                Building websites that help businesses grow
              </h3>
              <div className="mt-4 h-px w-full bg-white/10" />
              <div className="mt-6 rounded-2xl border border-white/10 bg-card/50 p-6 space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed">
                <p>
                  I'm <strong className="text-foreground font-medium">Mihreteab Melese</strong>, the
                  founder of{" "}
                  <strong className="text-foreground font-medium">Horizon Web Development</strong>{" "}
                  and a passionate Web Designer & Front-End Developer dedicated to creating modern,
                  high-performance websites that leave lasting impressions.
                </p>
                <p>
                  I believe a website should do more than look beautiful—it should build trust,
                  communicate a brand's value, and turn visitors into customers. Every project I
                  create combines clean design, responsive development, fast performance, and an
                  intuitive user experience.
                </p>
                <p>
                  From business websites and landing pages to complete company websites, I focus on
                  delivering solutions that are visually polished, mobile-friendly, SEO-optimized,
                  and built with modern web technologies. My goal is to help businesses establish a
                  strong online presence and grow with confidence.
                </p>
              </div>
            </div>

            {/* Right Highlights Column */}
            <div className="lg:col-span-5 lg:pl-4">
              <h4 className="text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-widest">
                Core Philosophy
              </h4>
              <ul className="space-y-4 text-sm md:text-base">
                {[
                  [
                    Paintbrush,
                    <div key="1">
                      <strong className="text-foreground font-medium block">
                        Clean Design & Attention to Detail
                      </strong>
                      <span className="text-muted-foreground">
                        Every pixel is intentionally placed for a professional aesthetic.
                      </span>
                    </div>,
                  ],
                  [
                    Zap,
                    <div key="2">
                      <strong className="text-foreground font-medium block">
                        Fast & Responsive Development
                      </strong>
                      <span className="text-muted-foreground">
                        Flawless performance across desktop, tablet, and mobile devices.
                      </span>
                    </div>,
                  ],
                  [
                    Target,
                    <div key="3">
                      <strong className="text-foreground font-medium block">
                        Helping Businesses Grow Online
                      </strong>
                      <span className="text-muted-foreground">
                        Websites built not just to look good, but to convert visitors into
                        customers.
                      </span>
                    </div>,
                  ],
                ].map(([Icon, txt], i) => {
                  const I = Icon as typeof Zap;
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-secondary/50 text-accent">
                        <I className="h-4 w-4" />
                      </span>
                      <div className="pt-1.5 leading-relaxed">{txt as React.ReactNode}</div>
                    </li>
                  );
                })}
              </ul>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:-translate-y-px transition-transform"
              >
                Learn More <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="my-16 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Premium Grid of Skill Cards */}
          <div>
            <h4 className="text-center text-sm font-semibold text-muted-foreground mb-10 uppercase tracking-widest">
              Technical Expertise & Specialized Skills
            </h4>
            <motion.div
              variants={skillsContainerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            >
              {skills.map((skill) => {
                const IconComp = skill.icon;
                return (
                  <motion.div
                    key={skill.title}
                    variants={skillCardVariants}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      transition: { type: "spring", stiffness: 400, damping: 25 },
                    }}
                    className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-950/40 p-6 md:p-8 transition-all hover:border-white/15 hover:bg-neutral-900/40 shadow-xl ${skill.span || ""}`}
                    style={{
                      boxShadow: "0 4px 30px rgba(0, 0, 0, 0.4)",
                    }}
                  >
                    {/* Soft ambient glow overlay on hover */}
                    <div
                      className={`absolute -inset-1 bg-gradient-to-br ${skill.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl blur-xl -z-10`}
                    />
                    {/* Inner color overlay on hover */}
                    <div
                      className={`absolute -inset-px bg-gradient-to-r ${skill.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-2xl -z-10`}
                    />
                    {/* Top edge subtle accent line */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${skill.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    <div className="relative z-10 flex flex-col h-full justify-between items-start text-left">
                      <div>
                        {/* Card Header (Icon & Optional Badge) */}
                        <div className="flex items-center justify-between w-full mb-6">
                          <div
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${skill.iconBg}`}
                          >
                            <IconComp className="h-5 w-5" />
                          </div>
                          {skill.badge && (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase border ${skill.badgeStyle}`}
                            >
                              {skill.badge}
                            </span>
                          )}
                        </div>

                        {/* Skill Title with dynamic gradient on hover */}
                        <h5
                          className={`text-lg font-bold text-white mb-2 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:${skill.gradient} group-hover:bg-clip-text group-hover:text-transparent`}
                        >
                          {skill.title}
                        </h5>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mt-1">
                        {skill.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Discovery & Planning",
      desc: "Every successful website starts with understanding the business. I learn about the client's goals, target audience, brand identity, and project requirements to create a clear strategy before development begins.",
      visual: (
        <div className="rounded-xl border border-white/10 bg-secondary/40 p-4 aspect-[4/3] flex flex-col gap-2">
          <div className="rounded-md bg-primary/10 border border-primary/20 h-6 w-3/4" />
          <div className="rounded-md bg-white/5 h-4 w-1/2" />
          <div className="rounded-md bg-white/5 h-4 w-2/3" />
          <div className="mt-auto flex gap-2">
            <div className="h-2 flex-1 rounded-full bg-accent/60" />
            <div className="h-2 flex-1 rounded-full bg-white/10" />
            <div className="h-2 flex-1 rounded-full bg-white/10" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
            <span>Discovery & Planning</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> Day 1
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "Design & Development",
      desc: "I design and build a modern, responsive, and high-performance website that reflects the client's brand while providing an exceptional user experience across all devices.",
      visual: (
        <div className="rounded-xl border border-white/10 bg-secondary/40 aspect-[4/3] overflow-hidden">
          <div className="flex gap-1.5 border-b border-white/10 p-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="p-4 space-y-2">
            <div className="h-3 w-2/3 rounded bg-white/10" />
            <div className="h-3 w-1/2 rounded bg-white/10" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-10 rounded bg-white/5" />
              <div className="h-10 rounded bg-white/5" />
              <div className="h-10 rounded bg-accent/30" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Testing & Launch",
      desc: "Before launch, I thoroughly test the website for speed, responsiveness, SEO, accessibility, and cross-browser compatibility. Once everything is polished and optimized, the website is deployed with ongoing support available when needed.",
      visual: (
        <div className="rounded-xl border border-white/10 bg-secondary/40 p-4 aspect-[4/3] space-y-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">PROJECTS</span>
            <span className="text-accent">100%</span>
          </div>
          <div className="rounded-lg border border-white/10 p-3 space-y-2 text-[11px]">
            <div className="text-muted-foreground">METRICS</div>
            <div className="flex justify-between">
              <span>Performance Score</span>
              <span className="text-accent">98%</span>
            </div>
            <div className="flex justify-between">
              <span>Mobile Responsive</span>
              <span className="text-accent">100%</span>
            </div>
            <div className="flex justify-between">
              <span>Client Satisfaction</span>
              <span className="text-accent">★★★★★</span>
            </div>
          </div>
          <div className="flex items-end gap-1 h-8">
            {[3, 5, 4, 7, 6, 8, 5, 9, 7, 10].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-accent/70"
                style={{ height: `${h * 10}%` }}
              />
            ))}
          </div>
        </div>
      ),
    },
  ];
  return (
    <section id="process" className="py-16 md:py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight">
          My Process
        </h2>
        <div className="mt-10 md:mt-24 grid gap-6 md:grid-cols-3 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-[110px] left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />

          {steps.map((s, idx) => (
            <div key={s.title} className="group relative z-10 flex flex-col pt-6 md:pt-0">
              {/* Step Number Indicator */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 md:translate-y-0 md:-top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full border-[4px] border-background bg-card text-lg font-bold text-muted-foreground shadow-xl transition-all duration-500 group-hover:border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                {idx + 1}
              </div>

              <div className="flex-1 rounded-3xl border border-white/10 bg-card/40 p-6 md:p-8 pt-10 md:pt-14 transition-all duration-500 hover:bg-card/80 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
                <div className="relative overflow-hidden rounded-xl border border-white/5 bg-background shadow-inner mb-6 md:mb-8 group-hover:border-white/10 transition-colors">
                  {s.visual}
                  {/* Subtle glass overlay on visual */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-overlay" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3">{s.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = "mailto:e.mihreteabmelese@gmail.com";
    } else {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=e.mihreteabmelese@gmail.com",
        "_blank",
      );
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 px-4 md:px-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-6xl grid gap-12 md:gap-16 lg:grid-cols-2 relative z-10">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] md:leading-[1.05]">
            Let's Build Something Exceptional Together
          </h2>
          <div className="mt-6 md:mt-8 space-y-4 text-base md:text-lg text-muted-foreground max-w-xl leading-[1.7]">
            <p>
              Whether you're launching a new business, refreshing your online presence, or creating
              something completely new, I'm here to help bring your vision to life.
            </p>
            <p>
              Together, we'll build a{" "}
              <span className="text-accent font-medium">modern, high-performance website</span> that
              earns trust, attracts customers, and helps your business grow.
            </p>
          </div>

          <div className="mt-10 md:mt-12 space-y-6">
            <div className="flex items-center gap-5 group p-2 rounded-2xl transition-all hover:bg-white/[0.02]">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-secondary/50 text-muted-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-110">
                <Smartphone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm md:text-base text-muted-foreground mb-1 font-medium tracking-wide uppercase">
                  Phone & WhatsApp
                </p>
                <a
                  href="tel:0940214828"
                  className="text-lg md:text-xl font-medium hover:text-accent transition-colors"
                >
                  0940214828
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5 group p-2 rounded-2xl transition-all hover:bg-white/[0.02]">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-secondary/50 text-muted-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-110">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm md:text-base text-muted-foreground mb-1 font-medium tracking-wide uppercase">
                  Email
                </p>
                <a
                  href="mailto:e.mihreteabmelese@gmail.com"
                  onClick={handleEmailClick}
                  className="text-lg md:text-xl font-medium hover:text-accent transition-colors break-all"
                >
                  e.mihreteabmelese@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5 group p-2 rounded-2xl transition-all hover:bg-white/[0.02]">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-secondary/50 text-muted-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-110">
                <Send className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm md:text-base text-muted-foreground mb-1 font-medium tracking-wide uppercase">
                  Telegram
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="https://t.me/Mihreteabmelese"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg md:text-xl font-medium hover:text-accent transition-colors flex items-center gap-2"
                  >
                    <span>@Mihreteabmelese</span>
                    <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 font-mono scale-90 font-medium">
                      Personal
                    </span>
                  </a>
                  <a
                    href="https://t.me/Horizon_web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg md:text-xl font-medium hover:text-accent transition-colors flex items-center gap-2"
                  >
                    <span>@Horizon_web</span>
                    <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary font-mono scale-90 font-medium animate-pulse">
                      Agency
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5 group p-2 rounded-2xl transition-all hover:bg-white/[0.02]">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-secondary/50 text-muted-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:scale-110">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm md:text-base text-muted-foreground mb-1 font-medium tracking-wide uppercase">
                  Location
                </p>
                <p className="text-lg md:text-xl font-medium">Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-start animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 fill-mode-both">
          <div className="rounded-3xl border border-white/10 bg-card/40 p-6 md:p-8 lg:p-10 relative overflow-hidden group flex flex-col shadow-2xl">
            {/* Animated Gradient Border & Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />
            <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 -z-10" />

            <div className="relative z-10 flex flex-col items-start w-full">
              <h3 className="text-2xl md:text-3xl font-medium mb-3">Ready to start?</h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md mb-8">
                Let's turn your idea into a fast, modern website that grows your business.
              </p>

              <div className="flex flex-col gap-4 w-full">
                <a
                  href="https://horizonweb.horizonweb.workers.dev/#start-project"
                  className="group/btn relative inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 md:px-8 md:py-4 text-[15px] md:text-base font-semibold overflow-hidden transition-all hover:scale-[1.02] text-center w-full"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Your Project{" "}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-white/20 to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                </a>

                <a
                  href="https://horizonweb.horizonweb.workers.dev/"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-secondary/50 px-6 py-4 md:px-8 md:py-4 text-[15px] md:text-base font-semibold backdrop-blur-sm transition-all hover:bg-secondary hover:scale-[1.02] text-center w-full"
                >
                  Visit Horizon Web Development <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>

              <div className="mt-8 md:mt-10 flex gap-3 md:gap-4 w-full justify-center flex-wrap">
                {[
                  { icon: MessageCircle, href: "https://wa.me/251940214828", label: "WhatsApp" },
                  {
                    icon: Send,
                    href: "https://t.me/Mihreteabmelese",
                    label: "Telegram (Personal)",
                  },
                  { icon: Send, href: "https://t.me/Horizon_web", label: "Telegram (Agency)" },
                  {
                    icon: Mail,
                    href: "mailto:e.mihreteabmelese@gmail.com",
                    label: "Email",
                    isEmail: true,
                  },
                  { icon: Github, href: "https://github.com/", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    onClick={social.isEmail ? handleEmailClick : undefined}
                    target={social.isEmail ? undefined : "_blank"}
                    rel={social.isEmail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="grid h-12 w-12 md:h-14 md:w-14 place-items-center rounded-full border border-white/10 bg-secondary/50 text-muted-foreground transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-110 hover:-translate-y-1 hover:border-primary"
                  >
                    <social.icon className="h-5 w-5 md:h-6 md:w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-16 text-center md:text-left">
            <h4 className="text-[13px] md:text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-widest">
              Navigation
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 md:gap-y-5 text-[15px] md:text-base">
              {[
                { label: "Home", href: "#" },
                { label: "Services", href: "#services" },
                { label: "Work", href: "#work" },
                { label: "Process", href: "#process" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-muted-foreground hover:text-foreground transition-all inline-block hover:translate-x-1 duration-200"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-16 md:mt-24 pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] md:text-sm text-muted-foreground relative z-10">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">
            HW
          </span>
          © 2026 Horizon Web Development. All Rights Reserved.
        </div>
        <span className="text-center md:text-left">
          Designed & Developed by{" "}
          <strong className="text-foreground font-medium">Mihreteab Melese</strong>
        </span>
      </div>
    </section>
  );
}

function BackToTop() {
  return (
    <a
      href="#"
      className="fixed bottom-6 right-6 z-40 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-secondary hover:bg-secondary/70"
    >
      <ArrowUp className="h-4 w-4" />
    </a>
  );
}

import { PortfolioPDF } from "../components/PortfolioPDF";

function Index() {
  return (
    <div
      className="bg-page min-h-screen relative overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Nav />
      <AvailableBadge />
      <main>
        <Hero />
        <DevVisualization />
        <Services />
        <PortfolioPDF />
        <Work />
        <About />
        <Process />
        <Contact />
      </main>
      <BackToTop />
    </div>
  );
}
