import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Heart, Zap, LockKeyhole, ArrowRight, Sparkles,
  MessageSquareHeart, Image, Music, ChevronRight
} from "lucide-react";
import Navbar        from "../components/Navbar.jsx";
import FloatingPetals from "../components/FloatingPetals.jsx";

const steps = [
  {
    num: "01",
    icon: <Heart size={24} />,
    color: "#c9546a",
    bg: "radial-gradient(ellipse at 30% 40%, rgba(201,84,106,0.25) 0%, transparent 65%), #0e0810",
    title: "Tell us your story",
    subtitle: "People → Moment → Memories",
    body: "Fill in the details: whose page is it, what's the occasion, and most importantly — the memories. Write them like you'd tell a friend. One memory per line.",
    tips: [
      "Be specific — 'first coffee date at Cafe Coffee Day' beats 'coffee'",
      "Include inside jokes — AI will weave them into the shayari",
      "The more detail you give, the more personal the output",
    ],
    visual: (
      <div className="rounded-2xl border border-white/8 bg-black/40 p-5 backdrop-blur">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#c9546a]">Your Input</p>
        <div className="space-y-2">
          {["Aarohi → Ashish",  "Occasion: Birthday 🎂", "Memory: First coffee date…", "Joke: She calls me 'Maggi'"].map((t) => (
            <div key={t} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm text-white/70">
              <ChevronRight size={12} className="text-[#c9546a]" />
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "02",
    icon: <Zap size={24} />,
    color: "#c9a84c",
    bg: "radial-gradient(ellipse at 70% 30%, rgba(201,168,76,0.22) 0%, transparent 65%), #0e0c08",
    title: "AI does the magic",
    subtitle: "Gemini + Pollinations.ai",
    body: "Our AI reads your memories and writes a deeply personal 4-line shayari — not a generic greeting. Each memory gets transformed into a cinematic painted image.",
    tips: [
      "Gemini writes in Hinglish or pure Hindi based on your choice",
      "Pollinations.ai generates a cinematic art image per memory",
      "The letter body references your specific jokes and details",
    ],
    visual: (
      <div className="rounded-2xl border border-white/8 bg-black/40 p-5 backdrop-blur">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#c9a84c]">AI Output Preview</p>
        <p className="font-serif text-sm italic leading-7 text-[#e8cc7a]">
          "Yaad hai woh pehli coffee date,<br />
          time ka pata hi na chala,<br />
          Baaton mein kho gaye the hum,<br />
          jaise pal ruk sa gaya…"
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
          <Image size={14} className="text-[#c9a84c]" />
          <span className="text-xs text-white/60">Cinematic café artwork generated ✓</span>
        </div>
      </div>
    ),
  },
  {
    num: "03",
    icon: <LockKeyhole size={24} />,
    color: "#3d7a55",
    bg: "radial-gradient(ellipse at 50% 60%, rgba(61,122,85,0.22) 0%, transparent 65%), #080e09",
    title: "Lock it & share",
    subtitle: "Secret passcode + live link",
    body: "Set a passcode only they'd guess — their nickname, a date, a shared word. Share the link. They unlock it and see a private little film made just for them.",
    tips: [
      "The link works forever — no app download needed",
      "They see a locked screen with countdown to reveal date",
      "After unlock: animated fireworks, shayari, memories, images",
    ],
    visual: (
      <div className="rounded-2xl border border-white/8 bg-black/40 p-5 backdrop-blur">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#3d7a55]">Recipient Sees</p>
        <div className="space-y-2">
          {["🔒 Locked surprise page", "⏱️ Countdown to reveal", "🔑 Enter passcode screen", "🎇 Animated reveal + shayari"].map((t) => (
            <div key={t} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm text-white/70">
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

const features = [
  { icon: <MessageSquareHeart size={20} />, title: "Personal Shayari",   body: "Gemini writes from your actual memories — not templates." },
  { icon: <Image size={20} />,              title: "Cinematic Images",   body: "Each memory becomes an AI-painted visual artwork." },
  { icon: <LockKeyhole size={20} />,        title: "Passcode Lock",      body: "Only the right person can unlock it — you choose the secret." },
  { icon: <Music size={20} />,              title: "Animated Experience",body: "Countdown timers, fireworks, scroll animations." },
];

const HowItWorksPage = () => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <main className="min-h-screen bg-[#070b12] text-[#f0e6d3]">
      <Navbar onStartCreating={() => (window.location.href = "/")} />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-10">
        <FloatingPetals count={12} />
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-[#c9a84c]/6 blur-[130px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-[#c9a84c]"
          >
            The Process
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-6xl font-light leading-tight text-[#f0e6d3] sm:text-7xl"
          >
            How{" "}
            <span className="italic text-[#c9546a]">magic</span>{" "}
            is made.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mx-auto mt-5 max-w-xl text-lg text-[#9a8f82]"
          >
            Three steps. Three minutes. One experience they'll remember forever.
          </motion.p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-white/8 p-8 lg:p-12"
              style={{ background: step.bg }}
            >
              <div className={`grid gap-10 ${i % 2 === 0 ? "lg:grid-cols-[1fr_380px]" : "lg:grid-cols-[380px_1fr]"}`}>
                <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                  <div className="mb-5 flex items-center gap-4">
                    <span className="font-serif text-6xl font-light" style={{ color: step.color }}>
                      {step.num}
                    </span>
                    <div
                      className="grid h-11 w-11 place-items-center rounded-xl text-white"
                      style={{ background: step.color }}
                    >
                      {step.icon}
                    </div>
                  </div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest" style={{ color: step.color }}>
                    {step.subtitle}
                  </p>
                  <h2 className="mb-4 font-serif text-3xl font-medium text-[#f0e6d3] sm:text-4xl">
                    {step.title}
                  </h2>
                  <p className="mb-6 leading-8 text-[#9a8f82]">{step.body}</p>
                  <ul className="space-y-3">
                    {step.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-3 text-sm text-[#9a8f82]">
                        <ChevronRight size={14} className="mt-0.5 shrink-0" style={{ color: step.color }} />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`flex items-center ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                  {step.visual}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="section-divider mb-16" />
        <div ref={ref} className="mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="mb-10 text-center font-serif text-4xl font-light text-[#f0e6d3]"
          >
            Everything included.
          </motion.h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/8 bg-white/4 p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#c9a84c]/15 text-[#c9a84c]">
                  {f.icon}
                </div>
                <h3 className="mb-2 font-semibold text-[#f0e6d3]">{f.title}</h3>
                <p className="text-sm leading-6 text-[#9a8f82]">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-light text-[#f0e6d3]">Ready to begin?</h2>
          <p className="mt-3 text-[#9a8f82]">It only takes three minutes.</p>
          <a
            href="/"
            className="pulse-glow mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#c9546a] to-[#c9a84c] px-8 py-4 font-bold text-white transition hover:opacity-90"
          >
            <Sparkles size={18} />
            Start Creating
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
};

export default HowItWorksPage;
