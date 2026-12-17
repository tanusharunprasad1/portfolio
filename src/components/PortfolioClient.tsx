"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Globe,
  LayoutGrid,
  Link2,
  List,
  Menu,
  Moon,
  Network,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOOLBOX,
  TOPICS,
  type ProjectCategory,
} from "@/data/portfolio";

import { useForm, ValidationError } from "@formspree/react";
import LiveDemo from "@/components/LiveDemo";

type ModalTab = "Overview" | "Highlights" | "Stack" | "Live Demo";

const SPECIALTIES = [
  {
    title: "Website Development",
    description:
      "Responsive, fast web apps using Next.js, React, TypeScript, Tailwind CSS, and REST/GraphQL APIs.",
    icon: Globe,
    tint: "bg-baby-soft dark:bg-baby/15 text-baby-deep dark:text-baby",
  },
  {
    title: "AI/ML Harness Engineering",
    description:
      "Evaluation runners, benchmark pipelines, guardrails, prompt/agent sandboxes, and reproducible experiment tracking.",
    icon: Cpu,
    tint: "bg-accent/10 text-accent",
  },
  {
    title: "Testing & Bugproofing",
    description:
      "Unit, integration, E2E, and regression test suites with edge-case fuzzing and automated CI quality gates.",
    icon: ShieldCheck,
    tint: "bg-accent/10 text-accent",
  },
  {
    title: "Networking",
    description:
      "TCP/IP fundamentals, HTTP/DNS, socket programming, packet inspection, latency profiling, and secure topologies.",
    icon: Network,
    tint: "bg-baby-soft dark:bg-baby/15 text-baby-deep dark:text-baby",
  },
];

export default function PortfolioClient() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const [scrollPct, setScrollPct] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [modalTab, setModalTab] = useState<ModalTab>("Overview");

  const [activeSkillTab, setActiveSkillTab] = useState(Object.keys(TOOLBOX)[0]);
  const [openExpIdx, setOpenExpIdx] = useState<number | null>(0);
  const [activeTopic, setActiveTopic] = useState(TOPICS[0]);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const [formState, handleFormSubmit] = useForm("xkjbzaov");

  const showToast = useCallback((msg: string) => setToast(msg), []);

  useEffect(() => {
    if (formState.succeeded) showToast("Message sent to Tanush!");
  }, [formState.succeeded, showToast]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % PROFILE.rotatingWords.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const top = document.documentElement.scrollTop;
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollPct(h > 0 ? Math.min(100, (top / h) * 100) : 0);
      for (const sec of ["work", "about", "contact"]) {
        const el = document.getElementById(sec);
        if (el && el.getBoundingClientRect().top <= 200) setActiveSection(sec);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest(".spotlight-card") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onPointer);
    return () => document.removeEventListener("pointermove", onPointer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
        setCmdQuery("");
      } else if (e.key === "Escape") {
        setModalIdx(null);
        setCmdOpen(false);
      } else if (modalIdx !== null) {
        if (e.key === "ArrowRight") {
          setModalIdx((i) => ((i ?? 0) + 1) % PROJECTS.length);
          setModalTab("Overview");
        } else if (e.key === "ArrowLeft") {
          setModalIdx((i) => ((i ?? 0) - 1 + PROJECTS.length) % PROJECTS.length);
          setModalTab("Overview");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalIdx]);

  const copyText = async (str: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(str);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = str;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(msg);
  };

  const handleToggleTheme = () => {
    setDark((d) => {
      showToast(!d ? "Carbon Dark mode" : "Ice Light mode");
      return !d;
    });
  };

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const selectedProject = modalIdx !== null ? PROJECTS[modalIdx] : null;

  const cmdItems = [
    { label: "Go to Featured Projects", group: "Navigation", action: () => { location.hash = "#work"; } },
    { label: "Go to About & Toolbox", group: "Navigation", action: () => { location.hash = "#about"; } },
    { label: "Go to Contact", group: "Navigation", action: () => { location.hash = "#contact"; } },
    { label: "Toggle Carbon Dark / Ice Light", group: "Theme", action: handleToggleTheme },
    { label: "Copy Email Address", group: "Actions", action: () => copyText(PROFILE.email, `Copied ${PROFILE.email}`) },
    { label: "Copy Phone Number", group: "Actions", action: () => copyText(PROFILE.phone, `Copied ${PROFILE.phone}`) },
    ...PROJECTS.map((p, idx) => ({
      label: `Run Demo: ${p.title}`,
      group: "Projects",
      action: () => { setModalIdx(idx); setModalTab("Live Demo"); },
    })),
  ].filter(
    (i) =>
      i.label.toLowerCase().includes(cmdQuery.toLowerCase()) ||
      i.group.toLowerCase().includes(cmdQuery.toLowerCase())
  );



  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_78%_58%_at_50%_0%,#000_45%,transparent_100%)]" />
        <div className="absolute -top-44 left-[28%] -translate-x-1/2 w-[620px] h-[380px] rounded-full bg-baby/25 dark:bg-baby/15 blur-[110px]" />
        <div className="absolute -top-32 right-[10%] w-[520px] h-[340px] rounded-full bg-accent/15 dark:bg-accent/20 blur-[115px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border-light/80 dark:border-border-dark/80 bg-surface-light/85 dark:bg-surface-dark/85 backdrop-blur-xl">
        <div className="h-[3px] w-full racing-stripe opacity-90" />
        <div className="h-[2px] bg-accent transition-[width] duration-75" style={{ width: `${scrollPct}%` }} />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-sm sm:text-base shrink-0">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12] text-xs font-bold shadow-sm ring-2 ring-accent/70">
              {PROFILE.initials}
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-border-light dark:border-border-dark bg-white/75 dark:bg-card-dark/80 text-sm text-[#475569] dark:text-[#94A3B8]">
            {["work", "about", "contact"].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                className={`px-3.5 py-1.5 rounded-full capitalize transition-colors ${
                  activeSection === sec
                    ? "text-[#0F172A] bg-baby/30 dark:text-white dark:bg-baby/20"
                    : "hover:text-[#0F172A] dark:hover:text-white"
                }`}
              >
                {sec}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => { setCmdOpen(true); setCmdQuery(""); }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-light dark:border-border-dark bg-card-light/90 dark:bg-card-dark/90 text-xs text-[#475569] dark:text-[#94A3B8] hover:border-baby-deep dark:hover:border-baby transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-baby-soft dark:bg-white/10 text-baby-deep dark:text-baby text-[10px] font-semibold">⌘K</kbd>
            </button>
            <button
              onClick={handleToggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-card-light/90 dark:bg-card-dark/90 hover:border-accent/60 transition-colors"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button onClick={() => setCmdOpen(true)} aria-label="Search" className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
              <Search className="w-4 h-4" />
            </button>
            <button onClick={handleToggleTheme} aria-label="Toggle dark mode" className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" className="p-2 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border-light dark:border-border-dark px-5 py-4 flex flex-col gap-3 text-sm bg-surface-light dark:bg-surface-dark">
            <a href="#work" onClick={() => setMenuOpen(false)} className="py-1.5">Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="py-1.5">About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-1.5">Contact</a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-24 sm:pb-24">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-baby/60 dark:border-baby/30 bg-card-light/85 dark:bg-card-dark/85 text-[#334155] dark:text-[#CBD5E1] shadow-sm mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>{PROFILE.major}</span>
            <span className="opacity-40">|</span>
            <span className="text-baby-deep dark:text-baby font-semibold">{PROFILE.location}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold tracking-[-0.03em] leading-[1.06] max-w-4xl">
            Engineering fast{" "}
            <span className="text-accent">{PROFILE.rotatingWords[wordIdx]}</span>{" "}
            with paddock precision.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] max-w-2xl leading-relaxed">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white text-sm font-semibold shadow-sm hover:bg-accent-hover transition-all"
            >
              Explore Projects
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-baby/70 dark:border-baby/40 bg-baby-soft/70 dark:bg-baby/10 text-baby-deep dark:text-baby text-sm font-semibold hover:border-baby-deep transition-colors"
            >
              Get in Touch
            </a>
            <button
              onClick={() => copyText(PROFILE.email, `Copied ${PROFILE.email}`)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span>Copy email</span>
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="spotlight-card p-5 rounded-2xl border border-border-light dark:border-border-dark bg-card-light/90 dark:bg-card-dark/90">
              <div className="h-1 w-10 rounded-full bg-baby mb-4" />
              <div className="relative z-10 flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-baby-deep dark:text-baby">Core Track 01</span>
                <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">Web + AI</span>
              </div>
              <p className="relative z-10 text-sm font-semibold">Full-Stack &amp; AI/ML Harnesses</p>
              <p className="relative z-10 mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">Modern Next.js interfaces paired with reproducible evaluation pipelines and model tooling.</p>
            </div>
            <div className="spotlight-card p-5 rounded-2xl border border-border-light dark:border-border-dark bg-card-light/90 dark:bg-card-dark/90">
              <div className="h-1 w-10 rounded-full bg-accent mb-4" />
              <div className="relative z-10 flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">Core Track 02</span>
                <span className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">QA + Net</span>
              </div>
              <p className="relative z-10 text-sm font-semibold">Bugproofing &amp; Networking</p>
              <p className="relative z-10 mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">Automated testing, fault isolation, TCP/IP diagnostics, and reliable distributed traffic.</p>
            </div>
            <button
              onClick={() => { setCmdOpen(true); setCmdQuery(""); }}
              className="spotlight-card text-left p-5 rounded-2xl border border-border-light dark:border-border-dark bg-card-light/90 dark:bg-card-dark/90 hover:border-accent/60 transition-colors"
            >
              <div className="h-1 w-10 rounded-full racing-stripe mb-4" />
              <div className="relative z-10 flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">Quick Jump</span>
                <kbd className="px-1.5 py-0.5 rounded bg-baby-soft dark:bg-white/10 text-baby-deep dark:text-baby text-[10px] font-bold">⌘K</kbd>
              </div>
              <p className="relative z-10 text-sm font-semibold">Command Palette</p>
              <p className="relative z-10 mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">Press ⌘K to filter projects, flip Carbon Dark mode, or jump straight to Contact.</p>
            </button>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-border-light dark:border-border-dark">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">Selected Work</span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-semibold tracking-tight">Featured Engineering</h2>
              <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                Four projects across my core specialties. Click any card to inspect the tabbed case study.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((category) => {
                  const count =
                    category === "All"
                      ? PROJECTS.length
                      : PROJECTS.filter((p) => p.category === category).length;
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                        active
                          ? "bg-accent text-white border-accent shadow-sm"
                          : "border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-[#475569] dark:text-[#94A3B8] hover:border-baby-deep"
                      }`}
                    >
                      <span>{category}</span>
                      <span className="opacity-75 text-[11px]">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex p-1 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
                <button
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12]"
                      : "text-[#475569] dark:text-[#94A3B8]"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12]"
                      : "text-[#475569] dark:text-[#94A3B8]"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredProjects.map((project) => {
              const idx = PROJECTS.findIndex((p) => p.id === project.id);
              return (
                <button
                  key={project.id}
                  onClick={() => { setModalIdx(idx); setModalTab("Overview"); }}
                  className={`spotlight-card group text-left rounded-2xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark hover:border-accent/70 transition-all duration-300 shadow-sm ${
                    viewMode === "grid"
                      ? "hover:-translate-y-1 flex flex-col"
                      : "flex flex-col sm:flex-row items-stretch"
                  }`}
                >
                  {viewMode === "grid" && (
                    <div className={`h-[3px] w-full ${idx % 2 === 0 ? "bg-baby" : "bg-accent"}`} />
                  )}
                  <div
                    className={`overflow-hidden bg-black/5 dark:bg-white/5 relative ${
                      viewMode === "grid"
                        ? "aspect-[4/3] w-full"
                        : "sm:w-64 aspect-[4/3] sm:aspect-auto shrink-0"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="relative z-10 p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold text-baby-deep dark:text-baby">{project.category}</span>
                        <span className="text-[#64748B] dark:text-[#94A3B8]">{project.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold tracking-tight group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] bg-baby-soft/80 dark:bg-white/10 text-[#0F172A] dark:text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 border-t border-border-light dark:border-border-dark">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-baby-deep dark:text-baby">Profile</span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-semibold tracking-tight">About Me</h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-2xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">Toolbox</h3>
                  <div className="flex flex-wrap gap-1 text-[11px]">
                    {Object.keys(TOOLBOX).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveSkillTab(tab)}
                        className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                          activeSkillTab === tab
                            ? "bg-accent text-white"
                            : "text-[#475569] dark:text-[#94A3B8]"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TOOLBOX[activeSkillTab].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium border border-baby/60 dark:border-baby/30 bg-baby-soft/60 dark:bg-baby/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-4">Specialties</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SPECIALTIES.map((cap) => {
                    const Icon = cap.icon;
                    return (
                      <div
                        key={cap.title}
                        className="spotlight-card p-5 rounded-2xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark"
                      >
                        <div className={`relative z-10 h-9 w-9 rounded-xl flex items-center justify-center mb-3 ${cap.tint}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="relative z-10 font-semibold text-sm">{cap.title}</h4>
                        <p className="relative z-10 mt-1.5 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8] mb-4">Experience &amp; Education</h3>
                <div className="space-y-2.5">
                  {EXPERIENCE.map((item, idx) => {
                    const open = openExpIdx === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenExpIdx(open ? null : idx)}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <div className="text-sm font-semibold">
                              {item.role}
                              <span className="text-[#475569] dark:text-[#94A3B8] font-normal"> · {item.company}</span>
                            </div>
                            <div className="text-xs text-baby-deep dark:text-baby font-medium mt-0.5">{item.period}</div>
                          </div>
                          <ChevronDown className={`w-4 h-4 text-[#475569] transition-transform ${open ? "rotate-180" : ""}`} />
                        </button>
                        {open && (
                          <p className="px-5 pb-4 text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                            {item.details}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 border-t border-border-light dark:border-border-dark">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">Contact</span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-semibold tracking-tight">Let&apos;s build something solid</h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                Reaching out about a full-time engineering role, contract project, web build, or AI/ML harness collaboration? Pick a topic and drop a note.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col items-start gap-2.5">
                <button
                  onClick={() => copyText(PROFILE.email, `Copied ${PROFILE.email}`)}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-baby/60 dark:border-baby/30 bg-card-light dark:bg-card-dark text-sm font-medium hover:border-accent/70 transition-colors shadow-sm"
                >
                  <Copy className="w-4 h-4 text-accent" />
                  <span>{PROFILE.email}</span>
                </button>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-sm font-medium hover:border-baby-deep dark:hover:border-baby transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-baby-deep dark:text-baby" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleFormSubmit}
                className="spotlight-card p-6 sm:p-8 rounded-2xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark space-y-5 shadow-sm"
              >
                <input type="hidden" name="topic" value={activeTopic} />

                <div className="relative z-10">
                  <span className="block text-xs font-medium mb-2">Topic</span>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setActiveTopic(t)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          activeTopic === t
                            ? "bg-accent text-white border-accent"
                            : "border-border-light dark:border-border-dark text-[#475569] dark:text-[#94A3B8] hover:border-baby-deep"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium mb-1.5">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/60 dark:bg-surface-dark/60 text-sm focus:outline-none focus:ring-2 focus:ring-baby/60"
                    />
                    <ValidationError prefix="Name" field="name" errors={formState.errors} className="mt-1 text-xs text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium mb-1.5">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/60 dark:bg-surface-dark/60 text-sm focus:outline-none focus:ring-2 focus:ring-baby/60"
                    />
                    <ValidationError prefix="Email" field="email" errors={formState.errors} className="mt-1 text-xs text-red-600 dark:text-red-400" />
                  </div>
                </div>

                <div className="relative z-10">
                  <label htmlFor="message" className="block text-xs font-medium mb-1.5">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about the role, project, or system you're building..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-surface-light/60 dark:bg-surface-dark/60 text-sm focus:outline-none focus:ring-2 focus:ring-baby/60 resize-none"
                  />
                  <ValidationError prefix="Message" field="message" errors={formState.errors} className="mt-1 text-xs text-red-600 dark:text-red-400" />
                </div>

                {formState.succeeded && (
                  <p className="relative z-10 text-xs text-baby-deep dark:text-baby font-medium">
                    Thanks! Your [{activeTopic}] message was sent directly to Tanush.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover disabled:opacity-60 transition-all"
                >
                  <span>{formState.submitting ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-light dark:border-border-dark py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569] dark:text-[#94A3B8]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-6 h-1 rounded-full racing-stripe" />
            <p>© {new Date().getFullYear()} {PROFILE.name}. Built with Next.js.</p>
          </div>
          <div className="flex items-center gap-5">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md"
          onClick={() => setModalIdx(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 w-full racing-stripe" />
            <div className="aspect-[16/9] w-full overflow-hidden relative bg-black/5 dark:bg-white/5">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-baby/90 text-[#0A0D12]">
                    {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <span className="hidden sm:inline-block text-xs text-white/90 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  {selectedProject.role}
                </span>
              </div>
              <button
                onClick={() => setModalIdx(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/55 text-white hover:bg-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-border-light dark:border-border-dark pb-3 mb-5">
                <div className="flex gap-1 text-xs font-medium">
                  {(["Overview", "Highlights", "Stack", "Live Demo"] as ModalTab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setModalTab(tab)}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${
                        modalTab === tab
                          ? "bg-[#0F172A] text-white dark:bg-baby dark:text-[#0A0D12]"
                          : "text-[#475569] dark:text-[#94A3B8]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() =>
                    copyText(
                      `${selectedProject.title} (${selectedProject.year}) — #${selectedProject.id}`,
                      `Copied reference for ${selectedProject.title}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs text-[#475569] dark:text-[#94A3B8] hover:text-accent"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Copy ref</span>
                </button>
              </div>

              <div className="min-h-[110px]">
                {modalTab === "Overview" && (
                  <p className="text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {selectedProject.overview}
                  </p>
                )}
                {modalTab === "Highlights" && (
                  <ul className="space-y-2.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {modalTab === "Stack" && (
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium border border-baby/60 dark:border-baby/30 bg-baby-soft/60 dark:bg-baby/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {modalTab === "Live Demo" && (
                  <LiveDemo projectId={selectedProject.id} onNotify={showToast} />
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setModalTab("Live Demo")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent-hover"
                  >
                    {modalTab === "Live Demo" ? "Demo Running" : "Run Live Demo"}
                  </button>
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-baby/70 dark:border-baby/40 text-baby-deep dark:text-baby text-xs font-semibold"
                    >
                      Source Code <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setModalIdx((i) => ((i ?? 0) - 1 + PROJECTS.length) % PROJECTS.length);
                      setModalTab("Overview");
                    }}
                    aria-label="Previous project"
                    className="p-2 rounded-xl border border-border-light dark:border-border-dark hover:border-baby-deep"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setModalIdx((i) => ((i ?? 0) + 1) % PROJECTS.length);
                      setModalTab("Overview");
                    }}
                    aria-label="Next project"
                    className="p-2 rounded-xl border border-border-light dark:border-border-dark hover:border-accent"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] p-4 bg-black/55 backdrop-blur-sm"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[2px] w-full racing-stripe" />
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border-light dark:border-border-dark">
              <Search className="w-4 h-4 text-baby-deep dark:text-baby" />
              <input
                autoFocus
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Search projects, specialties, or actions..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
              <button
                onClick={() => setCmdOpen(false)}
                className="text-[11px] px-1.5 py-0.5 rounded bg-baby-soft dark:bg-white/10 text-baby-deep dark:text-baby font-medium"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
              {cmdItems.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[#64748B]">No matching commands.</div>
              ) : (
                cmdItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => { setCmdOpen(false); item.action(); }}
                    className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left text-sm hover:bg-baby-soft/70 dark:hover:bg-white/10 transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] text-baby-deep dark:text-baby font-medium">{item.group}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full bg-[#0F172A] text-white dark:bg-card-dark dark:border dark:border-baby/40 text-xs font-medium shadow-lg flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
