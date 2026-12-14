import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Download,
  Heart,
  Send,
  Sparkles,
  Star,
  X,
} from "lucide-react";

/* -------------------- MANTHAN AI ASSISTANT (NEMO COMPANION) -------------------- */

type ChatAction = { label: string; href: string; external?: boolean; download?: boolean };
type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
  actions?: ChatAction[];
};

const QUICK_PROMPTS = [
  "Projects",
  "Tech Stack",
  "Research Paper",
  "Hackathon",
  "Education",
  "Contact & CV",
];

function getAssistantReply(raw: string): { text: string; actions?: ChatAction[] } {
  const q = raw.toLowerCase();

  if (q.includes("stackmind") || q.includes("manthan ai") || q.includes("extension")) {
    return {
      text: "StackMind (Manthan AI) is a multi-model AI coding assistant integrating 4 LLMs (Claude, GPT-4, Groq LLaMA, Gemini) with complexity-based routing, a vectorized workspace RAG pipeline, and a custom VS Code extension.",
      actions: [
        { label: "Live Demo", href: "https://manthan-ai-phi.vercel.app", external: true },
        { label: "GitHub Repo", href: "https://github.com/zalamanthan101/manthan_ai", external: true },
      ],
    };
  }

  if (q.includes("sentinel") || q.includes("hackathon") || q.includes("da-iict") || q.includes("unstop") || q.includes("award")) {
    return {
      text: "Sentinel AI achieved Top 10 Finalist nationally at the DA-IICT Hackathon (Unstop). It runs a 4-agent concurrent pipeline (Parser, Matcher, Normalizer, Inquisitor) on Flask + Groq to compare resumes against job descriptions.",
      actions: [{ label: "View Achievements", href: "#achievements" }],
    };
  }

  if (q.includes("resume generator") || q.includes("weasyprint") || q.includes("builder")) {
    return {
      text: "AI Resume Generator is a full-stack Flask + WeasyPrint platform featuring 9 live-preview templates, multi-provider AI (Groq, OpenAI, Gemini), smart PDF/DOCX/TXT import, email-OTP & Google OAuth login, and an admin analytics panel.",
      actions: [
        { label: "GitHub Repo", href: "https://github.com/zalamanthan101/Ai-resume-generator", external: true },
      ],
    };
  }

  if (q.includes("research") || q.includes("paper") || q.includes("drone") || q.includes("yolo") || q.includes("icmotarss") || q.includes("iferp")) {
    return {
      text: "Manthan's paper 'AI-Enabled Spider Drone System for Real-Time Weed Eradication in Wheat Fields' was accepted & presented at ICMOTARSS-2026 (IFERP 3rd International Conference). It combines a CDPR Spider Drone, Multiscale CNN + YOLOv7 (98.92% accuracy), and a fuzzy PID controller.",
      actions: [{ label: "View Research", href: "#research" }],
    };
  }

  if (q.includes("project") || q.includes("work") || q.includes("build")) {
    return {
      text: "He has built 8+ projects across AI Agents, Full-Stack AI, Computer Vision, and Systems — led by StackMind (4-LLM coding assistant), Sentinel AI (DA-IICT Top 10), AI Resume Generator, and the AI Spider Drone.",
      actions: [
        { label: "Browse Projects", href: "#work" },
        { label: "StackMind Live", href: "https://manthan-ai-phi.vercel.app", external: true },
      ],
    };
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("llm") || q.includes("python") || q.includes("rag")) {
    return {
      text: "Core stack: Python, JavaScript, C++, C, Java • AI/ML: LLMs, RAG, AI Agents, Prompt Engineering, Fine-tuning, NLP, Computer Vision • APIs: Claude, GPT-4, Groq LLaMA, Gemini • Frameworks & DBs: FastAPI, Flask, Node.js, ChromaDB, Pinecone, MySQL, LangSmith.",
      actions: [{ label: "Explore Tech Stack", href: "#skills" }],
    };
  }

  if (q.includes("edu") || q.includes("college") || q.includes("university") || q.includes("lj") || q.includes("msc") || q.includes("degree")) {
    return {
      text: "Manthan is a Final Year MSc. IT (Integrated) student at LJ University, Ahmedabad (2024 – 2027), after completing 12th Commerce (Gujarat Board, 2023 – 2024).",
      actions: [{ label: "View Education", href: "#education" }],
    };
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("cv") || q.includes("resume") || q.includes("linkedin") || q.includes("github")) {
    return {
      text: "Reach Manthan at makwanamanthan616@gmail.com or +91 8238231604 (Ahmedabad, Gujarat). You can download his resume or send a direct message in the Contact section.",
      actions: [
        { label: "Download CV", href: "/Manthan_Makwana_Resume.pdf", download: true },
        { label: "Contact Form", href: "#contact" },
        { label: "GitHub", href: "https://github.com/zalamanthan101", external: true },
      ],
    };
  }

  return {
    text: "Hi! I'm Manthan's portfolio assistant. Ask me about his AI projects (StackMind, Sentinel AI, AI Resume Generator), ICMOTARSS-2026 research paper, tech stack, LJ University education, or how to contact him.",
    actions: [
      { label: "Projects", href: "#work" },
      { label: "Download CV", href: "/Manthan_Makwana_Resume.pdf", download: true },
    ],
  };
}

export function FloatingSentinelBot() {
  const botRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm Manthan AI — ask me about Manthan's LLM systems, RAG pipelines, hackathon projects, research paper, or resume.",
      actions: [
        { label: "StackMind Live", href: "https://manthan-ai-phi.vercel.app", external: true },
        { label: "Download CV", href: "/Manthan_Makwana_Resume.pdf", download: true },
      ],
    },
  ]);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; type: "heart" | "star" }[]>([]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 18 });

  const rotateY = useTransform(smoothX, [-1, 1], [-26, 26]);
  const rotateX = useTransform(smoothY, [-1, 1], [20, -20]);
  const headTiltZ = useTransform(smoothX, [-1, 1], [-6, 6]);

  const faceX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const faceY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const pupilX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const pupilY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const handLeftY = useTransform(smoothY, [-1, 1], [6, -6]);
  const handRightY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const antennaWiggle = useTransform(smoothX, [-1, 1], [-15, 15]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 130);
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth / 2)));
      const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight / 2)));

      mouseX.set(normX);
      mouseY.set(normY);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen]);

  const askQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getAssistantReply(trimmed);
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, role: "user", text: trimmed },
      { id: `b-${now + 1}`, role: "bot", text: reply.text, actions: reply.actions },
    ]);
    setInput("");
  };

  const handleNemoClick = () => {
    setIsClicked(true);
    setChatOpen((prev) => !prev);
    setTimeout(() => setIsClicked(false), 900);

    const baseId = Date.now();
    const newSparkles = [
      { id: baseId + 1, x: (Math.random() - 0.5) * 50, y: -20, type: "heart" as const },
      { id: baseId + 2, x: (Math.random() - 0.5) * 60, y: -45, type: "star" as const },
      { id: baseId + 3, x: (Math.random() - 0.5) * 40, y: -30, type: "heart" as const },
    ];
    setSparkles((prev) => [...prev, ...newSparkles]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.some((ns) => ns.id === s.id)));
    }, 1400);
  };

  return (
    <aside
      aria-label="Manthan AI Assistant"
      className="fixed bottom-4 right-4 z-50 select-none pointer-events-auto font-mono"
    >
      {/* Interactive Assistant Popover */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[310px] sm:w-[350px] overflow-hidden rounded-2xl border border-accent/45 bg-[#060c09]/95 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.95)] backdrop-blur-xl font-sans"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-accent/20 bg-[#0a140e] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-lg border border-accent/40 bg-accent/15 text-accent">
                  <Bot size={15} />
                </span>
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F5F7F5]">
                    <span>Manthan AI</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-wider text-[#929A96]">
                    Portfolio Assistant
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close assistant"
                className="grid h-7 w-7 place-items-center rounded-lg border border-border/70 text-[#929A96] transition-colors hover:border-accent/50 hover:text-accent cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-[260px] space-y-3 overflow-y-auto p-3.5 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-3 py-2 leading-relaxed ${
                      m.role === "user"
                        ? "bg-accent text-[#050807] font-medium"
                        : "border border-accent/20 bg-[#0b150f] text-[#E6ECE8]"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.actions && m.actions.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.actions.map((act) => (
                        <a
                          key={`${m.id}-${act.label}`}
                          href={act.href}
                          target={act.external ? "_blank" : undefined}
                          rel={act.external ? "noopener noreferrer" : undefined}
                          download={act.download || undefined}
                          onClick={() => {
                            if (!act.external && !act.download) setChatOpen(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-accent/35 bg-accent/10 px-2 py-1 font-mono text-[10px] font-medium text-accent transition-colors hover:bg-accent/20"
                        >
                          {act.download ? <Download size={10} /> : <ArrowUpRight size={10} />}
                          <span>{act.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-accent/15 bg-[#08100b] px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className="rounded-full border border-accent/25 bg-[#0c1811] px-2.5 py-0.5 font-mono text-[10px] text-[#D5DDD8] transition-colors hover:border-accent/60 hover:text-accent cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-accent/20 bg-[#050a07] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, CV..."
                className="min-w-0 flex-1 rounded-lg border border-border/80 bg-[#0b130e] px-3 py-1.5 text-xs text-[#F5F7F5] outline-none focus:border-accent"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-[#050807] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        ref={botRef}
        drag
        dragMomentum={false}
        dragElastic={0.08}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleNemoClick}
        title="Click to open Manthan AI Assistant or drag me around!"
        className="relative ml-auto flex h-24 w-24 sm:h-28 sm:w-28 cursor-pointer items-center justify-center active:cursor-grabbing"
        style={{ perspective: 1000 }}
      >
        {/* Cute Name Badge Tag floating above Nemo */}
        <AnimatePresence>
          {(isHovered || isClicked || !chatOpen) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 4 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute -top-2 z-30 flex items-center gap-1 rounded-full border border-accent/50 bg-[#0c1220]/95 px-2.5 py-0.5 shadow-lg backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-display font-extrabold text-[9.5px] tracking-widest text-accent uppercase">
                {chatOpen ? "CLOSE" : "ASK AI"}
              </span>
              <Sparkles size={9} className="text-accent" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Hearts & Stars Particle Burst */}
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            initial={{ y: 10, opacity: 1, scale: 0.5 }}
            animate={{ y: s.y - 50, opacity: 0, scale: 1.4 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ x: s.x }}
            className="pointer-events-none absolute top-0 z-30 filter drop-shadow-[0_2px_8px_rgba(244,63,94,0.7)]"
          >
            {s.type === "heart" ? (
              <Heart size={16} fill="#f43f5e" className="text-rose-500" />
            ) : (
              <Star size={14} fill="#fbbf24" className="text-amber-400" />
            )}
          </motion.div>
        ))}

        {/* 3D Floating Head Container with mouse tracking */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            rotateZ: headTiltZ,
            transformStyle: "preserve-3d",
          }}
          animate={{
            y: isClicked ? [0, -12, 0] : isHovered ? [0, -5, 0] : [0, -6, 0],
          }}
          transition={{
            y: {
              duration: isClicked ? 0.42 : 3,
              repeat: isClicked ? 2 : Infinity,
              ease: "easeInOut",
            },
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          <motion.div
            style={{ y: handLeftY }}
            animate={{
              y: isHovered || isClicked ? [-4, 4, -4] : [0, 5, 0],
              rotate: isHovered || isClicked ? [-8, 12, -8] : 0,
            }}
            transition={{
              y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 0.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-0.5 top-12 sm:top-14 z-10 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-accent/60 bg-gradient-to-br from-[#24334a] to-[#0d1420] shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          >
            <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
          </motion.div>

          <motion.div
            style={{ y: handRightY }}
            animate={{
              y: isHovered || isClicked ? [-6, 2, -6] : [0, -5, 0],
              rotate: isHovered || isClicked ? [0, 28, -12, 28, 0] : 0,
            }}
            transition={{
              y: { duration: isHovered || isClicked ? 1 : 2.4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: isHovered || isClicked ? 0.7 : 0, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-0.5 top-12 sm:top-14 z-10 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-accent/60 bg-gradient-to-br from-[#24334a] to-[#0d1420] shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
          >
            <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
          </motion.div>

          <svg
            viewBox="0 0 240 240"
            className="h-full w-full overflow-visible filter drop-shadow-[0_16px_35px_rgba(0,0,0,0.7)]"
          >
            <defs>
              <linearGradient id="nemoHelmetGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2c3c54" />
                <stop offset="40%" stopColor="#192333" />
                <stop offset="85%" stopColor="#0e1522" />
                <stop offset="100%" stopColor="#080c14" />
              </linearGradient>

              <linearGradient id="nemoVisorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#050a14" />
                <stop offset="100%" stopColor="#020408" />
              </linearGradient>

              <filter id="nemoNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <motion.g style={{ rotate: antennaWiggle, transformOrigin: "120px 40px" }}>
              <path
                d="M 120 40 Q 118 25 120 14"
                stroke="var(--accent)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <circle
                cx="120"
                cy="11"
                r="7.5"
                fill="var(--accent)"
                className="animate-pulse"
                filter="url(#nemoNeonGlow)"
              />
              <circle cx="118" cy="9" r="2" fill="#ffffff" />
            </motion.g>

            <rect
              x="14"
              y="92"
              width="16"
              height="40"
              rx="8"
              fill="#1a2538"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <circle cx="22" cy="112" r="3.5" fill="var(--accent)" />

            <rect
              x="210"
              y="92"
              width="16"
              height="40"
              rx="8"
              fill="#1a2538"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <circle cx="218" cy="112" r="3.5" fill="var(--accent)" />

            <rect
              x="28"
              y="36"
              width="184"
              height="154"
              rx="68"
              fill="url(#nemoHelmetGrad)"
              stroke="rgba(255,255,255,0.24)"
              strokeWidth="2"
            />

            <rect
              x="44"
              y="56"
              width="152"
              height="114"
              rx="48"
              fill="url(#nemoVisorGrad)"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />

            <path
              d="M 58 68 Q 120 58 182 68 Q 152 78 58 78 Z"
              fill="rgba(255, 255, 255, 0.16)"
            />

            <motion.g style={{ x: faceX, y: faceY }}>
              <ellipse
                cx="76"
                cy="140"
                rx="12"
                ry="6"
                fill="#f43f5e"
                opacity={isHovered || isClicked ? 0.95 : 0.7}
              />
              <ellipse
                cx="164"
                cy="140"
                rx="12"
                ry="6"
                fill="#f43f5e"
                opacity={isHovered || isClicked ? 0.95 : 0.7}
              />

              {(isHovered || isClicked || chatOpen) && (
                <path
                  d="M 112 136 Q 120 144 128 136"
                  stroke="var(--accent)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  filter="url(#nemoNeonGlow)"
                />
              )}

              {isHovered || isClicked || chatOpen ? (
                <>
                  <path
                    d="M 80 120 Q 98 94 116 120"
                    stroke="var(--accent)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    fill="none"
                    filter="url(#nemoNeonGlow)"
                  />
                  <path
                    d="M 124 120 Q 142 94 160 120"
                    stroke="var(--accent)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    fill="none"
                    filter="url(#nemoNeonGlow)"
                  />
                </>
              ) : (
                <g
                  style={{
                    transformOrigin: "120px 114px",
                    transform: isBlinking ? "scaleY(0.06)" : "scaleY(1)",
                    transition: "transform 0.12s ease-in-out",
                  }}
                >
                  <rect
                    x="82"
                    y="92"
                    width="30"
                    height="40"
                    rx="15"
                    fill="var(--accent)"
                    filter="url(#nemoNeonGlow)"
                  />
                  <rect
                    x="128"
                    y="92"
                    width="30"
                    height="40"
                    rx="15"
                    fill="var(--accent)"
                    filter="url(#nemoNeonGlow)"
                  />

                  <motion.g style={{ x: pupilX, y: pupilY }}>
                    <circle cx="98" cy="108" r="6" fill="#ffffff" />
                    <circle cx="144" cy="108" r="6" fill="#ffffff" />
                    <circle cx="92" cy="118" r="2.5" fill="#ffffff" opacity="0.85" />
                    <circle cx="138" cy="118" r="2.5" fill="#ffffff" opacity="0.85" />
                  </motion.g>
                </g>
              )}
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>
    </aside>
  );
}
