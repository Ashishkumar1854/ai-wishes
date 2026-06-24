import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowRight, LockKeyhole, Sparkles, Mountain, Coffee, Flower2,
  Star, ChevronDown, Play, Heart, Zap
} from "lucide-react";

import FloatingPetals from "../components/FloatingPetals.jsx";
import FireflyField   from "../components/FireflyField.jsx";
import Navbar         from "../components/Navbar.jsx";
import MultiStepForm  from "../components/MultiStepForm.jsx";

/* ─── Animation variants ─────────────────────────────────────── */
const fadeUp  = { hidden: { opacity: 0, y: 38 }, visible: { opacity: 1, y: 0 } };
const fadeIn  = { hidden: { opacity: 0 },         visible: { opacity: 1 } };
const stagger = { visible: { transition: { staggerChildren: 0.13 } } };

/* ─── Section: Hero ──────────────────────────────────────────── */
const Hero = ({ onStart }) => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 0.4], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 0.4], [0,  60]);
  const op = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  const words = ["Memories.", "Shayari.", "Moments.", "Stories."];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIdx((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cinematic px-4 pb-16 pt-28 sm:px-6 lg:px-10">
      {/* Ambient layers */}
      <FloatingPetals count={20} />
      <FireflyField   count={28} />

      {/* Radial glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[600px] w-[600px] rounded-full bg-[#c9546a]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 right-1/4 h-[500px] w-[500px] rounded-full bg-[#c9a84c]/8 blur-[100px]" />

      <motion.div style={{ y: y1, opacity: op }} className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/25 bg-[#c9a84c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#e8cc7a]"
        >
          <LockKeyhole size={12} />
          Private Memory Pages — AI Powered
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="font-serif text-6xl font-light leading-[1.05] text-[#f0e6d3] sm:text-7xl lg:text-[90px]"
        >
          <motion.span variants={fadeUp} className="block">
            Turn your real
          </motion.span>
          <motion.span variants={fadeUp} className="block">
            memories into a
          </motion.span>
          <motion.span variants={fadeUp} className="block italic">
            secret cinematic{" "}
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{   opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="shimmer-text glow-text-gold"
              >
                {words[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#9a8f82] sm:text-xl"
        >
          Build a locked, animated page with personalised Hinglish shayari, a countdown,
          AI-painted memory images, and tiny details only your person will understand.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={onStart}
            className="pulse-glow inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#c9546a] to-[#c9a84c] px-8 py-4 text-base font-bold text-white transition hover:opacity-90"
          >
            <Sparkles size={18} />
            Start Creating — It's Free
            <ArrowRight size={18} />
          </button>
          <a
            href="#how"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-7 py-4 text-base font-semibold text-[#c9a84c] backdrop-blur transition hover:bg-white/10"
          >
            <Play size={16} />
            See How It Works
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest text-white/30">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="text-white/30" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating preview card */}
      <motion.div
        style={{ y: y2 }}
        initial={{ opacity: 0, x: 60, rotate: 4 }}
        animate={{ opacity: 1, x: 0,  rotate: 4 }}
        transition={{ delay: 1.2, duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute right-4 top-40 z-20 hidden max-w-56 lg:block"
      >
        <div className="float-anim rounded-2xl border border-white/10 bg-black/50 p-4 shadow-glass backdrop-blur-xl">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#c9a84c]">Live AI Draft</p>
          <p className="text-sm leading-6 text-white/80 font-serif italic">
            "Yaad hai woh pehli coffee date, time ka pata hi na chala…"
          </p>
        </div>
      </motion.div>
    </section>
  );
};

/* ─── Section: Themes ────────────────────────────────────────── */
const themes = [
  {
    icon: <Flower2 size={28} />,
    title: "Floral Garden",
    desc: "Rose petals fall, pastel glows, dreamy spring atmosphere.",
    gradient: "from-[#8b3a5a] via-[#c9546a] to-[#e8a0b0]",
    bg: "radial-gradient(ellipse at 30% 30%, rgba(201,84,106,0.28) 0%, transparent 70%), #100a10",
    tags: ["Romantic", "Birthday", "Anniversary"],
    sample: "Teri khushboo mein jo hai, woh sirf teri hai…",
  },
  {
    icon: <Mountain size={28} />,
    title: "Pahari Manzar",
    desc: "Misty mountains, pine forests, golden sunrise moments.",
    gradient: "from-[#1a3d2b] via-[#2d6b45] to-[#5aab78]",
    bg: "radial-gradient(ellipse at 70% 20%, rgba(45,107,69,0.30) 0%, transparent 70%), #080f09",
    tags: ["Adventure", "Trip", "Himachal"],
    sample: "Pahaadon ki tarah solid, gehra aur seedha…",
  },
  {
    icon: <Coffee size={28} />,
    title: "Coffee & Stories",
    desc: "Warm café glow, steam curls, amber light on worn wood.",
    gradient: "from-[#4a2c0a] via-[#8b5a2b] to-[#c9a84c]",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(201,168,76,0.22) 0%, transparent 70%), #0c0906",
    tags: ["Best Friend", "Daily Moments", "Cozy"],
    sample: "Teen ghante baat hui, aur kuch khatam hi nahi hua…",
  },
];

const ThemeCard = ({ theme, index }) => {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.14, ease: "easeOut" }}
      className="card-3d group relative overflow-hidden rounded-3xl border border-white/8 p-6"
      style={{ background: theme.bg }}
    >
      {/* Top glow */}
      <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br ${theme.gradient} opacity-20 blur-3xl transition-all duration-700 group-hover:opacity-40`} />

      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.gradient} text-white shadow-gold`}>
        {theme.icon}
      </div>

      <h3 className="font-serif text-2xl font-light text-[#f0e6d3]">{theme.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#9a8f82]">{theme.desc}</p>

      <p className="mt-5 font-serif text-base italic text-[#c9a84c]/90">
        "{theme.sample}"
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {theme.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-semibold text-white/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

/* ─── Section: How It Works ──────────────────────────────────── */
const steps = [
  {
    num: "01",
    icon: <Heart size={20} />,
    title: "Pour Your Heart In",
    body: "Tell us their name, your memories, inside jokes — even the embarrassing ones.",
    color: "#c9546a",
  },
  {
    num: "02",
    icon: <Zap size={20} />,
    title: "AI Paints the Canvas",
    body: "Gemini reads your words and writes a deeply personal shayari. Pollinations.ai paints each memory into a cinematic image.",
    color: "#c9a84c",
  },
  {
    num: "03",
    icon: <LockKeyhole size={20} />,
    title: "Lock & Share the Secret",
    body: "Set a passcode only they'd guess. Share the link. Watch them unlock a private little film made just for them.",
    color: "#3d7a55",
  },
];

const HowSection = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how" ref={ref} className="relative px-4 py-28 sm:px-6 lg:px-10">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-[#c9a84c]">
            The Process
          </p>
          <h2 className="font-serif text-5xl font-light text-[#f0e6d3] sm:text-6xl">
            Three steps to{" "}
            <span className="italic text-[#c9546a]">magic.</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.18 }}
              className="relative rounded-3xl border border-white/8 bg-white/4 p-8 backdrop-blur-sm"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="font-serif text-5xl font-light" style={{ color: step.color }}>
                  {step.num}
                </span>
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl text-white"
                  style={{ background: step.color }}
                >
                  {step.icon}
                </div>
              </div>
              <h3 className="mb-3 font-serif text-2xl font-medium text-[#f0e6d3]">{step.title}</h3>
              <p className="text-sm leading-7 text-[#9a8f82]">{step.body}</p>

              {/* connector line */}
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-gradient-to-r from-white/15 to-transparent md:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Section: Quote ─────────────────────────────────────────── */
const QuoteSection = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[800px] rounded-full bg-[#c9546a]/6 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-[#c9a84c] text-[#c9a84c]" />
          ))}
        </div>
        <blockquote className="font-serif text-4xl font-light italic leading-relaxed text-[#f0e6d3] sm:text-5xl">
          "She cried for ten minutes. Said it felt like a private little film made just for her."
        </blockquote>
        <p className="mt-6 text-sm font-semibold text-[#9a8f82]">— Rohan, made it for his girlfriend's birthday</p>
      </motion.div>

      <div className="section-divider mt-20" />
    </section>
  );
};

/* ─── Section: Themes Gallery ────────────────────────────────── */
const ThemesSection = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="px-4 py-16 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="mx-auto mb-14 max-w-7xl text-center"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-[#3d7a55]">Environments</p>
        <h2 className="font-serif text-5xl font-light text-[#f0e6d3] sm:text-6xl">
          Every love has a{" "}
          <span className="italic text-[#c9a84c]">setting.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[#9a8f82]">
          Choose the world where your memories live. AI adapts the images, shayari, and atmosphere.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {themes.map((t, i) => (
          <ThemeCard key={t.title} theme={t} index={i} />
        ))}
      </div>
    </section>
  );
};

/* ─── Section: Stats / Social Proof ─────────────────────────── */
const stats = [
  { num: "10,000+", label: "Wishes Created" },
  { num: "4.9 ★",   label: "Average Rating" },
  { num: "3 min",   label: "Average Build Time" },
  { num: "100%",    label: "Personalised by AI" },
];

const StatsSection = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="text-center"
          >
            <div className="font-serif text-4xl font-light text-[#c9a84c] sm:text-5xl">{s.num}</div>
            <div className="mt-2 text-sm text-[#9a8f82]">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ─── Section: CTA ───────────────────────────────────────────── */
const CTASection = ({ onStart }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="px-4 py-24 sm:px-6 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 p-10 text-center sm:p-16"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,84,106,0.22) 0%, transparent 65%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(201,168,76,0.18) 0%, transparent 60%), #0c0e1a",
        }}
      >
        <FloatingPetals count={10} />
        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-[#c9a84c]">
            Ready when you are
          </p>
          <h2 className="font-serif text-5xl font-light text-[#f0e6d3] sm:text-6xl">
            Make someone feel{" "}
            <span className="italic text-[#c9546a]">unforgettable.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[#9a8f82]">
            It takes three minutes to build. It lasts a lifetime.
          </p>
          <button
            type="button"
            onClick={onStart}
            className="pulse-glow mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c9546a] to-[#c9a84c] px-10 py-5 text-lg font-bold text-white transition hover:opacity-90"
          >
            <Sparkles size={20} />
            Create Your Wish Page
          </button>
        </div>
      </motion.div>
    </section>
  );
};

/* ─── Footer ─────────────────────────────────────────────────── */
const Footer = () => (
  <footer className="border-t border-white/6 px-4 py-10 sm:px-6 lg:px-10">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
      <div className="flex items-center gap-2.5">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#c9a84c] to-[#c9546a]">
          <Sparkles size={14} className="text-white" />
        </div>
        <span className="text-sm font-bold uppercase tracking-widest text-[#f0e6d3]/60">
          AI Wish Studio
        </span>
      </div>
      <p className="text-xs text-[#9a8f82]">
        © {new Date().getFullYear()} AI Wish Studio. Made with ❤️ for people who feel deeply.
      </p>
      <div className="flex gap-5 text-xs text-[#9a8f82]">
        <a href="/how-it-works" className="hover:text-[#c9a84c] transition-colors">How It Works</a>
        <a href="/gallery"      className="hover:text-[#c9a84c] transition-colors">Gallery</a>
      </div>
    </div>
  </footer>
);

/* ─── Page ───────────────────────────────────────────────────── */
const LandingPage = () => {
  const [formOpen, setFormOpen]   = useState(false);
  const [language, setLanguage]   = useState("english");

  useEffect(() => {
    let raf;
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return (
    <main className="min-h-screen bg-[#070b12] text-[#f0e6d3]">
      <Navbar onStartCreating={() => setFormOpen(true)} />

      <Hero  onStart={() => setFormOpen(true)} />
      <HowSection />
      <ThemesSection />
      <QuoteSection />
      <StatsSection />
      <CTASection onStart={() => setFormOpen(true)} />
      <Footer />

      <MultiStepForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        language={language}
      />
    </main>
  );
};

export default LandingPage;
