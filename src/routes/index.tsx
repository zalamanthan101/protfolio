import { createFileRoute } from "@tanstack/react-router";
import { createPortal } from "react-dom";
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ArrowRight,
  Download,
  ArrowDown,
  MapPin,
  ShieldCheck,
  Phone,
  GraduationCap,
  Award,
  Terminal,
  Copy,
  Check,
  GitBranch,
  FileCode,
  Layers,
  Cpu,
  CheckCircle2,
  Shield,
  Radio,
  Zap,
  Activity,
  Crosshair,
  Search,
  Network,
  Smartphone,
  Server,
  Play,
  Flame,
  Sparkles,
  RefreshCw,
  Globe,
  Key,
  ShieldAlert,
  Bot,
  Heart,
  Smile,
  Eye,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Briefcase,
  Trophy,
  BookOpen,
  Database,
  Code2,
  Menu,
  Calendar,
  Monitor,
  Folder,
  User,
  Brain,
  Languages,
  BarChart2,
  FileText,
  Medal,
} from "lucide-react";
import portrait from "@/assets/manthan.jpeg";
import coderPortrait from "@/assets/coder-portrait.jpg";
import socWorkstation from "@/assets/soc-workstation.jpg";
import stackBackdrop from "@/assets/stack-backdrop.jpg";
import esecCampus from "@/assets/esec-campus.jpg";
import schoolBooks from "@/assets/school-books.jpg";
import TechText from "@/components/TechText";
import SplitFlapText from "@/components/SplitFlapText";
import GlowCursor from "@/components/GlowCursor";
import TargetCursor from "@/components/TargetCursor";
import AccordionGallery from "@/components/AccordionGallery";
import SpecularButton from "@/components/SpecularButton";
import StarBorder from "@/components/StarBorder";
import GradientASCII from "@/components/GradientASCII";
import { useTheme, type Accent } from "@/lib/theme";
export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Manthan Makwana — AI Developer | MSc.IT Student" },
      {
        name: "description",
        content:
          "Manthan Makwana — Passionate AI Developer and Final Year MSc.IT student focused on multi-model AI systems, RAG pipelines, and intelligent agents using Python, FastAPI, and leading LLM APIs.",
      },
      { property: "og:title", content: "Manthan Makwana — AI Developer & Multi-Agent Systems" },
      {
        property: "og:description",
        content:
          "Multi-model AI coding assistants, multi-agent resume analyzers, full-stack AI builders, and AI research by Manthan Makwana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: portrait },
      { rel: "preload", as: "image", href: coderPortrait },
    ],
  }),
});

/* -------------------- REAL DATA -------------------- */

const CONTACT = {
  name: "Manthan Makwana",
  headline: "AI Developer | Final Year MSc.IT Student",
  email: "makwanamanthan616@gmail.com",
  gmail:
    "https://mail.google.com/mail/?view=cm&fs=1&to=makwanamanthan616@gmail.com",
  phone: "+91 8238231604",
  whatsapp: "https://wa.me/918238231604",
  github: "https://github.com/zalamanthan101",
  linkedin: "https://www.linkedin.com/in/manthan-makwana-73889a364/",
  portfolio: "https://github.com/zalamanthan101",
  location: "Ahmedabad, Gujarat",
  resume: "/Manthan_Makwana_Resume.pdf",
};

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

const NAV_IDS = NAV_LINKS.map((l) => l.id);

/* -------------------- NAV -------------------- */

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] || "home");
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    let raf = 0;
    const updateActive = () => {
      raf = 0;
      let next = ids[0] || "home";
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        next = ids[ids.length - 1] || "contact";
      } else {
        const threshold = Math.min(220, window.innerHeight * 0.35);
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= threshold) {
            next = id;
          }
        }
      }
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const scheduleUpdate = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [ids]);

  return active;
}

function Header() {
  const active = useActiveSection(NAV_IDS);
  const { accent, setAccent } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const nextAccent: Accent =
    accent === "green" ? "purple" : accent === "purple" ? "blue" : "green";

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-background/85 border-b border-border/80 shadow-lg"
            : "bg-gradient-to-b from-background/80 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-3.5 md:px-10">
          <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setAccent(nextAccent)}
              aria-label={`Switch theme color (current: ${accent}, next: ${nextAccent})`}
              title={`Theme: ${accent.toUpperCase()} — click to switch`}
              className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md border font-display text-sm font-bold tracking-tight transition-all hover:scale-105 cursor-pointer"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
                boxShadow: "0 0 14px -5px var(--accent)",
              }}
            >
              MM
            </button>
            <a
              href="#home"
              className="hidden font-display text-sm font-medium tracking-[0.22em] sm:block whitespace-nowrap transition-colors hover:text-accent"
            >
              MANTHAN MAKWANA
            </a>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex 2xl:gap-2"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="nav-glitch-link group relative whitespace-nowrap px-2.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground 2xl:px-3 2xl:text-[11px] 2xl:tracking-[0.16em]"
              >
                <span
                  data-text={l.label}
                  className={`nav-glitch ${active === l.id ? "text-foreground font-semibold" : ""}`}
                >
                  {l.label}
                </span>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Compact Nav Menu Button for < lg screens */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card/80 text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden cursor-pointer"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Responsive Dropdown Navigation Drawer (< lg) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[64px] z-40 border-b border-border bg-background/95 px-6 py-4 backdrop-blur-xl shadow-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
              {NAV_LINKS.map((l) => {
                const isActive = active === l.id;
                return (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "border-accent bg-accent/10 text-accent font-semibold"
                        : "border-border/80 bg-card/50 text-muted-foreground hover:border-accent/50 hover:text-foreground"
                    }`}
                  >
                    <span>{l.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: "var(--accent)" }}
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* -------------------- BACKGROUND -------------------- */

function CyberBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 400px at 80% 30%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 60%)",
        }}
      />
      <div className="noise-overlay" />
    </div>
  );
}

/* -------------------- SOCIAL RAIL -------------------- */

function SocialRail() {
  const items = [
    { icon: Github, href: CONTACT.github, label: "GitHub" },
    { icon: Linkedin, href: CONTACT.linkedin, label: "LinkedIn" },
    { icon: Mail, href: CONTACT.gmail, label: "Email" },
    { icon: Phone, href: CONTACT.whatsapp, label: "WhatsApp" },
  ];
  return (
    <div className="fixed left-3.5 xl:left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target="_blank"
          rel="noreferrer"
          aria-label={it.label}
          className="group rounded-lg p-2 text-muted-foreground transition-all hover:bg-accent/10 hover:text-accent hover:scale-110"
        >
          <it.icon size={18} strokeWidth={1.5} />
        </a>
      ))}
      <div className="mt-2 h-20 w-px bg-border" />
    </div>
  );
}

/* -------------------- 3D TILT WRAPPER -------------------- */

function Tilt3D({
  children,
  className,
  intensity = 10,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * intensity * 2);
        rx.set(-py * intensity * 2);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------- HERO -------------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { palette } = useTheme();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const opacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.15]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-20 max-w-full"
    >
      <CyberBackdrop />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.26]"
        style={{
          maskImage: "radial-gradient(ellipse 85% 80% at 55% 48%, #000 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 80% at 55% 48%, #000 35%, transparent 100%)",
        }}
      >
        <GradientASCII
          colors={["#030806", palette.base, palette.secondary, palette.hex]}
          shape="horizon"
          characters=" 01=+xX#@*"
          cellSize={18}
          density={0.62}
          glyphOpacity={0.58}
          gradientOpacity={0.28}
          glow={0.18}
          depthOfField={0.15}
          flicker={0.12}
          softness={0.55}
          scale={1.05}
          flow={0.45}
          speed={0.55}
          grain={0.04}
          mouseInteraction
          scrambleRadius={0.09}
          clickEffect="none"
          dpr={1}
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 pt-8 md:px-10 lg:pl-20 lg:pr-10 xl:pl-24 xl:pr-12 lg:grid-cols-[1.15fr_1fr] lg:pt-12 overflow-hidden"
      >
        <div className="flex flex-col justify-center min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            <span className="h-px w-10" style={{ background: "var(--accent)" }} />
            <span className="text-accent">I'm Manthan Makwana</span>
          </motion.div>

          <h1
            aria-label="AI Systems Developer. Researcher. Builder."
            className="w-full max-w-[680px] select-none"
          >
            <span className="sr-only">AI SYSTEMS DEVELOPER. RESEARCHER. BUILDER.</span>
            <div className="flex flex-col">
              <div className="h-[54px] sm:h-[68px] md:h-[78px] lg:h-[78px] xl:h-[92px]">
                <TechText
                  text="AI SYSTEMS"
                  referenceText="AI SYSTEMS"
                  fontFamily='"Space Grotesk", ui-sans-serif, system-ui, sans-serif'
                  fontWeight={700}
                  fontSize={106}
                  letterSpacing={-0.04}
                  align="left"
                  accentColor={palette.hex}
                  dashLength={4}
                  dashGap={2.5}
                  strokeWidth={1.6}
                  reveal="letter"
                  specks={12}
                  selection
                  labels
                  draggable
                  bounce={0.45}
                  sweep={false}
                  clickKick
                  intro="metrics"
                  introDuration={1.3}
                  className="text-foreground"
                />
              </div>
              <div className="-mt-1 h-[54px] sm:-mt-1.5 sm:h-[68px] md:h-[78px] lg:-mt-2 lg:h-[78px] xl:-mt-2.5 xl:h-[92px]">
                <TechText
                  text="DEVELOPER."
                  referenceText="AI SYSTEMS"
                  fontFamily='"Space Grotesk", ui-sans-serif, system-ui, sans-serif'
                  fontWeight={700}
                  fontSize={106}
                  letterSpacing={-0.04}
                  align="left"
                  accentColor={palette.hex}
                  dashLength={4}
                  dashGap={2.5}
                  strokeWidth={1.6}
                  reveal="letter"
                  specks={12}
                  selection
                  labels
                  draggable
                  bounce={0.45}
                  sweep={false}
                  clickKick
                  intro="metrics"
                  introDuration={1.45}
                  className="text-foreground"
                />
              </div>
              <div className="my-0.5 flex max-w-full items-center overflow-hidden pl-1 sm:my-1">
                <SplitFlapText
                  words={["RAG ARCHITECT.", "AGENT BUILDER.", "LLM ENGINEER.", "FASTAPI DEV.", "RESEARCHER.", "FULL-STACK AI"]}
                  padTo={15}
                  align="left"
                  fontSize="clamp(22px, 3.65vw, 52px)"
                  gap="0px"
                  tileRadius={0}
                  tileColor="transparent"
                  textColor="var(--accent)"
                  tileStyle="minimal"
                  flipDuration={0.09}
                  stagger={0.04}
                  flipsPerChar={6}
                  cycleDelay={2400}
                  charset="ABCDEFGHIJKLMNOPQRSTUVWXYZ./ -"
                  depth={0.35}
                  glare={0}
                  order="left"
                  intro
                />
              </div>
              <div className="-mt-1 h-[54px] sm:-mt-1.5 sm:h-[68px] md:h-[78px] lg:-mt-2 lg:h-[78px] xl:-mt-2.5 xl:h-[92px]">
                <TechText
                  text="BUILDER."
                  referenceText="AI SYSTEMS"
                  fontFamily='"Space Grotesk", ui-sans-serif, system-ui, sans-serif'
                  fontWeight={700}
                  fontSize={106}
                  letterSpacing={-0.04}
                  align="left"
                  accentColor={palette.hex}
                  dashLength={4}
                  dashGap={2.5}
                  strokeWidth={1.6}
                  reveal="letter"
                  specks={12}
                  selection
                  labels
                  draggable
                  bounce={0.45}
                  sweep={false}
                  clickKick
                  intro="metrics"
                  introDuration={1.75}
                  className="text-foreground"
                />
              </div>
            </div>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-8 flex flex-col gap-6"
          >
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Passionate AI Developer and Final Year MSc.IT student with hands-on experience building
              production-ready AI applications. Designing multi-model AI systems, RAG pipelines, and
              intelligent agents using Python, FastAPI, and leading LLM APIs.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <MagneticButton>
                <SpecularButton
                  href="#work"
                  size="sm"
                  radius={999}
                  tint={palette.hex}
                  tintOpacity={0.07}
                  blur={8}
                  textColor={palette.hex}
                  lineColor={palette.bright}
                  baseColor={palette.base}
                  intensity={1.15}
                  idleIntensity={0.45}
                  thickness={1.4}
                  glow={1.1}
                  autoAnimate
                  className="group !px-6 !py-3 font-mono !text-[11px] uppercase !tracking-[0.25em]"
                >
                  Explore My Work
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </SpecularButton>
              </MagneticButton>
              <a
                href={CONTACT.resume}
                download
                className="group inline-flex items-center gap-2 border-b pb-1 font-mono text-[11px] uppercase tracking-[0.25em] transition-colors hover:text-accent"
                style={{ borderColor: "var(--accent)" }}
              >
                Download CV
                <Download size={13} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="relative flex items-center justify-center" style={{ perspective: "1200px" }}>
          <PortraitFrame />
        </div>
      </motion.div>

      <div className="pointer-events-none select-none relative bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
}

function SplitLine({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden align-top">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

function PortraitFrame() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });

  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scanPhase, setScanPhase] = useState<"idle" | "enter" | "exit">("idle");
  const [scanRunId, setScanRunId] = useState(0);

  const lastPointerTypeRef = useRef<string>("mouse");
  const scanTimerRef = useRef<number | null>(null);

  const isHacker = isHovered || isTapped;

  // Preload both portrait states
  useEffect(() => {
    const preloadDefault = new Image();
    preloadDefault.src = portrait;
    const preloadCoder = new Image();
    preloadCoder.src = coderPortrait;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchMq = window.matchMedia("(hover: none), (pointer: coarse)");

    const updatePrefs = () => {
      setReducedMotion(motionMq.matches);
      setIsTouchDevice(touchMq.matches);
    };
    updatePrefs();

    const onFirstTouch = () => setIsTouchDevice(true);
    window.addEventListener("touchstart", onFirstTouch, { once: true, passive: true });
    motionMq.addEventListener("change", updatePrefs);
    touchMq.addEventListener("change", updatePrefs);
    return () => {
      window.removeEventListener("touchstart", onFirstTouch);
      motionMq.removeEventListener("change", updatePrefs);
      touchMq.removeEventListener("change", updatePrefs);
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    };
  }, []);

  const triggerScan = (direction: "enter" | "exit") => {
    if (reducedMotion) return;
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    setScanPhase(direction);
    setScanRunId((n) => n + 1);
    scanTimerRef.current = window.setTimeout(() => {
      setScanPhase("idle");
    }, 620);
  };

  const handleToggleTap = () => {
    const next = !isHacker;
    setIsTapped(next);
    setIsHovered(false);
    triggerScan(next ? "enter" : "exit");
  };

  return (
    <div
      className="relative aspect-[4/5] w-full max-w-[520px]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-pressed={isHacker}
        aria-label={
          isHacker
            ? "Showing AI coder mode portrait. Leave or tap to restore normal portrait."
            : "Manthan Makwana portrait. Hover or tap to transform into AI coder mode."
        }
        onPointerDown={(e) => {
          lastPointerTypeRef.current = e.pointerType;
          if (e.pointerType === "touch") setIsTouchDevice(true);
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") {
            setIsHovered(true);
            setIsTapped(false);
            triggerScan("enter");
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") {
            setIsHovered(false);
            setIsTapped(false);
            rx.set(0);
            ry.set(0);
            triggerScan("exit");
          }
        }}
        onMouseMove={(e) => {
          if (lastPointerTypeRef.current === "touch") return;
          const el = ref.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          ry.set(px * 14);
          rx.set(-py * 14);
        }}
        onClick={() => {
          if (lastPointerTypeRef.current === "touch" || isTouchDevice) {
            handleToggleTap();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleTap();
          }
        }}
        style={{
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bright)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
      {/* Radar rings — behind the portrait */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ transform: "translateZ(-40px)" }}
      >
        <div
          className="animate-radar-spin absolute h-[108%] w-[108%] rounded-full border transition-colors duration-500"
          style={{
            borderColor: isHacker
              ? "rgba(var(--accent-bright-rgb), 0.38)"
              : "color-mix(in oklab, var(--accent) 22%, transparent)",
          }}
        />
        <div
          className="absolute h-[86%] w-[86%] rounded-full border transition-colors duration-500"
          style={{
            borderColor: isHacker
              ? "rgba(var(--accent-bright-rgb), 0.48)"
              : "color-mix(in oklab, var(--accent) 30%, transparent)",
          }}
        />
      </div>

      {/* Framed portrait — clean editorial card, works in both modes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transform: "translateZ(60px)" }}
        className="relative h-full w-full overflow-hidden rounded-md"
      >
        {/* Accent halo — sits BEHIND the image, transitions to var(--accent-bright) cyber glow */}
        <div
          aria-hidden
          className="absolute -inset-8 -z-10 rounded-full blur-3xl transition-all duration-[600ms]"
          style={{
            opacity: isHacker ? 0.9 : 0.7,
            background: isHacker
              ? "radial-gradient(closest-side, rgba(var(--accent-bright-rgb), 0.42), transparent 75%)"
              : "radial-gradient(closest-side, color-mix(in oklab, var(--accent) 45%, transparent), transparent 75%)",
          }}
        />

        {/* Portrait card */}
        <div
          className="relative h-full w-full overflow-hidden rounded-md border transition-[border-color,box-shadow] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            borderColor: isHacker ? "rgba(var(--accent-bright-rgb), 0.7)" : "var(--hairline)",
            background: "#050706",
            boxShadow: isHacker
              ? "0 0 36px -6px rgba(var(--accent-bright-rgb), 0.45), inset 0 0 22px rgba(var(--accent-bright-rgb), 0.14)"
              : "none",
          }}
        >
          {/* Layer 1: Default Portrait */}
          <img
            src={portrait}
            alt="Manthan Makwana — AI Developer portrait"
            width={1024}
            height={1280}
            loading="eager"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]"
            style={{
              opacity: isHacker ? 0 : 1,
              transform: reducedMotion
                ? "scale(1)"
                : isHacker
                  ? "scale(1.025)"
                  : "scale(1)",
              filter: "contrast(1.05) saturate(0.9)",
            }}
          />

          {/* Layer 2: AI Coder Mode (switches to coder portrait on hover/tap + cyber scanlines & glitch slices) */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity]"
            style={{
              opacity: isHacker ? 1 : 0,
            }}
          >
            <img
              src={coderPortrait}
              alt="Manthan Makwana — AI Coder Mode"
              width={900}
              height={1200}
              loading="eager"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: reducedMotion
                  ? "scale(1)"
                  : isHacker
                    ? "scale(1.02)"
                    : "scale(1)",
              }}
            />

            {/* Subtle Scanlines & Digital Noise */}
            <div className="portrait-scanlines pointer-events-none absolute inset-0 opacity-55" />
            <div className="portrait-digital-noise pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

            {/* Restrained Horizontal Cyber Glitch Slices while hovering */}
            {!reducedMotion && isHacker && (
              <>
                <img
                  src={coderPortrait}
                  alt=""
                  draggable={false}
                  className="portrait-glitch-occasional pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen"
                  style={{ filter: "saturate(1.4) contrast(1.08)" }}
                />
                <div
                  aria-hidden
                  className="portrait-glitch-occasional pointer-events-none absolute inset-0"
                  style={{
                    animationDelay: "1.6s",
                    background:
                      "linear-gradient(90deg, rgba(var(--accent-bright-rgb),0.16), transparent 45%, rgba(var(--accent-bright-rgb),0.12))",
                  }}
                />
              </>
            )}

            {/* AI Coder Bottom HUD Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/85">
              <span>MM · 2026</span>
              <span className="text-accent">// AI CODER</span>
            </div>
          </div>

          {/* Initial / Exit Transition Glitch Slices */}
          {!reducedMotion && scanPhase !== "idle" && (
            <div
              key={`glitch-${scanRunId}`}
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            >
              <img
                src={scanPhase === "enter" ? coderPortrait : portrait}
                alt=""
                draggable={false}
                className="portrait-glitch-a absolute inset-0 h-full w-full object-cover mix-blend-screen"
                style={{ filter: "hue-rotate(-8deg) saturate(1.4)" }}
              />
              <div
                className="portrait-glitch-b absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(var(--accent-bright-rgb),0.2), transparent 40%, rgba(var(--accent-bright-rgb),0.14))",
                }}
              />
            </div>
          )}

          {/* var(--accent-bright) Scanning Laser Line during 600ms transition */}
          {!reducedMotion && scanPhase !== "idle" && (
            <div
              key={`scan-${scanRunId}`}
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 z-30 h-[2px] ${
                scanPhase === "enter" ? "portrait-scan-down" : "portrait-scan-up"
              }`}
              style={{
                background:
                  "linear-gradient(90deg, transparent 4%, var(--accent-bright) 25%, #ffffff 50%, var(--accent-bright) 75%, transparent 96%)",
                boxShadow:
                  "0 0 18px 3px rgba(var(--accent-bright-rgb), 0.85), 0 -18px 28px rgba(var(--accent-bright-rgb), 0.28)",
              }}
            />
          )}

          {/* Bottom gradient — fades out cleanly when hacker state is active */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 transition-opacity duration-[500ms]"
            style={{
              opacity: isHacker ? 0 : 1,
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--background) 92%, transparent), transparent)",
            }}
          />
          {/* Subtle accent tint */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-[500ms]"
            style={{
              opacity: isHacker ? 0.08 : 0.25,
              background:
                "linear-gradient(135deg, transparent 55%, color-mix(in oklab, var(--accent) 55%, transparent))",
              mixBlendMode: "screen",
            }}
          />
          {/* Base Caption — fades out when cyber HUD takes over */}
          <div
            className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/80 transition-opacity duration-[450ms]"
            style={{ opacity: isHacker ? 0 : 1 }}
          >
            <span>MM · 2026</span>
            <span className="text-accent">// ai developer</span>
          </div>

          {/* Unobtrusive Touch Indicator for Mobile / Coarse Pointers */}
          {isTouchDevice && (
            <span
              className="pointer-events-none absolute top-3 left-1/2 z-30 -translate-x-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors duration-300"
              style={{
                borderColor: isHacker
                  ? "rgba(var(--accent-bright-rgb), 0.6)"
                  : "rgba(255, 255, 255, 0.2)",
                background: "rgba(5, 8, 6, 0.72)",
                color: isHacker ? "var(--accent-bright)" : "rgba(255, 255, 255, 0.75)",
              }}
            >
              {isHacker ? "Tap · Restore" : "Tap · Coder Mode"}
            </span>
          )}
        </div>
      </motion.div>

      {/* Corner ticks — shift smoothly to var(--accent-bright) on hacker state */}
      {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((p) => (
        <span
          key={p}
          className={`pointer-events-none absolute ${p} h-4 w-4 transition-colors duration-[600ms]`}
          style={{
            borderColor: isHacker ? "var(--accent-bright)" : "var(--accent)",
            borderStyle: "solid",
            borderTopWidth: p.includes("top") ? 2 : 0,
            borderBottomWidth: p.includes("bottom") ? 2 : 0,
            borderLeftWidth: p.includes("left") ? 2 : 0,
            borderRightWidth: p.includes("right") ? 2 : 0,
            transform: "translateZ(80px)",
          }}
        />
      ))}
    </motion.div>
    </div>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translate(0,0)";
      }}
      className="inline-block transition-transform duration-300 ease-out"
    >
      {children}
    </div>
  );
}

/* -------------------- SECTION HEADER -------------------- */

const SECTION_META: Record<string, { subtitle: string; Icon: React.ComponentType<{ size?: number }> }> = {
  "03": { subtitle: "Languages · LLMs · AI Frameworks · Databases", Icon: Layers },
  "04": { subtitle: "Multi-Model Systems · AI Agents · Full-Stack", Icon: Code2 },
  "05": { subtitle: "Hackathons · Conferences · Milestones", Icon: Trophy },
  "07": { subtitle: "Academic & AI Engineering Milestones", Icon: GitBranch },
  "08": { subtitle: "Direct Channels · Collaboration", Icon: Mail },
};

function SectionLabel({ number, title }: { number: string; title: string }) {
  const meta = SECTION_META[number] ?? { subtitle: "Portfolio Section", Icon: Terminal };
  const Icon = meta.Icon;

  return (
    <div data-reveal className="mb-8 md:mb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className="grid h-9 w-9 place-items-center rounded-lg border shadow-[0_0_16px_-4px_color-mix(in_oklab,var(--accent)_45%,transparent)]"
            style={{
              borderColor: "color-mix(in oklab, var(--accent) 45%, transparent)",
              backgroundColor: "color-mix(in oklab, var(--accent) 12%, transparent)",
              color: "var(--accent)",
            }}
          >
            <Icon size={18} />
          </span>
          <span className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
            {number}
          </span>
          <div className="border-l border-border/80 pl-3.5">
            <h2 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-foreground sm:text-xl">
              {title}
            </h2>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              {meta.subtitle}
            </div>
          </div>
        </div>

        <div aria-hidden className="hidden items-center gap-1 sm:flex">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="h-3 w-1.5 -skew-x-12 rounded-[1px]"
              style={{ backgroundColor: "color-mix(in oklab, var(--accent) 80%, transparent)" }}
            />
          ))}
        </div>
      </div>
      <div
        className="mt-3 h-[1px] w-full"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in oklab, var(--accent) 85%, transparent) 0%, color-mix(in oklab, var(--accent) 30%, transparent) 45%, var(--border) 100%)",
        }}
      />
    </div>
  );
}

/* -------------------- SCROLL SECTION WRAPPER -------------------- */

function Scroll3DSection({
  children,
  id,
  className,
  backdrop,
  ariaLabelledby,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  disableOutro?: boolean;
  backdrop?: React.ReactNode;
  ariaLabelledby?: string;
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`relative scroll-mt-20 px-6 py-20 md:px-10 md:py-24 lg:pl-20 lg:pr-10 xl:pl-24 xl:pr-12 ${className ?? ""}`}
    >
      {backdrop}
      <motion.div
        initial={reduced ? false : { opacity: 0.9, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: reduced ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1600px]"
      >
        {children}
      </motion.div>
    </section>
  );
}

/* -------------------- ABOUT -------------------- */

function About() {
  const { palette } = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(sectionRef, { once: true });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const skillPillars = [
    { label: "AI & LLM Systems", Icon: Brain },
    { label: "RAG & Vector Pipelines", Icon: Database },
    { label: "Multi-Agent Workflows", Icon: Bot },
    { label: "FastAPI & Full-Stack", Icon: Code2 },
  ];

  const contactItems = [
    {
      label: CONTACT.location,
      title: "Location",
      Icon: MapPin,
      href: undefined as string | undefined,
      external: false,
    },
    {
      label: CONTACT.email,
      title: "Email",
      Icon: Mail,
      href: `mailto:${CONTACT.email}`,
      external: false,
    },
    {
      label: CONTACT.phone,
      title: "Phone",
      Icon: Phone,
      href: "tel:+918238231604",
      external: false,
    },
    {
      label: "github.com/zalamanthan101",
      title: "GitHub",
      Icon: Github,
      href: CONTACT.github,
      external: true,
    },
    {
      label: "linkedin.com/in/manthan-makwana-73889a364",
      title: "LinkedIn",
      Icon: Linkedin,
      href: CONTACT.linkedin,
      external: true,
    },
  ];

  const statsRow = [
    {
      label: "Integrated MSc. IT",
      value: "LJ University (2024–2027)",
      Icon: GraduationCap,
    },
    {
      label: "AI & Web Projects",
      value: "8+",
      Icon: Code2,
    },
    {
      label: "DA-IICT Hackathon",
      value: "Top 10",
      Icon: Trophy,
    },
    {
      label: "Research Paper",
      value: "1 (2026)",
      Icon: FileText,
    },
    {
      label: "Domain",
      value: "AI & LLMs",
      Icon: Brain,
    },
  ];

  return (
    <Scroll3DSection id="about" className="overflow-hidden bg-[#050807]">
      {/* Subtle Ambient Background & Grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div
        aria-hidden
        className="about-ambient-drift pointer-events-none absolute -top-20 left-1/3 h-80 w-96 rounded-full blur-[110px] opacity-20"
        style={{ background: "radial-gradient(closest-side, var(--accent-hex), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-80 rounded-full blur-[120px] opacity-15"
        style={{ background: "radial-gradient(closest-side, var(--accent-hex), transparent)" }}
      />

      <div ref={sectionRef} className="relative z-10">
        {/* Section Header: 01 ABOUT | // GET TO KNOW ME */}
        <div className="mb-10 md:mb-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-3.5">
              <span className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                01
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#F5F7F5] sm:text-sm">
                About
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#929A96]">
              // Get To Know Me
            </span>
          </div>
          <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-accent/80 via-accent/25 to-[#1c2620]" />
        </div>

        {/* Three-Part Cybersecurity Composition */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-7">
          {/* LEFT — Personal Introduction */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="relative lg:col-span-5"
          >
            {/* WHO AM I? angled badge */}
            <div className="mb-5 inline-flex items-center -skew-x-12 rounded-md border border-accent/45 bg-accent/10 px-3.5 py-1.5">
              <span className="skew-x-12 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                &gt; Who Am I?
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F7F5] sm:text-5xl xl:text-[54px]">
              I don&apos;t just prompt.
              <br />I engineer{" "}
              <span className="text-accent">intelligence.</span>
              <span
                aria-hidden
                className="about-cursor-blink ml-1 inline-block font-mono font-normal text-accent"
              >
                |
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#929A96] sm:text-[15.5px]">
              Passionate AI Developer and Final Year MSc.IT student at LJ University with hands-on
              experience building production-ready AI applications. Skilled in designing multi-model
              AI systems, vectorized RAG pipelines, and intelligent agents using Python, FastAPI,
              Flask, and leading LLM APIs including Claude, GPT-4, Groq LLaMA, and Google Gemini.
            </p>

            {/* Four Angled Skill Cards */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {skillPillars.map(({ label, Icon }) => (
                <div
                  key={label}
                  className="group relative rounded-xl border border-[#1d2d23] bg-[#09110d]/90 px-3 py-3.5 -skew-x-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/65 hover:bg-[#0d1912] hover:shadow-[0_10px_24px_-12px_rgba(var(--accent-rgb),0.45)]"
                >
                  <div className="flex flex-col items-center justify-center gap-2 text-center skew-x-6">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-105">
                      <Icon size={16} />
                    </span>
                    <span className="font-sans text-[11.5px] font-medium leading-tight text-[#F5F7F5]">
                      {label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CENTER — Cybersecurity Workstation Visual (Reusing socWorkstation asset) */}
          <div className="lg:col-span-3">
            <div
              className="group relative mx-auto h-[300px] w-full max-w-[380px] overflow-hidden rounded-2xl border border-accent/25 bg-[#040706] sm:h-[360px] lg:h-[420px] lg:max-w-none"
              style={{
                clipPath: "polygon(10% 0%, 100% 0%, 92% 100%, 0% 100%)",
              }}
            >
              <img
                src={socWorkstation}
                alt="AI developer workstation with multi-screen coding and telemetry monitors"
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
              />
              {/* Seamless vignette blend into #050807 */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(5,8,7,0.45) 0%, transparent 25%, transparent 68%, #050807 100%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(5,8,7,0.72) 0%, transparent 28%, transparent 75%, rgba(5,8,7,0.72) 100%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-6 left-2 w-[2px] rounded-full bg-gradient-to-b from-transparent via-accent/65 to-transparent"
              />
            </div>
          </div>

          {/* RIGHT — Modern Bento At A Glance Panel */}
          <motion.div
            initial={false}
            animate={{
              opacity: statsInView || reducedMotion ? 1 : 0.9,
              y: statsInView || reducedMotion ? 0 : 10,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <StarBorder
              as="div"
              card
              color={palette.hex}
              trailColor={palette.secondary}
              duration={5.2}
              thickness={1.2}
              radius={16}
              trailLength={0.32}
              stars={1}
              glow={0.65}
              hover="lap"
              clickPulse={false}
              backgroundColor="rgba(7, 13, 10, 0.95)"
              borderColor={`rgba(${palette.rgb}, 0.25)`}
              className="rounded-2xl shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors duration-300 hover:border-accent/45"
            >
              <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top subtle green highlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/75 to-transparent"
              />

              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-accent/15 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                    <BarChart2 size={14} />
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F7F5]">
                    At A Glance
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
                  Available
                </span>
              </div>

              {/* Featured Top Academic Banner */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-accent/20 bg-gradient-to-r from-[#0b1810] to-[#08100c] px-3.5 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <GraduationCap size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#929A96]">
                      {statsRow[0].label}
                    </div>
                    <div className="truncate font-display text-sm font-bold text-[#F5F7F5]">
                      {statsRow[0].value}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2x2 Bento Metric Grid */}
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {statsRow.slice(1).map((stat) => {
                  const Icon = stat.Icon;
                  return (
                    <div
                      key={stat.label}
                      className="group/stat rounded-xl border border-accent/15 bg-[#0a120d]/90 p-3 transition-all duration-200 hover:border-accent/45 hover:bg-[#0d1912]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0f1d14] text-accent transition-colors group-hover/stat:bg-accent/15">
                          <Icon size={14} />
                        </span>
                        <span
                          className={`min-w-0 truncate font-display font-bold text-[#F5F7F5] ${
                            stat.value.length > 6 ? "text-xs sm:text-sm" : "text-base sm:text-[17px]"
                          }`}
                        >
                          {stat.value}
                        </span>
                      </div>
                      <div className="mt-2 truncate font-mono text-[10px] uppercase tracking-wider text-[#929A96]">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Clean Single-Line Focus, Core Stack & Languages Rows */}
              <div className="mt-3 divide-y divide-[#15221a] rounded-xl border border-accent/15 bg-[#060c09]/90 px-3.5">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929A96]">
                    <Crosshair size={12} className="text-accent" />
                    <span>Focus</span>
                  </div>
                  <span className="whitespace-nowrap rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    AI &amp; Agentic Systems
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929A96]">
                    <Code2 size={12} className="text-accent" />
                    <span>Core Stack</span>
                  </div>
                  <span className="whitespace-nowrap rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    Python · FastAPI · LLMs
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929A96]">
                    <Languages size={12} className="text-accent" />
                    <span>Languages</span>
                  </div>
                  <span className="whitespace-nowrap rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                    Gujarati · Hindi · English
                  </span>
                </div>
              </div>
            </div>
            </StarBorder>
          </motion.div>
        </div>

        {/* Bottom Horizontal Strip — Identity & Contact */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-accent/30 bg-[#080f0b]/95 shadow-[0_0_32px_-16px_rgba(var(--accent-rgb),0.28)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-16 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-accent/65 to-transparent"
          />

          <div className="flex flex-col lg:flex-row lg:items-stretch">
            {/* Left IDENTITY & CONTACT Badge Block */}
            <div className="flex shrink-0 items-center gap-2.5 border-b border-[#19271e] bg-[#0b1610] px-5 py-3.5 lg:border-b-0 lg:border-r lg:px-5">
              <User size={15} className="shrink-0 text-accent" />
              <span className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F7F5]">
                Identity &amp; Contact
              </span>
            </div>

            {/* 5 Contact Links Strip */}
            <div className="grid min-w-0 flex-1 grid-cols-1 divide-y divide-[#141f18] sm:grid-cols-2 lg:grid-cols-[0.95fr_1.15fr_0.85fr_1fr_1.25fr] lg:divide-x lg:divide-y-0">
              {contactItems.map((item) => {
                const Icon = item.Icon;
                const inner = (
                  <>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#0e1812] text-accent transition-colors group-hover:bg-accent/15">
                        <Icon size={14} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#929A96]">
                          {item.title}
                        </div>
                        <div
                          title={item.label}
                          className="truncate font-sans text-xs font-medium text-[#F5F7F5] transition-colors group-hover:text-accent"
                        >
                          {item.label}
                        </div>
                      </div>
                    </div>
                    {item.external && (
                      <ArrowUpRight
                        size={13}
                        className="shrink-0 text-[#929A96] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    )}
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex min-w-0 items-center justify-between gap-2 overflow-hidden px-3.5 py-3.5 outline-none transition-colors hover:bg-accent/5 focus-visible:bg-accent/10"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="group flex min-w-0 items-center justify-between gap-2 overflow-hidden px-3.5 py-3.5 transition-colors hover:bg-accent/5"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- EDUCATION -------------------- */

function Education() {
  return (
    <Scroll3DSection id="education" className="overflow-hidden bg-[#050807]">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-25" />

      {/* Subtle bottom dotted cyber wave backdrop */}
      <svg
        aria-hidden
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-35"
      >
        <defs>
          <linearGradient id="eduWaveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent-hex)" stopOpacity="0.06" />
            <stop offset="50%" stopColor="var(--accent-hex)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--accent-hex)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          d="M0 150 C260 95, 480 185, 760 130 C1040 80, 1220 175, 1440 120"
          stroke="url(#eduWaveGrad)"
          strokeWidth="1.4"
          strokeDasharray="3 5"
        />
        <path
          d="M0 175 C300 125, 540 195, 820 145 C1090 100, 1260 190, 1440 145"
          stroke="url(#eduWaveGrad)"
          strokeWidth="1.2"
          strokeDasharray="2 6"
        />
      </svg>

      <div className="relative z-10">
        {/* Section Header: 02 | EDUCATION */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/45 bg-accent/10 text-accent shadow-[0_0_16px_-4px_rgba(var(--accent-rgb),0.45)]">
                <GraduationCap size={18} />
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                02
              </span>
              <div className="border-l border-[#1f3425] pl-3.5">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[#F5F7F5] sm:text-xl">
                  Education
                </h2>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929A96]">
                  Academic Background · Qualifications
                </div>
              </div>
            </div>

            <div aria-hidden className="hidden items-center gap-1 sm:flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="h-3 w-1.5 -skew-x-12 rounded-[1px] bg-accent/80" />
              ))}
            </div>
          </div>
          <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-accent/85 via-accent/35 to-[#18221b]" />
        </div>

        {/* Vertical Timeline + Stacked Horizontal Cards */}
        <div className="relative space-y-6">
          {/* Continuous Vertical Timeline Rail on Desktop */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[138px] top-16 bottom-16 hidden w-[1.5px] bg-gradient-to-b from-accent/85 via-accent/55 to-accent/20 lg:block"
          />

          {/* ROW 1 — UNIVERSITY */}
          <div className="relative flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            {/* Desktop Left Timeline Node */}
            <div className="hidden w-[166px] shrink-0 items-center lg:flex">
              <span className="rounded-full border border-accent/55 bg-[#08130c] px-3 py-1 font-mono text-[11px] font-medium text-[#D5DDD8] shadow-[0_0_16px_-6px_rgba(var(--accent-rgb),0.5)]">
                2024 – 2027
              </span>
              <div className="relative flex flex-1 items-center">
                <span className="timeline-node-pulse h-3.5 w-3.5 shrink-0 rounded-full border-2 border-accent bg-accent" />
                <span className="h-[1.5px] flex-1 bg-accent/65" />
              </div>
            </div>

            {/* University Card */}
            <div
              data-reveal="left"
              className="cyber-sheen group relative flex-1 overflow-hidden rounded-2xl border border-accent/55 bg-[#07100a]/95 shadow-[0_0_40px_-16px_rgba(var(--accent-rgb),0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/85"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-85"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-16 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-accent/75 to-transparent"
              />

              <div className="flex flex-col md:flex-row">
                {/* Text & Status Content */}
                <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/45 bg-accent/10 px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                        <GraduationCap size={13} />
                        <span>University</span>
                      </span>
                      <span className="rounded-full border border-[#223929] bg-[#08120c] px-2.5 py-0.5 font-mono text-[10px] text-[#D5DDD8] lg:hidden">
                        2024 – 2027
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#F5F7F5] sm:text-2xl">
                      MSc. IT (Integrated) — Information Technology
                    </h3>

                    <div className="mt-1.5 font-sans text-sm font-semibold text-accent">
                      LJ University
                    </div>

                    <div className="mt-2.5 flex items-center gap-1.5 font-sans text-xs text-[#929A96]">
                      <MapPin size={13} className="shrink-0 text-accent/85" />
                      <span>Ahmedabad, Gujarat</span>
                    </div>
                  </div>

                  {/* Year / Standing Block */}
                  <div className="flex shrink-0 flex-col items-start border-t border-[#18291d] pt-4 sm:items-center sm:border-l sm:border-t-0 sm:pl-6 sm:pr-2 sm:pt-0">
                    <GraduationCap size={18} className="text-accent" />
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929A96]">
                      Standing
                    </span>
                    <div className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-accent sm:text-3xl">
                      Final Year
                    </div>
                    <span className="mt-0.5 font-mono text-[10px] text-[#929A96]">
                      (2024 – 2027)
                    </span>
                  </div>
                </div>

                {/* Right Campus Facade Visual (~30%) */}
                <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#040906] md:h-auto md:w-[31%] md:[clip-path:polygon(11%_0%,100%_0%,100%_100%,0%_100%)]">
                  <img
                    src={esecCampus}
                    alt="University campus architecture"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, #07100a 0%, rgba(7,16,10,0.5) 28%, transparent 65%)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/10"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2 — HIGHER SECONDARY SCHOOLING */}
          <div className="relative flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            {/* Desktop Left Timeline Node */}
            <div className="hidden w-[166px] shrink-0 items-center lg:flex">
              <span className="rounded-full border border-accent/45 bg-[#08130c] px-3 py-1 font-mono text-[11px] font-medium text-[#D5DDD8] shadow-[0_0_16px_-6px_rgba(var(--accent-rgb),0.45)]">
                2023 – 2024
              </span>
              <div className="relative flex flex-1 items-center">
                <span className="timeline-node-pulse h-3.5 w-3.5 shrink-0 rounded-full border-2 border-accent bg-accent" />
                <span className="h-[1.5px] flex-1 bg-accent/55" />
              </div>
            </div>

            {/* Schooling Card */}
            <div
              data-reveal="right"
              style={{ ["--reveal-delay" as string]: "90ms" }}
              className="cyber-sheen group relative flex-1 overflow-hidden rounded-2xl border border-[#1f3426] bg-[#070d09]/95 shadow-[0_18px_48px_-22px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/45 to-transparent"
              />

              <div className="flex flex-col md:flex-row">
                <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                        <BookOpen size={13} />
                        <span>Higher Secondary</span>
                      </span>
                      <span className="rounded-full border border-[#223929] bg-[#08120c] px-2.5 py-0.5 font-mono text-[10px] text-[#D5DDD8] lg:hidden">
                        2023 – 2024
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#F5F7F5] sm:text-2xl">
                      Higher Secondary (12th Commerce)
                    </h3>

                    <div className="mt-1.5 font-sans text-sm font-medium text-accent">
                      Gujarat Board — Focus on Computer Science
                    </div>

                    <div className="mt-2.5 flex items-center gap-1.5 font-sans text-xs text-[#929A96]">
                      <MapPin size={13} className="shrink-0 text-accent/85" />
                      <span>Gujarat, India</span>
                    </div>
                  </div>
                </div>

                {/* Right Stacked Books Visual (~27%) */}
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#040906] md:h-auto md:w-[27%] md:[clip-path:polygon(13%_0%,100%_0%,100%_100%,0%_100%)]">
                  <img
                    src={schoolBooks}
                    alt="Stacked textbooks for higher secondary education"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, #070d09 0%, rgba(7,13,9,0.5) 28%, transparent 65%)",
                    }}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/10"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- WORK & PROJECT IMAGES SHOWCASE -------------------- */

type ProjectItem = {
  name: string;
  tag: string;
  category: string | string[];
  period: string;
  desc: string;
  stack: string[];
  image: string;
  statusBadge: string;
  highlights: string[];
  systemFile: string;
  href?: string;
  demoHref?: string;
  repoNote?: string;
};

const PROJECTS: ProjectItem[] = [
  {
    name: "StackMind (Manthan AI)",
    tag: "Multi-Model AI Coding Assistant",
    category: ["AI Agents", "Developer Tools"],
    period: "2025 — 2026",
    desc: "Built a production-ready coding assistant integrating 4 LLMs: Claude, GPT-4, Groq LLaMA, and Gemini. Designed an intelligent model router that automatically selects optimal endpoints based on task complexity, integrated a vectorized RAG pipeline to parse entire workspace codebases as context layers, and deployed as a custom VS Code extension.",
    stack: ["FastAPI", "Claude", "GPT-4", "Groq LLaMA", "Gemini", "RAG", "VS Code Extension"],
    image: "/projects/stackmind.jpg",
    statusBadge: "VS CODE EXTENSION",
    highlights: [
      "4-LLM Intelligent Model Router",
      "Vectorized Workspace RAG Pipeline",
      "Custom VS Code Extension Deployment",
    ],
    systemFile: "stackmind-router.py",
    href: "https://github.com/zalamanthan101/manthan_ai",
    demoHref: "https://manthan-ai-phi.vercel.app",
  },
  {
    name: "Sentinel AI",
    tag: "Multi-Agent Resume Analyzer",
    category: ["AI Agents", "Full-Stack AI"],
    period: "DA-IICT Hackathon",
    desc: "Achieved a Top 10 Finalist position at the national DA-IICT Hackathon (organized on Unstop). Engineered a 4-agent concurrent pipeline (Parser, Matcher, Normalizer, and Inquisitor) working in sync to conduct contextual matrix comparisons of resumes vs job descriptions, rendering match metrics and missing skills.",
    stack: ["Flask", "Multi-Agent", "Groq", "Python", "Concurrent Pipeline"],
    image: "/projects/sentinel.jpg",
    statusBadge: "TOP 10 FINALIST · DA-IICT",
    highlights: [
      "4-Agent Concurrent Pipeline",
      "Contextual Resume-JD Matrix",
      "Match Metrics & Missing Skills Engine",
    ],
    systemFile: "sentinel-agents.py",
    href: CONTACT.github,
  },
  {
    name: "AI Resume Generator",
    tag: "Full-Stack Resume Builder Platform",
    category: ["Full-Stack AI", "AI Agents"],
    period: "Full-Stack Platform",
    desc: "Built a full-stack resume platform with 9 live-preview templates, inline editing, and one-click PDF export via WeasyPrint. Integrated multi-provider AI (Groq, OpenAI, Gemini) for ATS-optimized summaries and bullets, smart PDF/DOCX/TXT resume import with regex fallback, email-OTP & Google OAuth login, and an admin panel with analytics.",
    stack: ["Flask", "WeasyPrint", "Groq", "OpenAI", "Gemini", "Google OAuth", "Email OTP"],
    image: "/projects/resume-builder.jpg",
    statusBadge: "9 TEMPLATES · FULL-STACK",
    highlights: [
      "9 Live-Preview Templates & PDF Export",
      "Multi-Provider AI ATS Optimization",
      "Smart Resume Import, OAuth & Admin Panel",
    ],
    systemFile: "resume-builder-app.py",
    href: "https://github.com/zalamanthan101/Ai-resume-generator",
  },
  {
    name: "AI Spider Drone (CDPR)",
    tag: "Real-Time Weed Eradication System",
    category: "Computer Vision",
    period: "Presented 2026",
    desc: "Designed an AI-powered Cable-Driven Parallel Robot (CDPR) Spider Drone for precision agriculture in wheat fields. Deployed Multiscale CNN + YOLOv7 tracking achieving 98.92% real-time weed recognition accuracy, paired with a fuzzy PID controller for high-voltage non-chemical weed eradication with zero residues.",
    stack: ["Multiscale CNN", "YOLOv7", "Computer Vision", "Fuzzy PID", "CDPR Robotics", "Python"],
    image: "/projects/spider-drone.jpg",
    statusBadge: "ICMOTARSS-2026 PAPER",
    highlights: [
      "98.92% Real-Time Weed Recognition",
      "Multiscale CNN + YOLOv7 Tracking",
      "Fuzzy PID Zero-Residue Eradication",
    ],
    systemFile: "spider-drone-vision.py",
    href: "#research",
  },
  {
    name: "AI Quiz Generator",
    tag: "Automated Assessment & Quiz Engine",
    category: ["AI Agents", "Full-Stack AI"],
    period: "2025",
    desc: "Automatically generates structured questions and interactive quizzes from any given text, notes, or topic using AI language models with a clean Flask-powered backend.",
    stack: ["Python", "Flask", "LLMs", "NLP"],
    image: "/projects/shield.jpg",
    statusBadge: "AI TOOL",
    highlights: [
      "Topic & Text-to-Quiz Generation",
      "Flask Backend Orchestration",
      "Structured Question Formatting",
    ],
    systemFile: "ai-quiz-generator.py",
    href: "https://github.com/zalamanthan101/qize",
  },
  {
    name: "Smart Bus Management System",
    tag: "AI/ML Public Transit Route Optimizer",
    category: ["Systems & Web", "AI Agents"],
    period: "2025",
    desc: "AI/ML-powered solution designed to optimize public transportation routing, scheduling, and real-time bus fleet management backed by Python and MySQL.",
    stack: ["Python", "AI/ML", "MySQL", "Route Optimization"],
    image: "/projects/pup.jpg",
    statusBadge: "AI + SYSTEMS",
    highlights: [
      "ML-Driven Route Optimization",
      "Real-Time Fleet Scheduling",
      "MySQL Transit Persistence",
    ],
    systemFile: "smart-bus-optimizer.py",
    href: "https://github.com/zalamanthan101/Smart-Bus-Management-System2",
  },
  {
    name: "Real-Life Location Tracker",
    tag: "Live Map Geolocation Web Platform",
    category: "Systems & Web",
    period: "2025",
    desc: "Web-based system for real-time location tracking with live interactive map integration, built using JavaScript, Maps API, and PHP.",
    stack: ["JavaScript", "Maps API", "PHP", "HTML/CSS"],
    image: "/projects/landguard.jpg",
    statusBadge: "LIVE MAPS",
    highlights: [
      "Real-Time Coordinate Streaming",
      "Interactive Maps API Integration",
      "Responsive Web Tracking UI",
    ],
    systemFile: "location-tracker.js",
    href: CONTACT.github,
  },
  {
    name: "School Management System",
    tag: "Institutional Database Management Suite",
    category: "Systems & Web",
    period: "2024 — 2025",
    desc: "Comprehensive database-driven application for institutional administration, student records, and academic workflows built using C++ and PL/SQL.",
    stack: ["C++", "PL/SQL", "Relational DB"],
    image: "/projects/fasa.jpg",
    statusBadge: "SYSTEMS BUILD",
    highlights: [
      "C++ Core Administration Engine",
      "PL/SQL Stored Procedures & Triggers",
      "Structured Student & Fee Records",
    ],
    systemFile: "school-mgmt-core.cpp",
    href: CONTACT.github,
  },
];

function ProjectLightboxModal({
  projectIndex,
  onClose,
  onSelectIndex,
}: {
  projectIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}) {
  useEffect(() => {
    if (projectIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelectIndex((projectIndex + 1) % PROJECTS.length);
      if (e.key === "ArrowLeft") onSelectIndex((projectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projectIndex, onClose, onSelectIndex]);

  if (projectIndex === null || typeof document === "undefined") return null;

  const p = PROJECTS[projectIndex];

  return createPortal(
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-background/90 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col max-h-[94vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Chrome Header */}
        <div className="flex items-center justify-between border-b border-border bg-background/85 px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-md">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="font-mono text-xs text-muted-foreground ml-2 hidden sm:inline">
              {p.systemFile}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
              0{projectIndex + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-surface-1 text-muted-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Modal Main Body */}
        <div className="grid grid-cols-1 overflow-y-auto lg:grid-cols-[1.55fr_1fr]">
          {/* Image Preview Side */}
          <div className="relative group/preview flex items-center justify-center bg-black/60 p-4 sm:p-6 md:p-8">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/60 shadow-2xl bg-black">
              <img
                src={p.image}
                alt={`${p.name} high-resolution interface preview`}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Prev / Next controls */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex((projectIndex - 1 + PROJECTS.length) % PROJECTS.length);
              }}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-border/80 bg-background/85 text-foreground backdrop-blur-md transition-all hover:scale-110 hover:border-accent hover:text-accent cursor-pointer shadow-lg"
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectIndex((projectIndex + 1) % PROJECTS.length);
              }}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full border border-border/80 bg-background/85 text-foreground backdrop-blur-md transition-all hover:scale-110 hover:border-accent hover:text-accent cursor-pointer shadow-lg"
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Info & Tech Stack Side */}
          <div className="flex flex-col justify-between p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-border bg-card">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  {p.statusBadge}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{p.period}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {p.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-accent uppercase tracking-wider">
                {p.tag}
              </p>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>

              {/* Architecture Highlights */}
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Key Architecture & Capabilities
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-1.5 rounded-lg border border-border bg-surface-1 px-3 py-1.5 font-mono text-xs"
                    >
                      <CheckCircle2 size={12} className="text-accent" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Technologies & Modules
                </span>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-border/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex items-center gap-3 border-t border-border/60 pt-6">
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-opacity hover:opacity-90"
                  style={{ background: "var(--accent)" }}
                >
                  <Github size={15} />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ProjectCard({
  p,
  i,
  onOpenLightbox,
}: {
  p: ProjectItem;
  i: number;
  onOpenLightbox: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 220, damping: 22 });
  const ry = useSpring(0, { stiffness: 220, damping: 22 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const rafRef = useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const r = el.getBoundingClientRect();
      const px = (clientX - r.left) / r.width - 0.5;
      const py = (clientY - r.top) / r.height - 0.5;
      ry.set(px * 8);
      rx.set(-py * 8);
      gx.set(((clientX - r.left) / r.width) * 100);
      gy.set(((clientY - r.top) / r.height) * 100);
    });
  };
  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const glow = useTransform(
    [gx, gy],
    ([x, y]) =>
      `radial-gradient(400px circle at ${x}% ${y}%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 60%)`,
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformStyle: "preserve-3d",
        transformPerspective: 1200,
      }}
      className="group relative flex flex-col justify-between overflow-hidden bg-background p-7 sm:p-10 transition-colors duration-500 hover:bg-[var(--surface-1)] border-b md:border-b-0"
    >
      {/* Pointer-tracking glow */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: glow as unknown as string }}
      />

      {/* Card Header */}
      <div className="relative flex items-start justify-between" style={{ transform: "translateZ(30px)" }}>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
            0{i + 1} — {p.tag}
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
              {p.period}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              {p.statusBadge}
            </span>
          </div>
        </div>
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open repository for ${p.name}`}
          className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-all duration-300 hover:border-accent hover:text-accent hover:scale-105"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>

      {/* Project Image Showcase Window */}
      <div
        className="relative mt-8 overflow-hidden rounded-xl border border-border/80 bg-background/90 shadow-lg transition-all duration-500 group-hover:border-accent/60"
        style={{ transform: "translateZ(40px)" }}
      >
        {/* Terminal Chrome Bar */}
        <div className="flex items-center justify-between border-b border-border/60 bg-muted/30 px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70 inline-block" />
            <span className="ml-2 font-mono text-[10px] text-muted-foreground truncate max-w-[180px]">
              {p.systemFile}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenLightbox}
            className="flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:bg-surface-2 hover:text-accent cursor-pointer"
          >
            <Maximize2 size={11} />
            <span className="hidden sm:inline">Inspect</span>
          </button>
        </div>

        {/* Screenshot Image Container */}
        <div
          role="button"
          tabIndex={0}
          onClick={onOpenLightbox}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpenLightbox();
          }}
          className="relative aspect-video w-full cursor-pointer overflow-hidden group/img focus:outline-none bg-black/40"
        >
          <img
            src={p.image}
            alt={`${p.name} interface screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
          />
          {/* Subtle gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 transition-opacity group-hover/img:opacity-30" />

          {/* Hover inspect badge */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/img:opacity-100 bg-background/40">
            <span
              className="flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-semibold shadow-xl backdrop-blur-md"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
                background: "color-mix(in oklab, var(--background) 85%, transparent)",
              }}
            >
              <Eye size={14} />
              <span>Inspect Interface Screenshot</span>
            </span>
          </div>
        </div>
      </div>

      {/* Highlights Bar */}
      <div
        className="relative mt-4 flex flex-wrap gap-1.5"
        style={{ transform: "translateZ(35px)" }}
      >
        {p.highlights.map((h) => (
          <span
            key={h}
            className="rounded border border-border/70 bg-surface-1/60 px-2 py-0.5 font-mono text-[9px] text-muted-foreground uppercase tracking-wider"
          >
            {h}
          </span>
        ))}
      </div>

      {/* Project Details */}
      <div
        className="relative mt-8 transition-transform duration-500 ease-out"
        style={{ transform: "translateZ(50px)" }}
      >
        <a
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className="group/title inline-flex items-center gap-3 transition-colors hover:text-accent"
        >
          <h3 className="font-display text-4xl font-bold leading-none tracking-tight md:text-5xl">
            {p.name}
          </h3>
          <ArrowUpRight
            size={22}
            className="text-muted-foreground opacity-0 transition-all duration-300 group-hover/title:opacity-100 group-hover/title:-translate-y-1 group-hover/title:translate-x-1 group-hover/title:text-accent"
          />
        </a>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base leading-relaxed">
          {p.desc}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <span
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 ease-out group-hover:w-full"
        style={{ background: "var(--accent)" }}
      />
    </motion.div>
  );
}

function Work() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [gallerySelected, setGallerySelected] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const categories = ["All", "AI Agents", "Full-Stack AI", "Computer Vision", "Systems & Web"];

  const displayedProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          Array.isArray(p.category)
            ? p.category.includes(activeFilter)
            : p.category === activeFilter,
        );

  const currentProject =
    displayedProjects[gallerySelected] || displayedProjects[0] || PROJECTS[0];
  const currentGlobalIndex = PROJECTS.findIndex(
    (p) => p.name === currentProject.name,
  );

  const selectSlide = (nextIdx: number) => {
    const total = displayedProjects.length;
    if (!total) return;
    const wrapped = ((nextIdx % total) + total) % total;
    if (wrapped === gallerySelected) return;
    setGallerySelected(wrapped);
  };

  return (
    <Scroll3DSection id="work">
      {/* Header with Title and Category Filter Chips */}
        <SectionLabel number="04" title="Projects" />
        <div className="mb-6 flex flex-wrap justify-end gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setGallerySelected(0);
              }}
              className={`cyber-btn rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeFilter === cat
                  ? "border-accent bg-accent/10 text-accent font-semibold"
                  : "border-border text-muted-foreground hover:border-border/80 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion Gallery + Selected Project Specs */}
        <div className="rounded-2xl border border-border bg-card overflow-hidden p-4 sm:p-6 md:p-7 shadow-2xl">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr] items-center">
            <AccordionGallery
              key={activeFilter}
              items={displayedProjects.map((p) => ({
                image: p.image,
                label: p.name,
                alt: `${p.name} interface`,
                badge: p.statusBadge,
              }))}
              activeIndex={gallerySelected}
              onActiveChange={selectSlide}
              accentColor="var(--accent)"
              overlayColor="#050807"
              textColor="#f5f7f5"
              height={340}
              gap={8}
              radius={12}
              expandRatio={0.56}
              parallax={0.4}
              tilt={6}
              trigger="hover"
              grayscale
            />

            {/* Selected Project Specs */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFilter}-${currentProject.name}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-accent uppercase tracking-widest">
                      0{currentGlobalIndex + 1} — {currentProject.tag}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider bg-background/80"
                        style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                        {currentProject.statusBadge}
                      </span>
                      {displayedProjects.length > 1 && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => selectSlide(gallerySelected - 1)}
                            aria-label="Previous project slide"
                            className="grid h-6 w-6 place-items-center rounded-md border border-border bg-background/70 text-muted-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
                          >
                            <ChevronLeft size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => selectSlide(gallerySelected + 1)}
                            aria-label="Next project slide"
                            className="grid h-6 w-6 place-items-center rounded-md border border-border bg-background/70 text-muted-foreground transition-colors hover:border-accent hover:text-accent cursor-pointer"
                          >
                            <ChevronRight size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
                    {currentProject.name}
                  </h3>
                  <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed sm:text-sm">
                    {currentProject.desc}
                  </p>

                  <div className="mt-4">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground">
                      Architecture &amp; Capabilities
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {currentProject.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-center gap-1.5 rounded-md border border-border bg-surface-1 px-2.5 py-1 font-mono text-[11px]"
                        >
                          <CheckCircle2 size={11} className="text-accent" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {currentProject.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {(currentProject.href || currentProject.demoHref) && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {currentProject.demoHref && (
                      <a
                        href={currentProject.demoHref}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-background transition-opacity hover:opacity-90"
                        style={{ background: "var(--accent)" }}
                      >
                        <Globe size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {currentProject.href && (
                      <a
                        href={currentProject.href}
                        target={currentProject.href.startsWith("#") ? undefined : "_blank"}
                        rel={currentProject.href.startsWith("#") ? undefined : "noreferrer"}
                        className={`flex items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                          currentProject.demoHref
                            ? "border border-accent/50 bg-accent/10 text-accent hover:bg-accent/20"
                            : "text-background hover:opacity-90"
                        }`}
                        style={currentProject.demoHref ? undefined : { background: "var(--accent)" }}
                      >
                        <Github size={14} />
                        <span>
                          {currentProject.href === "#research" ? "View Research" : "View Repository"}
                          {currentProject.repoNote ? ` ${currentProject.repoNote}` : ""}
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
    </Scroll3DSection>
  );
}


/* -------------------- ACHIEVEMENTS & RESEARCH -------------------- */

type AchievementItem = {
  id: string;
  award: string;
  event: string;
  institution: string;
  badge: string;
  badgeType: "project" | "category";
  year: string;
  desc: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
};

const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "01",
    award: "Top 10 Finalist",
    event: "National DA-IICT Hackathon",
    institution: "Organized on Unstop",
    badge: "SENTINEL AI",
    badgeType: "project",
    year: "2025",
    desc: "Selected among the Top 10 Finalists nationally at the DA-IICT Hackathon for engineering Sentinel AI, a 4-agent concurrent resume analysis pipeline.",
    Icon: Trophy,
  },
  {
    id: "02",
    award: "Accepted & Presented Paper",
    event: "ICMOTARSS-2026",
    institution: "IFERP 3rd International Conference",
    badge: "RESEARCH PAPER",
    badgeType: "category",
    year: "2026",
    desc: "Presented research on an AI-Enabled Spider Drone System deploying Multiscale CNN + YOLOv7 tracking with 98.92% real-time weed recognition accuracy.",
    Icon: Award,
  },
  {
    id: "03",
    award: "Production VS Code Extension",
    event: "StackMind (Manthan AI)",
    institution: "4-LLM Coding Assistant",
    badge: "STACKMIND",
    badgeType: "project",
    year: "2026",
    desc: "Built and deployed a multi-model coding assistant integrating Claude, GPT-4, Groq LLaMA, and Gemini with intelligent routing and vectorized workspace RAG.",
    Icon: Medal,
  },
];

function Achievements() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const total = ACHIEVEMENTS.length;
  const goTo = (next: number) => setActiveIndex(((next % total) + total) % total);
  const prev = () => goTo(activeIndex - 1);
  const next = () => goTo(activeIndex + 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 38) return;
    delta < 0 ? next() : prev();
  };

  const renderAchievementCard = (item: AchievementItem, isActive: boolean, index: number) => {
    const Icon = item.Icon;
    const isProject = item.badgeType === "project";
    return (
      <div
        role="group"
        aria-roledescription="slide"
        aria-label={`${item.id} — ${item.award}`}
        onClick={() => goTo(index)}
        className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
          isActive
            ? "border-accent/80 bg-gradient-to-b from-[#0b1810] via-[#070f0a] to-[#050807] shadow-[0_18px_48px_-18px_rgba(var(--accent-rgb),0.4)] lg:-translate-y-1.5"
            : "border-accent/15 bg-gradient-to-b from-[#09110c]/90 to-[#050807] opacity-85 hover:-translate-y-1 hover:border-accent/45 hover:opacity-100"
        }`}
      >
        {/* Sliding Modern Highlight Frame across stationary 3 -> 1 -> 2 cards */}
        {isActive && (
          <>
            <motion.span
              layoutId="achievement-active-outline"
              transition={{
                type: reducedMotion ? "tween" : "spring",
                duration: reducedMotion ? 0 : undefined,
                stiffness: 320,
                damping: 30,
              }}
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[var(--accent-hex)]/65"
              style={{
                boxShadow: "inset 0 1px 0 rgba(var(--accent-rgb), 0.25)",
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
            />
          </>
        )}

        <div className="relative z-10">
          {/* Header Meta Row: Icon + Year Pill + Rank Index */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <span
                className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                  isActive
                    ? "border-accent/60 bg-accent/15 text-accent shadow-[0_0_20px_-6px_rgba(var(--accent-rgb),0.65)]"
                    : "border-accent/25 bg-[#0b150f] text-accent/85 group-hover:border-accent/45 group-hover:scale-105"
                }`}
              >
                <Icon size={21} />
              </span>

              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                    <Calendar size={10} />
                    <span>{item.year}</span>
                  </span>
                </div>
                <h3
                  className={`mt-2 font-display text-lg font-bold leading-snug sm:text-xl transition-colors ${
                    isActive ? "text-accent" : "text-[#F5F7F5] group-hover:text-accent"
                  }`}
                >
                  {item.award}
                </h3>
              </div>
            </div>

            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                isActive
                  ? "border-accent/45 bg-accent/10 text-accent"
                  : "border-[#1b2c20] bg-[#070c09] text-[#929A96]"
              }`}
            >
              {item.id}
            </span>
          </div>

          {/* Event & Institution Line */}
          <div className="mt-4 flex items-center gap-2 border-l-2 border-accent/65 pl-3 font-mono text-xs text-accent/95">
            <span>{item.event}</span>
            <span className="text-[#929A96]">·</span>
            <span className="text-[#D5DDD8]">{item.institution}</span>
          </div>

          <p className="mt-3.5 text-xs leading-relaxed text-[#929A96] sm:text-[13px]">
            {item.desc}
          </p>
        </div>

        {/* Footer Tag Row */}
        <div className="relative z-10 mt-6 flex items-center justify-between gap-2 border-t border-[#16231a] pt-3.5">
          <span className="inline-flex items-center gap-2 rounded-lg border border-[#1d3023] bg-[#060a07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D5DDD8]">
            {isProject ? (
              <Code2 size={12} className="text-accent" />
            ) : (
              <Monitor size={12} className="text-accent" />
            )}
            <span>{item.badge}</span>
          </span>

          {isProject ? (
            <a
              href="#work"
              onClick={(e) => e.stopPropagation()}
              aria-label={`View ${item.badge} in Projects`}
              className="grid h-8 w-8 place-items-center rounded-lg border border-transparent text-[#929A96] transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
            >
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span aria-hidden className="grid h-8 w-8 place-items-center text-accent/75">
              <CheckCircle2 size={15} />
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <Scroll3DSection id="achievements" className="overflow-hidden bg-[#050807]">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-25" />

      <div ref={sectionRef} className="relative z-10">
        {/* Section Header: 06 ACHIEVEMENTS */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                <Trophy size={18} />
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                05
              </span>
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[#F5F7F5] sm:text-xl">
                  Achievements
                </h2>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929A96]">
                  Recognitions · Hackathons · Conferences
                </div>
              </div>
            </div>

            <div aria-hidden className="hidden items-center gap-1 sm:flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="h-3 w-1.5 -skew-x-12 rounded-[1px] bg-accent/70" />
              ))}
            </div>
          </div>
          <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-accent/75 via-accent/20 to-[#18221b]" />
        </div>

        {/* Fixed-Order 3 -> 1 -> 2 Modern Achievement Cards (no swapping animations) */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Achievements showcase"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              prev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              next();
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-hex)]/60 rounded-2xl"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous achievement"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1d2e23] bg-[#080f0b] text-[#929A96] transition-all hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-hex)]"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Desktop stationary 3 -> 1 -> 2 grid */}
            <motion.div
              initial={false}
              animate={{ opacity: inView || reducedMotion ? 1 : 0.92, y: inView || reducedMotion ? 0 : 8 }}
              transition={{ duration: reducedMotion ? 0 : 0.45 }}
              className="hidden flex-1 grid-cols-3 items-stretch gap-5 lg:grid"
            >
              {ACHIEVEMENTS.map((item, idx) => (
                <div key={item.id} className="h-full">
                  {renderAchievementCard(item, idx === activeIndex, idx)}
                </div>
              ))}
            </motion.div>

            {/* Mobile / Tablet single active card in 3 -> 1 -> 2 order */}
            <div className="min-w-0 flex-1 lg:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ACHIEVEMENTS[activeIndex].id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
                  transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
                >
                  {renderAchievementCard(ACHIEVEMENTS[activeIndex], true, activeIndex)}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next achievement"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1d2e23] bg-[#080f0b] text-[#929A96] transition-all hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-hex)]"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {ACHIEVEMENTS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show achievement ${item.id}: ${item.award}`}
                  aria-current={active ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-hex)] ${
                    active
                      ? "w-6 bg-accent shadow-[0_0_10px_var(--accent-hex)]"
                      : "w-2 bg-[#233829] hover:bg-accent/55"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Scroll3DSection>
  );
}

const RESEARCH_PAPER = {
  conference: "ICMOTARSS-2026",
  paperId: "IFERP 3RD INTL",
  title:
    "AI-Enabled Spider Drone System for Real-Time Weed Eradication in Wheat Fields",
  date: "Presented 2026",
  institution: "LJ University, Ahmedabad",
  track: "Computer Vision & Precision Agriculture",
  location: "IFERP 3rd International Conference 2026",
  desc: "Designed an AI-powered Cable-Driven Parallel Robot (CDPR) Spider Drone deploying Multiscale CNN + YOLOv7 tracking to achieve 98.92% real-time weed recognition accuracy, paired with a fuzzy PID controller for high-voltage non-chemical eradication with zero residues.",
};

type OngoingSystem = {
  id: string;
  name: string;
  fullName?: string;
  status: string;
  desc: string;
  image: string;
  imageAlt: string;
  href: string;
};

const ONGOING: OngoingSystem[] = [
  {
    id: "01",
    name: "StackMind (Manthan AI)",
    fullName: "Multi-Model AI Coding Assistant & VS Code Extension.",
    status: "PRODUCTION BUILD",
    desc: "Integrates 4 LLMs (Claude, GPT-4, Groq LLaMA, Gemini) with an intelligent complexity-based model router and a vectorized RAG pipeline parsing entire workspace codebases.",
    image: "/projects/stackmind.jpg",
    imageAlt: "StackMind multi-model AI coding assistant architecture",
    href: "https://github.com/zalamanthan101/manthan_ai",
  },
  {
    id: "02",
    name: "Sentinel AI",
    fullName: "4-Agent Concurrent Resume Analyzer · DA-IICT Top 10 Finalist.",
    status: "MULTI-AGENT AI",
    desc: "Engineered a 4-agent concurrent pipeline (Parser, Matcher, Normalizer, Inquisitor) conducting contextual matrix comparisons of resumes against job descriptions.",
    image: "/projects/sentinel.jpg",
    imageAlt: "Sentinel AI multi-agent resume analysis pipeline",
    href: "#work",
  },
];

function Research() {
  const { palette } = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <Scroll3DSection id="research" className="overflow-hidden bg-[#050807]">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
      {/* Subtle bottom cyber wave backdrop */}
      <svg
        aria-hidden
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full opacity-35"
      >
        <defs>
          <linearGradient id="researchWaveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent-hex)" stopOpacity="0.05" />
            <stop offset="50%" stopColor="var(--accent-hex)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--accent-hex)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          d="M0 155 C240 95, 420 185, 720 130 C1020 75, 1200 175, 1440 120"
          stroke="url(#researchWaveGrad)"
          strokeWidth="1.4"
          strokeDasharray="3 5"
        />
        <path
          d="M0 175 C280 120, 480 195, 780 145 C1060 98, 1240 190, 1440 145"
          stroke="url(#researchWaveGrad)"
          strokeWidth="1.2"
          strokeDasharray="2 6"
        />
      </svg>

      <div ref={sectionRef} className="relative z-10">
        {/* Section Header: 07 RESEARCH & PUBLICATIONS */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/45 bg-accent/10 text-accent shadow-[0_0_16px_-4px_rgba(var(--accent-rgb),0.45)]">
                <BookOpen size={18} />
              </span>
              <span className="font-mono text-2xl font-bold tracking-tight text-accent sm:text-3xl">
                06
              </span>
              <div>
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[#F5F7F5] sm:text-xl">
                  Research &amp; Publications
                </h2>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929A96]">
                  Papers · Conferences · Research Work
                </div>
              </div>
            </div>

            <div aria-hidden className="hidden items-center gap-1 sm:flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="h-3 w-1.5 -skew-x-12 rounded-[1px] bg-accent/80" />
              ))}
            </div>
          </div>
          <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-accent/85 via-accent/35 to-[#18221b]" />
        </div>

        {/* Main Featured Research Card */}
        <motion.div
          initial={false}
          animate={{ opacity: inView || reducedMotion ? 1 : 0.92, y: inView || reducedMotion ? 0 : 10 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <StarBorder
            as="div"
            card
            color={palette.hex}
            trailColor={palette.soft}
            duration={5.5}
            thickness={1.3}
            radius={16}
            trailLength={0.32}
            stars={1}
            glow={0.75}
            hover="lap"
            clickPulse={false}
            backgroundColor="rgba(7, 14, 10, 0.95)"
            borderColor={`rgba(${palette.rgb}, 0.45)`}
            className="group rounded-2xl shadow-[0_0_45px_-18px_rgba(var(--accent-rgb),0.4)]"
          >
          <div className="relative overflow-hidden rounded-2xl">
            {/* Subtle top-edge neon beam */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-80"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
            />

            <div className="grid grid-cols-1 lg:grid-cols-[0.42fr_1fr]">
              {/* Left Graphic Visual: Android DPC Shield Device */}
              <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden bg-[#040906] px-6 py-8 lg:min-h-[290px]">
                <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute h-44 w-44 rounded-full bg-accent/18 blur-2xl"
                />

                {/* Slanted neon divider edge on desktop */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-[1px] origin-center -skew-x-[11deg] bg-gradient-to-b from-accent/20 via-accent/75 to-accent/20 lg:block"
                />

                {/* Orbital dashed arc + pulsing circular holo base */}
                <svg
                  aria-hidden
                  viewBox="0 0 240 220"
                  fill="none"
                  className="pointer-events-none absolute h-56 w-60 opacity-85"
                >
                  <ellipse
                    cx="120"
                    cy="110"
                    rx="96"
                    ry="54"
                    transform="rotate(-14 120 110)"
                    stroke="var(--accent-hex)"
                    strokeOpacity="0.48"
                    strokeWidth="1.15"
                    strokeDasharray="5 5"
                    className="phone-orbit"
                  />
                  <ellipse
                    cx="120"
                    cy="185"
                    rx="74"
                    ry="14"
                    stroke="var(--accent-hex)"
                    strokeOpacity="0.48"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="120"
                    cy="185"
                    rx="52"
                    ry="9"
                    stroke="var(--accent-hex)"
                    strokeOpacity="0.72"
                    strokeWidth="1.1"
                    strokeDasharray="4 4"
                    className="phone-orbit"
                  />
                </svg>

                {/* Smartphone frame with CSS levitation, screen scan sweep, shield pulse & floating nodes */}
                <div className="relative z-10 flex items-center justify-center">
                  <div className="phone-levitate relative flex h-44 w-24 flex-col items-center justify-center overflow-hidden rounded-[18px] border-2 border-accent/85 bg-gradient-to-b from-[#0b1b11] via-[#06110a] to-[#040906] shadow-[0_0_32px_-6px_rgba(var(--accent-rgb),0.6)] transition-transform duration-500">
                    {/* Subtle internal cyber grid */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-35" />

                    {/* Animated vertical security scan beam */}
                    <div
                      aria-hidden
                      className="phone-scan pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-accent/30 to-accent/60"
                    />

                    {/* Top earpiece notch + live LED dot */}
                    <div className="absolute top-2 flex items-center gap-1">
                      <span className="h-1 w-6 rounded-full bg-accent/50" />
                      <span className="h-1 w-1 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
                    </div>

                    {/* Clean minimal AI Vision status readout inside graphic frame */}
                    <div className="relative z-10 flex flex-col items-center gap-2 px-2 text-center">
                      <span className="inline-flex items-center gap-1 rounded-full border border-accent/45 bg-accent/10 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.18em] text-accent">
                        <span className="h-1 w-1 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
                        98.92% ACC
                      </span>
                      <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-accent/90">
                        YOLOv7 // CNN
                      </span>
                      <div className="flex items-center gap-1" aria-hidden>
                        <span className="h-0.5 w-3 rounded-full bg-accent/65" />
                        <span className="h-0.5 w-5 rounded-full bg-accent/40" />
                        <span className="h-0.5 w-2 rounded-full bg-accent/65" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Badge Left: Android */}
                  <div className="phone-badge-a absolute -left-14 top-12 grid h-11 w-11 place-items-center rounded-xl border border-accent/50 bg-[#09150d]/95 text-accent shadow-[0_0_22px_-6px_rgba(var(--accent-rgb),0.55)] backdrop-blur-sm transition-colors duration-300 group-hover:border-accent">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C4.88 10.97 3.84 12.84 3.6 15h16.8c-.24-2.16-1.28-4.03-2.8-5.52zM9 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm6 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z" />
                    </svg>
                  </div>

                  {/* Floating Badge Top-Right: TEE Chip */}
                  <div className="phone-badge-b absolute -right-14 top-3 grid h-11 w-11 place-items-center rounded-xl border border-accent/50 bg-[#09150d]/95 text-accent shadow-[0_0_22px_-6px_rgba(var(--accent-rgb),0.55)] backdrop-blur-sm transition-colors duration-300 group-hover:border-accent">
                    <Cpu size={19} />
                  </div>

                  {/* Floating Badge Bottom-Right: Isolated Storage */}
                  <div className="phone-badge-a absolute -right-12 bottom-3 grid h-10 w-10 place-items-center rounded-xl border border-accent/50 bg-[#09150d]/95 text-accent shadow-[0_0_22px_-6px_rgba(var(--accent-rgb),0.55)] backdrop-blur-sm transition-colors duration-300 group-hover:border-accent">
                    <Folder size={17} />
                  </div>
                </div>
              </div>

              {/* Right Details Panel */}
              <div className="relative flex min-w-0 flex-col justify-between p-6 sm:p-7 lg:pl-8">
                <div>
                  {/* Conference + Date header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      <GraduationCap size={14} />
                      <span>
                        {RESEARCH_PAPER.conference} • {RESEARCH_PAPER.paperId}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#D5DDD8]">
                      <Calendar size={13} className="text-accent" />
                      <span>{RESEARCH_PAPER.date}</span>
                    </span>
                  </div>

                  {/* Title with neon-green accent left bar */}
                  <div className="mt-5 flex items-stretch gap-4">
                    <div aria-hidden className="w-1 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(var(--accent-rgb),0.75)]" />
                    <h3 className="font-display text-xl font-bold leading-snug text-[#F5F7F5] sm:text-2xl md:text-[26px]">
                      {RESEARCH_PAPER.title}
                    </h3>
                  </div>

                  {/* Concise Research Description */}
                  <p className="mt-3.5 max-w-3xl text-xs leading-relaxed text-[#929A96] sm:text-sm">
                    {RESEARCH_PAPER.desc}
                  </p>
                </div>

                {/* Bottom 3-Column Metadata Strip: Institution | Track | Venue */}
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#18281d] pt-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#18281d]">
                  <div className="flex items-start gap-2.5 sm:pr-4">
                    <GraduationCap size={16} className="mt-0.5 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#929A96]">
                        Institution
                      </div>
                      <div className="mt-0.5 font-sans text-xs font-semibold text-[#F5F7F5] sm:text-[13px]">
                        {RESEARCH_PAPER.institution}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:px-4">
                    <Layers size={16} className="mt-0.5 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#929A96]">
                        Track
                      </div>
                      <div className="mt-0.5 font-sans text-xs font-semibold text-[#F5F7F5] sm:text-[13px]">
                        {RESEARCH_PAPER.track}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:pl-4">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#929A96]">
                        Venue
                      </div>
                      <div className="mt-0.5 font-sans text-xs font-semibold text-[#F5F7F5] sm:text-[13px]">
                        {RESEARCH_PAPER.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </StarBorder>
        </motion.div>

        {/* Sub-Section: ONGOING RESEARCH SYSTEMS */}
        <div className="mt-14">
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                  <Layers size={18} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-[#F5F7F5] sm:text-xl">
                    Featured AI Architectures
                  </h3>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#929A96]">
                    Multi-Model · RAG · Concurrent Agents
                  </div>
                </div>
              </div>

              <div aria-hidden className="hidden items-center gap-1 sm:flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="h-3 w-1.5 -skew-x-12 rounded-[1px] bg-accent/70" />
                ))}
              </div>
            </div>
            <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-accent/75 via-accent/20 to-[#18221b]" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ONGOING.map((sys) => (
              <div
                key={sys.name}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-accent/35 bg-[#080f0b]/95 transition-all duration-300 hover:-translate-y-1 hover:border-accent/80 hover:shadow-[0_0_32px_-12px_rgba(var(--accent-rgb),0.4)] sm:flex-row"
              >
                {/* Left Existing Visual Screenshot */}
                <div className="relative h-48 w-full shrink-0 overflow-hidden bg-[#040706] sm:h-auto sm:w-[40%]">
                  <img
                    src={sys.image}
                    alt={sys.imageAlt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(8,15,11,0.12) 0%, rgba(8,15,11,0.55) 75%, #080f0b 100%)",
                    }}
                  />
                </div>

                {/* Right Project Details */}
                <div className="relative flex min-w-0 flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-accent/45 bg-accent/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                        {sys.status}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#929A96]">
                        {sys.id}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-2xl font-bold text-[#F5F7F5] transition-colors group-hover:text-accent">
                      {sys.name}
                    </h4>

                    {sys.fullName && (
                      <div className="mt-1 font-sans text-xs font-medium text-[#D5DDD8]/90">
                        {sys.fullName}
                      </div>
                    )}

                    <p className="mt-2.5 text-xs leading-relaxed text-[#929A96] sm:text-[13px]">
                      {sys.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <a
                      href={sys.href}
                      aria-label={`Explore ${sys.name} in Projects`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/25 bg-[#060a07] text-accent transition-all hover:border-accent hover:bg-accent/15"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- JOURNEY -------------------- */

const TIMELINE = [
  {
    year: "2023 — 2024",
    items: [
      "Completed Higher Secondary (12th Commerce) — Gujarat Board with focus on Computer Science",
    ],
  },
  {
    year: "2024",
    items: [
      "Started MSc. IT (Integrated) at LJ University, Ahmedabad (2024 – 2027)",
    ],
  },
  {
    year: "2025",
    items: [
      "Sentinel AI — 4-Agent Concurrent Resume Analyzer · Top 10 Finalist at National DA-IICT Hackathon (Unstop)",
      "AI Resume Generator — Full-Stack Flask & WeasyPrint platform with 9 templates, smart import & Google OAuth",
    ],
  },
  {
    year: "2026",
    items: [
      "ICMOTARSS-2026 (IFERP 3rd International Conference) — Accepted & Presented AI-Enabled Spider Drone Paper (98.92% accuracy)",
      "StackMind (Manthan AI) — Multi-Model AI Coding Assistant integrating 4 LLMs, vectorized RAG & VS Code extension",
    ],
  },
  {
    year: "2027",
    items: [
      "Graduating MSc. IT (Integrated) — LJ University, Ahmedabad",
    ],
  },
];

function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Scroll3DSection id="journey">
      <div ref={ref}>
        <SectionLabel number="07" title="The Journey" />

        <div className="relative mx-auto max-w-4xl pl-12 md:pl-24">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-10" />
          <motion.div
            style={{ height: reducedMotion ? "100%" : lineHeight }}
            className="absolute left-4 top-0 w-px md:left-10"
          >
            <div className="relative h-full w-full shadow-[0_0_12px_var(--accent-hex)]" style={{ background: "var(--accent)" }}>
              {!reducedMotion && (
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(var(--accent-bright-rgb),0.9)]"
                />
              )}
            </div>
          </motion.div>

          {TIMELINE.map((block, bIdx) => (
            <motion.div
              key={block.year}
              initial={reducedMotion ? false : { opacity: 0.35, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : bIdx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-16"
            >
              <div className="group/year relative mb-8">
                <span
                  className="timeline-node-pulse absolute -left-12 top-2 h-3 w-3 rounded-full ring-4 transition-transform duration-300 group-hover/year:scale-125 md:-left-24"
                  style={{
                    background: "var(--accent)",
                    boxShadow: "0 0 0 6px var(--background), 0 0 14px var(--accent-hex)",
                  }}
                />
                <h3
                  className="font-display text-6xl font-bold tracking-tight text-accent transition-transform duration-300 group-hover/year:translate-x-1.5 md:text-8xl"
                >
                  {block.year}
                </h3>
              </div>

              <div className="space-y-6">
                {block.items.map((item, iIdx) => (
                  <motion.div
                    key={item}
                    initial={reducedMotion ? false : { opacity: 0.4, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                      delay: reducedMotion ? 0 : iIdx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    <span className="absolute -left-11 top-3 h-px w-6 bg-border transition-all duration-300 group-hover:w-8 group-hover:bg-accent group-hover:shadow-[0_0_8px_var(--accent-hex)] md:-left-[5.5rem] md:w-14 md:group-hover:w-16" />
                    <div className="flex items-baseline justify-between gap-4 border-b border-border py-3 transition-all duration-300 group-hover:translate-x-1.5 group-hover:border-accent">
                      <span className="font-display text-lg tracking-tight transition-colors duration-200 group-hover:text-foreground md:text-2xl">
                        {item}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- STATS -------------------- */

const STATS = [
  { n: 8, suffix: "+", label: "AI & Full-Stack Projects" },
  { n: 98.92, suffix: "%", label: "YOLOv7 Weed Accuracy" },
  { n: 4, suffix: "", label: "LLM APIs Integrated" },
  { n: 1, suffix: "", label: "Intl. Conference Paper" },
  { n: 2027, suffix: "", label: "MSc. IT Graduation" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const hasAnimated = useRef(false);
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;
    const start = performance.now();
    const dur = 1100;
    const isFloat = to % 1 !== 0;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(isFloat ? Number((eased * to).toFixed(2)) : Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function Stats() {
  return (
    <Scroll3DSection className="border-y border-border !py-16">
      <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-5">
        {STATS.map((s, idx) => (
          <div
            key={s.label}
            data-reveal="scale"
            style={{ ["--reveal-delay" as string]: `${idx * 60}ms` }}
            className="cyber-sheen rounded-xl border border-border/60 bg-card/30 px-4 py-5 text-center transition-colors hover:border-accent/55 md:text-left"
          >
            <div className="font-display text-4xl font-bold tracking-tight text-accent sm:text-5xl md:text-6xl">
              <Counter to={s.n} suffix={s.suffix} />
            </div>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- CONTACT -------------------- */

function WhatsAppBrandSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375.203 0 .391 0 .563.016.188 0 .438-.078.672.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.5.125.688-.078.188-.219.797-.938 1.016-1.266.203-.313.422-.266.703-.156.297.109 1.844.875 2.156 1.031.313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

function LinkedInBrandSvg({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

// Simplified real-world Earth continent polygons ([lon, lat] degrees)
const WORLD_LAND_POLYGONS: [number, number][][] = [
  // North America
  [[-168,65],[-162,71],[-135,70],[-105,72],[-82,66],[-78,53],[-62,51],[-55,47],[-67,44],[-76,35],[-81,25],[-88,21],[-84,10],[-78,8],[-84,9],[-92,15],[-106,20],[-114,31],[-124,41],[-128,51],[-140,59],[-156,57],[-166,60]],
  // Greenland
  [[-55,60],[-42,60],[-20,70],[-18,81],[-46,83],[-68,76],[-52,68]],
  // South America
  [[-79,9],[-71,12],[-61,10],[-50,1],[-35,-6],[-39,-15],[-41,-22],[-48,-27],[-54,-34],[-64,-41],[-67,-54],[-74,-52],[-74,-40],[-71,-30],[-71,-18],[-81,-5],[-78,2]],
  // Europe (incl. Scandinavia & Mediterranean rim)
  [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[5,61],[16,69],[28,71],[42,67],[58,69],[58,52],[46,44],[39,47],[29,46],[28,41],[22,38],[18,40],[14,41],[12,44],[6,43],[0,39],[-5,36]],
  // UK & Ireland
  [[-8,52],[-5,58],[-1,58],[1,51],[-5,50]],
  // Africa
  [[-17,15],[-13,28],[-6,36],[10,37],[25,32],[33,31],[43,12],[51,12],[40,-5],[41,-15],[35,-24],[28,-33],[18,-35],[12,-16],[9,4],[2,6],[-8,4],[-16,11]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[45,-16]],
  // Eurasia, Middle East, Indian Subcontinent & East/SE Asia
  [[28,41],[36,36],[35,31],[40,21],[44,13],[59,22],[56,26],[62,25],[68,23],[73,19],[77,8],[81,16],[89,22],[94,19],[98,14],[103,2],[105,10],[109,13],[108,21],[116,23],[122,31],[120,39],[126,35],[129,40],[136,44],[141,54],[162,60],[178,66],[168,70],[130,72],[104,76],[74,73],[58,69],[58,52],[47,44],[38,42]],
  // Japan
  [[130,31],[135,34],[141,38],[145,44],[140,42],[136,36],[131,34]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-15],[142,-11],[146,-18],[153,-28],[150,-37],[140,-38],[131,-32],[121,-34],[115,-34],[113,-26]],
];

function isWorldLand(latDeg: number, lonDeg: number): boolean {
  for (const poly of WORLD_LAND_POLYGONS) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect =
        yi > latDeg !== yj > latDeg &&
        lonDeg < ((xj - xi) * (latDeg - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    if (inside) return true;
  }
  return false;
}

const WORLD_SPHERE_DOTS: { lat: number; lon: number; land: boolean }[] = (() => {
  const pts: { lat: number; lon: number; land: boolean }[] = [];
  for (let latDeg = -64; latDeg <= 78; latDeg += 3.8) {
    const cosLat = Math.max(0.22, Math.cos((latDeg * Math.PI) / 180));
    const stepLon = 3.8 / cosLat;
    for (let lonDeg = -180; lonDeg < 180; lonDeg += stepLon) {
      const land = isWorldLand(latDeg, lonDeg);
      // Keep dense points for continents + sparse grid dots across oceans
      if (land || (Math.abs(Math.round(latDeg / 7.6)) % 2 === 0 && Math.abs(Math.round(lonDeg / stepLon)) % 3 === 0)) {
        pts.push({
          lat: (latDeg * Math.PI) / 180,
          lon: (lonDeg * Math.PI) / 180,
          land,
        });
      }
    }
  }
  return pts;
})();

// Pre-projected static Earth dots at initial orientation so continents show immediately on SSR / first paint
const WORLD_STATIC_SVG_DOTS = (() => {
  const angle0 = -0.35; // Focus Atlantic / Europe / Africa / Americas / Western Asia cleanly
  const tilt = 0.24;
  const cx = 260, cy = 205, r = 132;
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const out: { x: number; y: number; r: number; o: number }[] = [];
  for (const d of WORLD_SPHERE_DOTS) {
    if (!d.land) continue;
    const lonRot = d.lon + angle0;
    const cosLat = Math.cos(d.lat);
    const x3 = cosLat * Math.sin(lonRot);
    const yRaw = -Math.sin(d.lat);
    const zRaw = cosLat * Math.cos(lonRot);
    const y3 = yRaw * cosT - zRaw * sinT;
    const z3 = yRaw * sinT + zRaw * cosT;
    if (z3 < 0.04) continue;
    const depth = (z3 + 0.04) / 1.04;
    out.push({
      x: Math.round((cx + x3 * r * 0.97) * 10) / 10,
      y: Math.round((cy + y3 * r * 0.97) * 10) / 10,
      r: Number((1.1 + depth * 0.95).toFixed(2)),
      o: Number((0.35 + depth * 0.65).toFixed(2)),
    });
  }
  return out;
})();

function CyberGlobeVisual() {
  const { palette } = useTheme();
  const paletteRef = useRef(palette);
  paletteRef.current = palette;
  const drawOnceRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    drawOnceRef.current?.();
  }, [palette]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    const onMq = () => {
      reduced = mq.matches;
    };
    mq.addEventListener("change", onMq);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const size = 340;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let startTime = performance.now();
    const revDurationMs = 52000; // 45–60s smooth full Earth revolution
    const tilt = 0.24;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);
    let raf = 0;
    let isVisible = false;

    const hexToRgb = (hex: string) => {
      const clean = hex.replace("#", "");
      const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
      return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
    };

    const draw = (now: number) => {
      const p = paletteRef.current;
      const rgb = p.rgb;
      const softRgb = hexToRgb(p.soft);
      const baseRgb = hexToRgb(p.base);
      const elapsed = Math.max(0, now - startTime);
      const angle = reduced ? -0.35 : -0.35 + (elapsed / revDurationMs) * Math.PI * 2;
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = size * 0.4;

      // Ambient sphere aura
      const aura = ctx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r * 1.24);
      aura.addColorStop(0, `rgba(${rgb}, 0.28)`);
      aura.addColorStop(0.68, `rgba(${rgb}, 0.12)`);
      aura.addColorStop(1, "rgba(3, 8, 6, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Dark translucent core + bright accent limb glow
      const core = ctx.createRadialGradient(cx - r * 0.22, cy - r * 0.22, r * 0.08, cx, cy, r);
      core.addColorStop(0, `rgba(${baseRgb}, 0.82)`);
      core.addColorStop(0.7, "rgba(4, 12, 16, 0.88)");
      core.addColorStop(0.95, `rgba(${rgb}, 0.42)`);
      core.addColorStop(1, `rgba(${rgb}, 0.68)`);
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Crisp wireframe latitude & longitude ellipses
      ctx.strokeStyle = `rgba(${rgb}, 0.28)`;
      ctx.lineWidth = 0.9;
      for (const latDeg of [-50, -25, 0, 25, 50]) {
        const phi = (latDeg * Math.PI) / 180;
        const ry = Math.cos(phi) * r;
        const yOff = -Math.sin(phi) * r * cosT;
        ctx.beginPath();
        ctx.ellipse(cx, cy + yOff, ry, Math.max(2, ry * 0.2), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let m = 0; m < 6; m++) {
        const mAngle = angle + (m * Math.PI) / 6;
        const rx = Math.abs(Math.cos(mAngle)) * r;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(3, rx), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Luminous outer globe rim (compositor-fast glow without software shadowBlur)
      ctx.strokeStyle = `rgba(${rgb}, 0.22)`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${softRgb}, 0.92)`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Projected Real-World Earth Continents
      for (const d of WORLD_SPHERE_DOTS) {
        const lonRot = d.lon + angle;
        const cosLat = Math.cos(d.lat);
        const x3 = cosLat * Math.sin(lonRot);
        const yRaw = -Math.sin(d.lat);
        const zRaw = cosLat * Math.cos(lonRot);
        const y3 = yRaw * cosT - zRaw * sinT;
        const z3 = yRaw * sinT + zRaw * cosT;
        if (z3 < -0.04) continue;

        const depth = (z3 + 0.04) / 1.04;
        const px = cx + x3 * r * 0.97;
        const py = cy + y3 * r * 0.97;

        if (d.land) {
          const alpha = Math.max(0.32, Math.min(1, 0.36 + depth * 0.64));
          const dotR = 1.25 + depth * 1.15;
          ctx.fillStyle = `rgba(${softRgb}, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${(0.12 + depth * 0.14).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced && isVisible) {
        raf = requestAnimationFrame(draw);
      }
    };
    drawOnceRef.current = () => {
      if (!isVisible) draw(performance.now());
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries.some((e) => e.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(canvas);

    draw(performance.now());
    setCanvasReady(true);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const globeParticles = [
    { top: "14%", left: "26%", delay: "0s", size: 3 },
    { top: "22%", left: "74%", delay: "1.1s", size: 2.5 },
    { top: "68%", left: "78%", delay: "0.7s", size: 3 },
    { top: "74%", left: "24%", delay: "1.9s", size: 2.5 },
    { top: "48%", left: "16%", delay: "1.4s", size: 2 },
    { top: "30%", left: "84%", delay: "2.3s", size: 2.5 },
  ];

  return (
    <div
      data-reveal="scale"
      className="relative mx-auto flex h-[350px] w-full max-w-[360px] select-none items-center justify-center sm:h-[410px] sm:max-w-[460px] lg:h-[440px] lg:max-w-[530px]"
    >
      {/* Ambient Soft Pulsing Green Glow & Ground Projection Glow */}
      <div
        aria-hidden
        className="globe-ambient-pulse pointer-events-none absolute left-1/2 top-[45%] h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl sm:h-72 sm:w-72"
      />
      <div
        aria-hidden
        className="globe-ambient-pulse pointer-events-none absolute bottom-5 left-1/2 h-14 w-48 -translate-x-1/2 rounded-full bg-accent/45 blur-2xl sm:w-64"
      />

      {/* Subtle Floating Micro-Particles */}
      {globeParticles.map((p, idx) => (
        <span
          key={idx}
          aria-hidden
          className="globe-particle pointer-events-none absolute rounded-full bg-[var(--accent-soft-hex)] shadow-[0_0_8px_var(--accent-hex)]"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Back / Framing HUD Layer: Ground Rings, Scanning Arcs, Connectors & Reticles */}
      <svg
        aria-hidden
        viewBox="0 0 520 430"
        fill="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      >
        {/* Rotating Dotted Circular Scanning Indicator Arcs (27s & 29s) */}
        <g className="orbit-scan-ring" style={{ transformOrigin: "260px 205px" }}>
          <circle
            cx="260"
            cy="205"
            r="176"
            stroke="var(--accent-hex)"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="3 8 3 8 3 8 3 8 3 999"
          />
          <path
            d="M260 29 A176 176 0 0 1 404 102"
            stroke="var(--accent-hex)"
            strokeOpacity="0.72"
            strokeWidth="3.2"
            strokeDasharray="3 6"
          />
        </g>

        <g className="orbit-scan-ring-rev" style={{ transformOrigin: "260px 205px" }}>
          <circle
            cx="260"
            cy="205"
            r="156"
            stroke="var(--accent-hex)"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeDasharray="4 14 28 14"
          />
        </g>

        {/* Wireframe Digital Globe Core (immediate SSR visibility + blends with rotating 3D dot canvas) */}
        <circle cx="260" cy="205" r="134" fill="url(#globeCoreGrad)" stroke="var(--accent-hex)" strokeOpacity="0.62" strokeWidth="1.5" />
        <ellipse cx="260" cy="205" rx="134" ry="30" stroke="var(--accent-hex)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 4" />
        <ellipse cx="260" cy="145" rx="119" ry="22" stroke="var(--accent-hex)" strokeOpacity="0.22" strokeWidth="0.9" />
        <ellipse cx="260" cy="265" rx="119" ry="22" stroke="var(--accent-hex)" strokeOpacity="0.22" strokeWidth="0.9" />
        <ellipse cx="260" cy="205" rx="46" ry="134" stroke="var(--accent-hex)" strokeOpacity="0.22" strokeWidth="0.9" />
        <ellipse cx="260" cy="205" rx="94" ry="134" stroke="var(--accent-hex)" strokeOpacity="0.24" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Pre-projected real-world Earth continent dots for immediate SSR visibility */}
        {!canvasReady && (
          <g aria-hidden>
            {WORLD_STATIC_SVG_DOTS.map((pt, idx) => (
              <circle key={idx} cx={pt.x} cy={pt.y} r={pt.r} fill="var(--accent-soft-hex)" fillOpacity={pt.o} />
            ))}
          </g>
        )}

        {/* Three Concentric Ground Projection Rings + Projector Beam */}
        <ellipse cx="260" cy="368" rx="146" ry="26" stroke="var(--accent-hex)" strokeOpacity="0.32" strokeWidth="1.2" />
        <ellipse cx="260" cy="368" rx="112" ry="19" stroke="var(--accent-hex)" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="36 12" />
        <ellipse cx="260" cy="368" rx="74" ry="12" stroke="var(--accent-hex)" strokeOpacity="0.88" strokeWidth="1.8" />
        <ellipse cx="260" cy="368" rx="34" ry="6" fill="var(--accent-hex)" fillOpacity="0.45" />

        <path
          d="M205 322 L236 368 L284 368 L315 322 Z"
          fill="url(#globeProjectorCone)"
          opacity="0.48"
        />

        {/* HUD framing reticles */}
        <path d="M406 88 H414 V96" stroke="var(--accent-hex)" strokeOpacity="0.7" strokeWidth="1.4" />
        <path d="M138 206 H146 M142 202 V210" stroke="var(--accent-hex)" strokeOpacity="0.6" strokeWidth="1.2" />
        <path d="M398 300 H406 V292" stroke="var(--accent-hex)" strokeOpacity="0.65" strokeWidth="1.4" />

        {/* Connector lines pointing from stationary contact panels to globe */}
        <path d="M118 68 L184 126" stroke="var(--accent-hex)" strokeOpacity="0.75" strokeWidth="1.2" />
        <circle cx="184" cy="126" r="4" fill="var(--accent-hex)" />
        <circle cx="184" cy="126" r="8" stroke="var(--accent-hex)" strokeOpacity="0.4" strokeWidth="1" />

        <path d="M412 174 L358 204" stroke="var(--accent-hex)" strokeOpacity="0.75" strokeWidth="1.2" />
        <circle cx="358" cy="204" r="4" fill="var(--accent-hex)" />
        <circle cx="358" cy="204" r="8" stroke="var(--accent-hex)" strokeOpacity="0.4" strokeWidth="1" />

        <path d="M128 346 L204 274" stroke="var(--accent-hex)" strokeOpacity="0.75" strokeWidth="1.2" />
        <circle cx="204" cy="274" r="4" fill="var(--accent-hex)" />
        <circle cx="204" cy="274" r="8" stroke="var(--accent-hex)" strokeOpacity="0.4" strokeWidth="1" />

        <defs>
          <radialGradient id="globeCoreGrad" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#0f1722" stopOpacity="0.62" />
            <stop offset="70%" stopColor="#05080f" stopOpacity="0.72" />
            <stop offset="100%" stopColor="var(--accent-hex)" stopOpacity="0.28" />
          </radialGradient>
          <linearGradient id="globeProjectorCone" x1="260" y1="322" x2="260" y2="368" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent-hex)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--accent-hex)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      {/* 3D Orbital Stage (preserve-3d so rings pass BEHIND & IN FRONT of the Z=0 globe!) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        style={{ perspective: "920px", transformStyle: "preserve-3d" }}
      >
        {/* Volumetric Rotating Dotted Globe Canvas at Z=0 */}
        <div
          className="relative flex items-center justify-center rounded-full"
          style={{ transform: "translateZ(0px) translateY(-10px)" }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden
            className="h-[215px] w-[215px] rounded-full sm:h-[290px] sm:w-[290px] lg:h-[325px] lg:w-[325px]"
          />
        </div>

        {/* ORBITAL RING 1 — Horizontal/Tilted -12deg, 14s continuous CW revolution with 2 travelling nodes */}
        <div
          className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] lg:h-[390px] lg:w-[390px]"
          style={{
            transform: "translateY(-10px) rotateZ(-12deg) rotateX(72deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="orbit-ring-1 relative h-full w-full rounded-full border border-accent/65 shadow-[0_0_18px_rgba(var(--accent-rgb),0.35)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Primary Glowing Node */}
            <span
              className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--accent-soft-hex)] shadow-[0_0_14px_4px_rgba(var(--accent-rgb),0.9)]"
              style={{ transform: "rotateX(-72deg)" }}
            />
            {/* Secondary Opposite Node */}
            <span
              className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(var(--accent-rgb),0.8)]"
              style={{ transform: "rotateX(-72deg)" }}
            />
          </div>
        </div>

        {/* ORBITAL RING 2 — Tilted +22deg, 21s continuous CCW revolution with dashed ring & travelling node */}
        <div
          className="pointer-events-none absolute h-[285px] w-[285px] sm:h-[340px] sm:w-[340px] lg:h-[372px] lg:w-[372px]"
          style={{
            transform: "translateY(-10px) rotateZ(22deg) rotateX(68deg)",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="orbit-ring-2 relative h-full w-full rounded-full border border-dashed border-accent/45"
            style={{ transformStyle: "preserve-3d" }}
          >
            <span
              className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-soft-hex)] shadow-[0_0_12px_3px_rgba(var(--accent-rgb),0.85)]"
              style={{ transform: "rotateX(-68deg)" }}
            />
          </div>
        </div>
      </div>

      {/* 1. Top-Left Stationary HUD Panel: WHATSAPP // CONNECTED */}
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="cyber-btn group/badge absolute left-0 top-5 z-30 flex items-center gap-2 rounded-xl border border-accent/55 bg-[#030806]/92 px-2.5 py-1.5 shadow-[0_0_22px_-8px_rgba(var(--accent-rgb),0.55)] backdrop-blur-md hover:border-accent sm:left-2 sm:top-6 sm:gap-2.5 sm:px-3 sm:py-2"
        style={{ transform: "translateZ(95px)" }}
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/12 text-accent sm:h-7 sm:w-7">
          <WhatsAppBrandSvg className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div className="leading-tight">
          <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#F5F7F5] sm:text-[9px]">
            WHATSAPP //
          </div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent sm:text-[11px]">
            CONNECTED
          </div>
        </div>
      </a>

      {/* 2. Right-Side Stationary HUD Panel: LINKEDIN // ACTIVE */}
      <a
        href={CONTACT.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="cyber-btn group/badge absolute right-0 top-[35%] z-30 flex items-center gap-2 rounded-xl border border-accent/55 bg-[#030806]/92 px-2.5 py-1.5 shadow-[0_0_22px_-8px_rgba(var(--accent-rgb),0.55)] backdrop-blur-md hover:border-accent sm:right-1 sm:gap-2.5 sm:px-3 sm:py-2"
        style={{ transform: "translateZ(95px)" }}
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/12 text-accent sm:h-7 sm:w-7">
          <LinkedInBrandSvg className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <div className="leading-tight">
          <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#F5F7F5] sm:text-[9px]">
            LINKEDIN //
          </div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent sm:text-[11px]">
            ACTIVE
          </div>
        </div>
      </a>

      {/* 3. Bottom-Left Stationary HUD Panel: EMAIL // RESEARCH */}
      <a
        href={CONTACT.gmail}
        target="_blank"
        rel="noopener noreferrer"
        className="cyber-btn group/badge absolute bottom-9 left-0 z-30 flex items-center gap-2 rounded-xl border border-accent/55 bg-[#030806]/92 px-2.5 py-1.5 shadow-[0_0_22px_-8px_rgba(var(--accent-rgb),0.55)] backdrop-blur-md hover:border-accent sm:bottom-10 sm:left-2 sm:gap-2.5 sm:px-3 sm:py-2"
        style={{ transform: "translateZ(95px)" }}
      >
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/12 text-accent sm:h-7 sm:w-7">
          <Mail size={14} className="sm:h-[15px] sm:w-[15px]" />
        </span>
        <div className="leading-tight">
          <div className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#F5F7F5] sm:text-[9px]">
            EMAIL //
          </div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent sm:text-[11px]">
            RESEARCH
          </div>
        </div>
      </a>
    </div>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xgoboljr", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Scroll3DSection
      id="contact"
      disableOutro
      className="overflow-hidden"
      backdrop={<CyberBackdrop />}
    >
      <div className="relative">
        <SectionLabel number="08" title="Let's Connect" />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-[12vw] font-bold leading-[0.9] tracking-[-0.04em] sm:text-[9.5vw] lg:text-[6.2vw] xl:text-[5.5vw]">
              LET&apos;S BUILD <br />
              THE NEXT <br />
              GENERATION <br />
              OF <span className="text-accent italic font-light">intelligence.</span>
            </h2>
          </div>

          <CyberGlobeVisual />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            <p className="max-w-md text-base text-muted-foreground">
              Open to AI engineering roles, LLM &amp; multi-agent collaborations, and
              ambitious builds. Reach me directly or at{" "}
              <a
                href={CONTACT.gmail}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                {CONTACT.email}
              </a>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Email", icon: Mail, href: CONTACT.gmail, external: true },
                { label: "WhatsApp", icon: Phone, href: CONTACT.whatsapp, external: true },
                { label: "GitHub", icon: Github, href: CONTACT.github, external: true },
                { label: "LinkedIn", icon: Linkedin, href: CONTACT.linkedin, external: true },
                { label: "Resume", icon: Download, href: CONTACT.resume, external: false },
              ].map((b) => (
                <a
                  key={b.label}
                  href={b.href}
                  {...(b.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : { download: true })}
                  className="cyber-btn group inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] hover:border-accent hover:text-accent"
                >
                  <b.icon size={14} />
                  {b.label}
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-accent/25 bg-[#070d09]/90 p-5 sm:p-6 backdrop-blur-md space-y-4"
          >
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                &gt; Send Direct Message
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Replies within 24h
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Project idea, role, or collaboration"
                className="w-full rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={3}
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
              />
            </div>

            {status === "sent" && (
              <div className="rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2 font-mono text-xs text-accent">
                Message sent successfully. Thank you for reaching out!
              </div>
            )}
            {status === "error" && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2 font-mono text-xs text-red-400">
                Could not send message. Please try emailing directly at {CONTACT.email}.
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="cyber-btn inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
              style={{ background: "var(--accent)" }}
            >
              <Mail size={14} />
              <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground md:flex-row md:items-center">
          <span>© 2026 Manthan Makwana — All Rights Reserved</span>
          <span>Built with intent · Ahmedabad, India</span>
        </div>
      </div>
    </Scroll3DSection>
  );
}

/* -------------------- CURSOR GLOW -------------------- */

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let mx = -400;
    let my = -400;
    const apply = () => {
      raf = 0;
      const el = ref.current;
      if (el) el.style.transform = `translate3d(${mx - 150}px, ${my - 150}px, 0)`;
    };
    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[300px] w-[300px] rounded-full md:block"
      style={{
        transform: "translate3d(-400px, -400px, 0)",
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--accent) 9%, transparent) 0%, transparent 70%)",
      }}
    />
  );
}

/* -------------------- SCROLL PROGRESS BAR & CYBER TELEMETRY SCROLL UI -------------------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, color-mix(in oklab, var(--accent) 45%, transparent), var(--accent))",
        boxShadow: "0 0 12px color-mix(in oklab, var(--accent) 70%, transparent)",
      }}
    />
  );
}

/* -------------------- TECH STACK & SKILLS -------------------- */

type Logo = { name: string; slug: string; darkInvert?: boolean };

const BRAND_LOGO_URLS: Record<string, string> = {
  python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  javascript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  cplusplus: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  c: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  php: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  html5: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  css3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  fastapi: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  flask: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
  nodedotjs: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  docker: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  vscode: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  github: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  anthropic: "https://api.iconify.design/simple-icons/anthropic.svg?color=%23d4a27f",
  openai: "https://api.iconify.design/simple-icons/openai.svg?color=%2310a37f",
  googlegemini: "https://api.iconify.design/simple-icons/googlegemini.svg?color=%238e75b2",
  meta: "https://api.iconify.design/simple-icons/meta.svg?color=%230467df",
  langchain: "https://api.iconify.design/simple-icons/langchain.svg?color=%2334d399",
};

function BrandIcon({
  slug,
  name = slug,
  darkInvert,
  size = 48,
  mono = true,
  className = "",
}: {
  slug: string;
  name?: string;
  darkInvert?: boolean;
  size?: number;
  mono?: boolean;
  className?: string;
}) {
  const src = BRAND_LOGO_URLS[slug] ?? `https://cdn.simpleicons.org/${slug}`;
  const invertClass = !mono && darkInvert ? "brand-invert-on-dark" : "";
  const baseClass = `${mono ? "logo-mono " : ""}${invertClass} object-contain select-none shrink-0 ${className}`.trim();

  return (
    <img
      src={src}
      alt={name}
      loading="eager"
      decoding="async"
      width={size}
      height={size}
      data-dark-invert={darkInvert ? "true" : undefined}
      className={baseClass}
      draggable={false}
    />
  );
}

type DomainToolItem = {
  label: string;
  sub?: string;
  slug?: string;
  darkInvert?: boolean;
  tag?: string;
};

type DomainProjectLink = {
  name: string;
  subtitle: string;
  href: string;
  external?: boolean;
};

type StackDomain = {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  tools: DomainToolItem[];
  projects: DomainProjectLink[];
};

const STACK_DOMAINS: StackDomain[] = [
  {
    id: "ai-apis",
    number: "01",
    shortTitle: "AI APIs & Models",
    title: "AI APIs & Foundation Models",
    description:
      "Multi-model LLM integration and intelligent endpoint routing across leading proprietary and high-speed inference providers.",
    Icon: Sparkles,
    tools: [
      { label: "Anthropic Claude", sub: "Reasoning & Code", slug: "anthropic" },
      { label: "OpenAI GPT-4", sub: "General & Structured AI", slug: "openai" },
      { label: "Groq LLaMA", sub: "Ultra-Low Latency Inference", slug: "meta" },
      { label: "Google Gemini", sub: "Multimodal Generation", slug: "googlegemini" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "4-LLM Intelligent Model Router",
        href: "#work",
      },
      {
        name: "Sentinel AI",
        subtitle: "Groq-Powered Multi-Agent Pipeline",
        href: "#work",
      },
      {
        name: "AI Resume Generator",
        subtitle: "Multi-Provider ATS Optimization",
        href: "#work",
      },
    ],
  },
  {
    id: "ai-ml",
    number: "02",
    shortTitle: "AI / ML & Agents",
    title: "AI / ML & Agentic Systems",
    description:
      "Core artificial intelligence disciplines spanning retrieval-augmented generation, concurrent agent pipelines, and computer vision.",
    Icon: Brain,
    tools: [
      { label: "LLMs & Fine-Tuning", tag: "MODELS" },
      { label: "RAG Pipelines", tag: "RETRIEVAL" },
      { label: "AI Agents", tag: "MULTI-AGENT" },
      { label: "Prompt Engineering", tag: "PROMPTING" },
      { label: "NLP", tag: "TEXT AI" },
      { label: "Computer Vision", tag: "YOLOv7 / CNN" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "Vectorized Workspace RAG",
        href: "#work",
      },
      {
        name: "Sentinel AI",
        subtitle: "4-Agent Concurrent Pipeline",
        href: "#work",
      },
      {
        name: "AI Spider Drone",
        subtitle: "Multiscale CNN + YOLOv7 (98.92%)",
        href: "#research",
      },
    ],
  },
  {
    id: "languages",
    number: "03",
    shortTitle: "Languages",
    title: "Programming Languages",
    description:
      "Core programming languages powering AI backends, concurrent agent orchestration, extension tooling, and algorithms.",
    Icon: Code2,
    tools: [
      { label: "Python", sub: "AI, FastAPI & Agents", slug: "python" },
      { label: "JavaScript", sub: "VS Code Ext & Web UI", slug: "javascript" },
      { label: "C++", sub: "Algorithms & Systems", slug: "cplusplus" },
      { label: "C", sub: "Core Programming", slug: "c" },
      { label: "Java", sub: "OOP & Backend", slug: "java" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "Python FastAPI + VS Code Extension",
        href: "#work",
      },
      {
        name: "Sentinel AI",
        subtitle: "Python Concurrent Multi-Agent Core",
        href: "#work",
      },
      {
        name: "AI Resume Generator",
        subtitle: "Python Flask + Live JS Templates",
        href: "#work",
      },
    ],
  },
  {
    id: "frameworks",
    number: "04",
    shortTitle: "Frameworks & APIs",
    title: "Frameworks & Backend Stack",
    description:
      "High-throughput Python and JavaScript backend frameworks for serving LLM pipelines, OAuth flows, and PDF generation.",
    Icon: Server,
    tools: [
      { label: "FastAPI", sub: "Async AI Services", slug: "fastapi" },
      { label: "Flask", sub: "Web & Agent APIs", slug: "flask", darkInvert: true },
      { label: "Node.js", sub: "JS Runtime & Tooling", slug: "nodedotjs" },
      { label: "HTML / CSS", sub: "Responsive Web UI", slug: "html5" },
      { label: "PHP", sub: "Server-Side Web", slug: "php" },
      { label: "WeasyPrint", tag: "PDF ENGINE" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "FastAPI Model Router Backend",
        href: "#work",
      },
      {
        name: "AI Resume Generator",
        subtitle: "Flask + WeasyPrint PDF Export",
        href: "#work",
      },
      {
        name: "Sentinel AI",
        subtitle: "Flask Multi-Agent Orchestrator",
        href: "#work",
      },
    ],
  },
  {
    id: "databases",
    number: "05",
    shortTitle: "Vector & SQL DBs",
    title: "Vector & Relational Databases",
    description:
      "Vector stores for semantic codebase retrieval and relational databases for user accounts, analytics, and structured records.",
    Icon: Database,
    tools: [
      { label: "ChromaDB", tag: "VECTOR DB" },
      { label: "Pinecone", tag: "CLOUD VECTOR" },
      { label: "MySQL", sub: "Relational SQL", slug: "mysql" },
      { label: "PL/SQL", tag: "PROCEDURAL SQL" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "Vectorized Codebase Context Layer",
        href: "#work",
      },
      {
        name: "AI Resume Generator",
        subtitle: "User Auth, Admin & Analytics",
        href: "#work",
      },
      {
        name: "GitHub Repositories",
        subtitle: "Open-Source AI Builds",
        href: CONTACT.github,
        external: true,
      },
    ],
  },
  {
    id: "tools-infra",
    number: "06",
    shortTitle: "Tools & Infra",
    title: "Tools & Infrastructure",
    description:
      "Developer workflows, containerization basics, version control, and LLM observability with LangSmith.",
    Icon: Layers,
    tools: [
      { label: "Git", slug: "git" },
      { label: "GitHub", slug: "github", darkInvert: true },
      { label: "VS Code", slug: "vscode" },
      { label: "Docker (Basics)", slug: "docker" },
      { label: "LangSmith", sub: "LLM Tracing & Eval", slug: "langchain" },
    ],
    projects: [
      {
        name: "StackMind (Manthan AI)",
        subtitle: "Custom VS Code Extension",
        href: "#work",
      },
      {
        name: "GitHub Profile",
        subtitle: "github.com/zalamanthan101",
        href: CONTACT.github,
        external: true,
      },
      {
        name: "Sentinel AI",
        subtitle: "Multi-Agent Evaluation Workflow",
        href: "#work",
      },
    ],
  },
];

const STACK_MARQUEE_LOGOS: Logo[] = [
  { name: "Python", slug: "python" },
  { name: "FastAPI", slug: "fastapi" },
  { name: "Flask", slug: "flask", darkInvert: true },
  { name: "Claude", slug: "anthropic" },
  { name: "OpenAI GPT-4", slug: "openai" },
  { name: "Google Gemini", slug: "googlegemini" },
  { name: "Groq LLaMA", slug: "meta" },
  { name: "LangSmith", slug: "langchain" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "C++", slug: "cplusplus" },
  { name: "C", slug: "c" },
  { name: "Java", slug: "java" },
  { name: "HTML5", slug: "html5" },
  { name: "CSS3", slug: "css3" },
  { name: "PHP", slug: "php" },
  { name: "MySQL", slug: "mysql" },
  { name: "Docker", slug: "docker" },
  { name: "VS Code", slug: "vscode" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github", darkInvert: true },
];

type ActiveLogoCtx = {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
};
const ActiveLogoContext = React.createContext<ActiveLogoCtx>({
  activeId: null,
  setActiveId: () => {},
});

function LogoItem({ logo, tipSide = "top" }: { logo: Logo; tipSide?: "top" | "bottom" }) {
  const tipId = React.useId();
  const { activeId, setActiveId } = React.useContext(ActiveLogoContext);
  const open = activeId === tipId;
  const longPressTimer = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") {
      longPressTimer.current = window.setTimeout(() => {
        setActiveId(open ? null : tipId);
      }, 150);
    }
  };
  const clearLongPress = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  return (
    <div className="group/logo relative flex shrink-0 flex-col items-center justify-center px-6 py-3 sm:px-9">
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-3 top-1/2 h-9 -translate-y-1/2 rounded-full blur-xl transition-opacity duration-300 ${
          open ? "opacity-55" : "opacity-0"
        }`}
        style={{ background: "color-mix(in oklab, var(--accent) 45%, transparent)" }}
      />
      <button
        type="button"
        aria-label={logo.name}
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        title={logo.name}
        onMouseEnter={() => setActiveId(tipId)}
        onMouseLeave={() => setActiveId(null)}
        onFocus={() => setActiveId(tipId)}
        onBlur={() => setActiveId(null)}
        onPointerDown={handlePointerDown}
        onPointerUp={clearLongPress}
        onPointerCancel={clearLongPress}
        onPointerLeave={clearLongPress}
        className="relative grid h-9 min-w-[36px] place-items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <BrandIcon
          slug={logo.slug}
          name={logo.name}
          darkInvert={logo.darkInvert}
          mono={false}
          size={36}
          className={`opacity-85 transition-all duration-200 hover:opacity-100 hover:scale-110 ${
            logo.slug === "splunk"
              ? "h-12 w-12 scale-125"
              : logo.slug === "nmap"
                ? "h-7 w-auto max-w-[60px]"
                : "h-7 w-7 sm:h-8 sm:w-8"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            id={tipId}
            role="tooltip"
            key="tip"
            initial={{ opacity: 0, y: tipSide === "bottom" ? -6 : 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: tipSide === "bottom" ? -4 : 4, scale: 0.94 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 ${
              tipSide === "bottom" ? "top-full mt-2.5" : "bottom-full mb-2.5"
            }`}
          >
            <span
              className="relative block whitespace-nowrap rounded-full border border-accent/55 bg-background/95 px-3 py-1 font-mono text-[11px] font-medium tracking-wide backdrop-blur-xl"
              style={{
                color: "var(--accent)",
                boxShadow:
                  "0 0 0 1px color-mix(in oklab, var(--accent) 30%, transparent), 0 10px 28px -10px color-mix(in oklab, var(--accent) 70%, transparent)",
              }}
            >
              {logo.name}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function MarqueeRow({
  logos,
  reverse,
  paused,
  reducedMotion,
}: {
  logos: Logo[];
  reverse?: boolean;
  paused: boolean;
  reducedMotion: boolean;
}) {
  const tipSide = reverse ? "bottom" : "top";
  if (reducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-1 py-1">
        {logos.map((l) => (
          <LogoItem key={l.slug} logo={l} tipSide={tipSide} />
        ))}
      </div>
    );
  }
  const track = [...logos, ...logos];
  return (
    <div className="marquee-wrap relative overflow-x-clip overflow-y-visible">
      <div
        className={`marquee-track flex w-max items-center ${
          reverse ? "animate-marquee-reverse-slow" : "animate-marquee-slow"
        }`}
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {track.map((l, i) => (
          <LogoItem key={`${l.slug}-${i}`} logo={l} tipSide={tipSide} />
        ))}
      </div>
    </div>
  );
}

function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const onDocPointer = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (el && !el.contains(e.target as Node)) setActiveId(null);
    };
    document.addEventListener("pointerdown", onDocPointer);
    return () => document.removeEventListener("pointerdown", onDocPointer);
  }, [activeId]);

  const selectDomain = (idx: number) => {
    const next = (idx + STACK_DOMAINS.length) % STACK_DOMAINS.length;
    setActiveIndex(next);
    const btn = tabRefs.current[next];
    if (btn && window.innerWidth < 1024) {
      btn.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
    }
  };

  const activeDomain = STACK_DOMAINS[activeIndex];
  const paused = tabHidden;
  const totalToolsCount = STACK_DOMAINS.reduce((acc, d) => acc + d.tools.length, 0);

  return (
    <ActiveLogoContext.Provider value={{ activeId, setActiveId }}>
      <Scroll3DSection
        id="skills"
        ariaLabelledby="stack-title"
        className="!py-14 md:!py-16"
        backdrop={<div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-30" />}
      >
        <div ref={sectionRef} className="relative">
          <SectionLabel number="03" title="Technical Skills" />

          {/* Header + Summary Metric Cards */}
          <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                <span>// &lt;/&gt;</span>
                <span>Technical Stack</span>
              </div>
              <h2
                id="stack-title"
                className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl"
              >
                Stack &amp; <span className="italic font-light text-accent">Tools</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Languages, LLM APIs, RAG pipelines, frameworks, and tools I use to build and ship AI systems.
              </p>
              <div aria-hidden className="mt-3 h-[2px] w-14 rounded-full bg-accent/80" />
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:shrink-0">
              <div className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-[#0b0d11]/90 px-3 py-2.5 sm:px-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Layers size={15} />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-sm font-bold text-foreground sm:text-base">
                    0{STACK_DOMAINS.length}
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Domains
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-[#0b0d11]/90 px-3 py-2.5 sm:px-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Cpu size={15} />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-sm font-bold text-foreground sm:text-base">
                    {totalToolsCount}+
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Skills
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-[#0b0d11]/90 px-3 py-2.5 sm:px-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Code2 size={15} />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-sm font-bold text-foreground sm:text-base">
                    0{PROJECTS.length}
                  </div>
                  <div className="truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Projects
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Angled Domain Navigation Strip */}
          <div className="mb-5 flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => selectDomain(activeIndex - 1)}
              aria-label="Previous skill domain"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border/80 bg-[#0a0c10] text-muted-foreground transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronLeft size={16} />
            </button>

            <div
              role="tablist"
              aria-label="Technical stack domains"
              className="no-scrollbar flex flex-1 items-stretch gap-3 overflow-x-auto px-2 py-2 lg:grid lg:grid-cols-6 lg:overflow-visible"
            >
              {STACK_DOMAINS.map((domain, idx) => {
                const isSelected = idx === activeIndex;
                const TabIcon = domain.Icon;
                return (
                  <button
                    key={domain.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${domain.id}`}
                    id={`tab-${domain.id}`}
                    onClick={() => selectDomain(idx)}
                    className={`group relative min-w-[155px] shrink-0 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 lg:min-w-0 -skew-x-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? "scale-[1.03] border-accent bg-gradient-to-b from-accent/20 via-accent/10 to-[#0a0c10] shadow-[0_0_24px_-8px_color-mix(in_oklab,var(--accent)_65%,transparent)]"
                        : "border-border/75 bg-[#0b0d11]/85 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-[#101319]"
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center gap-2 text-center skew-x-12">
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-lg border transition-colors ${
                          isSelected
                            ? "border-accent/50 bg-accent/15 text-accent"
                            : "border-border/70 bg-background/70 text-muted-foreground group-hover:border-accent/35 group-hover:text-accent"
                        }`}
                      >
                        <TabIcon size={16} />
                      </span>
                      <span
                        className={`line-clamp-2 font-sans text-xs font-medium leading-tight transition-colors ${
                          isSelected
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {domain.shortTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => selectDomain(activeIndex + 1)}
              aria-label="Next skill domain"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border/80 bg-[#0a0c10] text-muted-foreground transition-colors hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Selected Domain Panel */}
          <div
            className="relative overflow-hidden rounded-2xl border border-accent/35 bg-[#080a0d] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
            style={{
              boxShadow:
                "0 0 0 1px color-mix(in oklab, var(--accent) 18%, transparent), 0 24px 60px -24px rgba(0, 0, 0, 0.9)",
            }}
          >
            {/* Top and bottom subtle orange highlight lines */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent/70 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-16 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Atmospheric Visual Column (secondary framing element) */}
              <div className="relative hidden overflow-hidden border-r border-border/50 bg-[#050507] lg:col-span-3 lg:block">
                <img
                  src={stackBackdrop}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="h-full w-full object-cover object-center opacity-80"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080a0d]/35 to-[#080a0d]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[#080a0d] via-transparent to-[#080a0d]/45"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground/80">
                  <span>MODULE // {activeDomain.number}</span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Main Domain Details, Tools & Project Cross-Links */}
              <div className="p-5 sm:p-6 lg:col-span-9">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeDomain.id}
                    id={`panel-${activeDomain.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${activeDomain.id}`}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
                  >
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-border/60 pb-3.5">
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                          DOMAIN {activeDomain.number}
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                          {activeDomain.title}
                        </h3>
                        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {activeDomain.description}
                        </p>
                      </div>

                      <div aria-hidden className="hidden items-center gap-1 pt-1 sm:flex">
                        {[...Array(6)].map((_, i) => (
                          <span
                            key={i}
                            className={`h-3 w-1.5 -skew-x-12 rounded-[1px] ${
                              i <= activeIndex ? "bg-accent/85" : "bg-accent/25"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                      {/* Left: Tools & Technologies */}
                      <div className="lg:col-span-7">
                        <div className="mb-2.5 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-foreground/90 sm:text-sm sm:normal-case sm:tracking-normal">
                          <Layers size={14} className="text-accent" />
                          <span>Tools &amp; Technologies</span>
                        </div>

                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {activeDomain.tools.map((tool) => (
                            <div
                              key={tool.label}
                              className="group/tool flex items-center justify-between gap-2 rounded-xl border border-border/75 bg-[#0d1016]/90 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-[#12161f]"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                {tool.slug ? (
                                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-border/60 bg-background/70 p-1">
                                    <BrandIcon
                                      slug={tool.slug}
                                      name={tool.label}
                                      darkInvert={tool.darkInvert}
                                      size={20}
                                      mono={false}
                                      className={
                                        tool.slug === "nmap" || tool.slug === "splunk"
                                          ? "h-5 w-auto max-w-[26px] scale-115"
                                          : "h-4.5 w-4.5"
                                      }
                                    />
                                  </span>
                                ) : (
                                  <span className="inline-flex h-6 shrink-0 items-center rounded-md border border-accent/30 bg-accent/10 px-2 font-mono text-[10px] font-semibold tracking-wider text-accent">
                                    {tool.tag ?? "CORE"}
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <div className="truncate font-sans text-xs font-medium text-foreground sm:text-[13px]">
                                    {tool.label}
                                  </div>
                                  {tool.sub && (
                                    <div className="truncate font-mono text-[10px] text-muted-foreground">
                                      {tool.sub}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Used in Projects */}
                      <div className="lg:col-span-5">
                        <div className="mb-2.5 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-foreground/90 sm:text-sm sm:normal-case sm:tracking-normal">
                          <Folder size={14} className="text-accent" />
                          <span>Used in Projects</span>
                        </div>

                        <div className="space-y-2">
                          {activeDomain.projects.map((proj) => (
                            <a
                              key={`${activeDomain.id}-${proj.name}`}
                              href={proj.href}
                              target={proj.external ? "_blank" : undefined}
                              rel={proj.external ? "noopener noreferrer" : undefined}
                              className="group/proj flex items-center justify-between gap-2.5 rounded-xl border border-border/75 bg-[#0d1016]/90 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-[#12161f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition-colors group-hover/proj:border-accent/50 group-hover/proj:bg-accent/15">
                                  <Folder size={13} />
                                </span>
                                <div className="min-w-0">
                                  <div className="truncate font-sans text-xs font-semibold text-foreground sm:text-[13px]">
                                    {proj.name}
                                  </div>
                                  <div className="truncate font-mono text-[10px] text-muted-foreground">
                                    {proj.subtitle}
                                  </div>
                                </div>
                              </div>
                              <ArrowUpRight
                                size={14}
                                className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover/proj:-translate-y-0.5 group-hover/proj:translate-x-0.5 group-hover/proj:text-accent"
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Single-Line Infinite Technology Marquee */}
          <div
            onMouseLeave={() => setActiveId(null)}
            className="relative mt-5 flex items-center gap-3 rounded-full border border-border/80 bg-[#080a0d]/95 px-4 py-1.5 sm:px-6"
          >
            <span
              aria-hidden
              className="hidden select-none font-mono text-sm tracking-widest text-accent/80 sm:inline"
            >
              &laquo;
            </span>
            <div className="min-w-0 flex-1 overflow-x-clip overflow-y-visible">
              <MarqueeRow
                logos={STACK_MARQUEE_LOGOS}
                paused={paused}
                reducedMotion={reducedMotion}
              />
            </div>
            <span
              aria-hidden
              className="hidden select-none font-mono text-sm tracking-widest text-accent/80 sm:inline"
            >
              &raquo;
            </span>
          </div>

          {reducedMotion && (
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Reduced motion enabled — static technology strip
            </p>
          )}
        </div>
      </Scroll3DSection>
    </ActiveLogoContext.Provider>
  );
}


/* -------------------- PAGE -------------------- */

function HomePage() {
  const { palette } = useTheme();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      els.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    document.documentElement.classList.add("anim-ready");
    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) {
        el.classList.add("is-inview");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -20px 0px", threshold: 0.04 },
    );

    els.forEach((el) => io.observe(el));

    let fallbackTimer: number | undefined;
    const onScrollFallback = () => {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = window.setTimeout(() => {
        const currH = window.innerHeight || 900;
        els.forEach((el) => {
          if (!el.classList.contains("is-inview") && el.getBoundingClientRect().top < currH * 0.98) {
            el.classList.add("is-inview");
            io.unobserve(el);
          }
        });
      }, 140);
    };
    let scrollAnimRaf = 0;
    const cancelSmoothScroll = () => {
      if (scrollAnimRaf) {
        cancelAnimationFrame(scrollAnimRaf);
        scrollAnimRaf = 0;
      }
    };
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length <= 1) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();

      cancelSmoothScroll();
      const startY = window.scrollY;
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      const headerOffset = hash === "#home" ? 0 : 72;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const destY = Math.max(0, Math.min(maxScroll, targetTop - headerOffset));
      const distance = Math.abs(destY - startY);

      if (distance < 4) {
        history.replaceState(null, "", hash);
        return;
      }

      const duration = Math.min(950, Math.max(480, 420 + distance * 0.14));
      const startTime = performance.now();
      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = easeInOutCubic(progress);
        window.scrollTo(0, startY + (destY - startY) * eased);
        if (progress < 1) {
          scrollAnimRaf = requestAnimationFrame(step);
        } else {
          scrollAnimRaf = 0;
          history.replaceState(null, "", hash);
        }
      };

      scrollAnimRaf = requestAnimationFrame(step);
    };
    document.addEventListener("click", onAnchorClick);
    window.addEventListener("wheel", cancelSmoothScroll, { passive: true });
    window.addEventListener("touchmove", cancelSmoothScroll, { passive: true });
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    window.addEventListener("hashchange", onScrollFallback);
    window.addEventListener("resize", onScrollFallback, { passive: true });

    return () => {
      io.disconnect();
      cancelSmoothScroll();
      window.clearTimeout(fallbackTimer);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("wheel", cancelSmoothScroll);
      window.removeEventListener("touchmove", cancelSmoothScroll);
      window.removeEventListener("scroll", onScrollFallback);
      window.removeEventListener("hashchange", onScrollFallback);
      window.removeEventListener("resize", onScrollFallback);
      document.documentElement.classList.remove("anim-ready");
    };
  }, []);

  return (
    <main className="relative overflow-x-clip">
      <ScrollProgress />
      <Header />
      <SocialRail />
      <CursorGlow />
      <div className="pointer-events-none fixed inset-0 z-[9995] hidden md:block">
        <GlowCursor
          color={palette.hex}
          secondaryColor={palette.secondary}
          intensity={0.9}
          trailWidth={2.5}
          linger={0.92}
          glow={0.9}
          hotspot={0.55}
          followSpeed={0.88}
          clickBurst={false}
          quality="low"
          maxDevicePixelRatio={1}
          theme="dark"
        />
      </div>
      <TargetCursor
        targetSelector="a, button, [role='button'], [data-cursor='pointer'], summary, select"
        cursorColor={palette.hex}
        cursorColorOnTarget={palette.soft}
        blendMode="normal"
        spinDuration={2.8}
        hoverDuration={0.14}
        size={30}
        cornerSize={9}
        thickness={2}
        padding={6}
        dotSize={4}
        clickEffect={false}
        showLabel={false}
        hideDefaultCursor
      />
      <Hero />
      <About />
      <Education />
      <TechStack />
      <Work />
      <Achievements />
      <Research />
      <Journey />
      <Stats />
      <Contact />
    </main>
  );
}
