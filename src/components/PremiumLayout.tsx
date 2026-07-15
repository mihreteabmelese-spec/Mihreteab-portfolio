import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function PremiumLayout() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const shouldHover = !!(
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      );

      setIsHovering((prev) => (prev !== shouldHover ? shouldHover : prev));
    };

    const handleScroll = () => {
      const shouldShow = window.scrollY > 500;
      setShowBackToTop((prev) => (prev !== shouldShow ? shouldShow : prev));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-primary to-accent z-[100]"
        style={{ scaleX }}
      />

      {/* Custom Cursor (hidden on mobile, usually you check via CSS media queries, but here we can just render it and use tailwind to hide on touch devices) */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center rounded-full border border-primary/50 mix-blend-difference"
        animate={{
          x: mousePosition.x - (isHovering ? 24 : 16),
          y: mousePosition.y - (isHovering ? 24 : 16),
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          backgroundColor: isHovering ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.1,
        }}
      />

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:block h-2 w-2 rounded-full bg-primary mix-blend-difference"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          mass: 0.1,
        }}
      />

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 20,
          scale: showBackToTop ? 1 : 0.8,
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/80 backdrop-blur-md border border-white/10 text-white shadow-xl hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all pointer-events-auto"
        style={{ pointerEvents: showBackToTop ? "auto" : "none" }}
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </>
  );
}
