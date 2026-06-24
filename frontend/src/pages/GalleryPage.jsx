import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, ArrowRight, Mountain, Coffee, Flower2, Heart, Lock, ExternalLink } from "lucide-react";
import Navbar         from "../components/Navbar.jsx";
import FloatingPetals from "../components/FloatingPetals.jsx";

const samples = [
  {
    id: 1,
    theme: "Floral Garden",
    icon: <Flower2 size={16} />,
    occasion: "Birthday",
    from: "Rohan → Priya",
    shayari: [
      "Teri muskaan ne hi toh mujhe ji-na sikhaya hai,",
      "Har subah teri yaad se hi din shuru hota hai,",
      "Koi keh de duniya mein kitne bhi phool hain,",
      "Par teri khushboo ne sab ko peeche chhoda hai.",
    ],
    memory: "First anniversary dinner where the waiter thought we were siblings.",
    image: "🌸",
    gradient: "from-[#8b3a5a] to-[#c9546a]",
    bg: "radial-gradient(ellipse at 25% 25%, rgba(201,84,106,0.3) 0%, transparent 70%), #100810",
    tag: "#Birthday #Romance",
  },
  {
    id: 2,
    theme: "Pahari Manzar",
    icon: <Mountain size={16} />,
    occasion: "Anniversary",
    from: "Aarav → Meera",
    shayari: [
      "Pahaadon ki tarah tu bhi toh mazbut hai,",
      "Tere bina yeh safar adhoora lagta hai,",
      "Shimla ki sardi mein jo hath pakda tha tune,",
      "Woh ehsaas aaj bhi dil ko garam karta hai.",
    ],
    memory: "The Shimla trip where we got snowed in and ordered Maggi for three meals straight.",
    image: "🏔️",
    gradient: "from-[#1a3d2b] to-[#3d7a55]",
    bg: "radial-gradient(ellipse at 75% 20%, rgba(61,122,85,0.3) 0%, transparent 70%), #080f09",
    tag: "#Anniversary #Adventure",
  },
  {
    id: 3,
    theme: "Coffee & Stories",
    icon: <Coffee size={16} />,
    occasion: "Just Because",
    from: "Neel → Aisha",
    shayari: [
      "Woh cafe ki us seat par abhi bhi teri yaad hai,",
      "Cold coffee thandi thi, baatein gehri theen,",
      "Teen ghante beethe kaise, pata hi na chala,",
      "Tu toh meri sabse pyaari aadat ban gayi hai.",
    ],
    memory: "Randomly met at a café, talked for 3 hours, missed our trains. Worth it.",
    image: "☕",
    gradient: "from-[#4a2c0a] to-[#c9a84c]",
    bg: "radial-gradient(ellipse at 50% 70%, rgba(201,168,76,0.25) 0%, transparent 70%), #0c0906",
    tag: "#JustBecause #BestFriend",
  },
  {
    id: 4,
    theme: "Starlight",
    icon: <Sparkles size={16} />,
    occasion: "Proposal",
    from: "Dev → Rhea",
    shayari: [
      "Sitaaron ke saaye mein tujhe dekha tha pehli baar,",
      "Tab se meri duniya mein sirf tu hi hai,",
      "Har lamha teri yaadein lekar chalta hoon,",
      "Teri meri kahani ab aur khoobsurat hogi.",
    ],
    memory: "Rooftop dinner under stars. She said yes. The city lights blurred when I cried.",
    image: "✨",
    gradient: "from-[#1a1060] to-[#6a4cb8]",
    bg: "radial-gradient(ellipse at 60% 30%, rgba(106,76,184,0.3) 0%, transparent 70%), #080810",
    tag: "#Proposal #Starlight",
  },
  {
    id: 5,
    theme: "Floral Garden",
    icon: <Flower2 size={16} />,
    occasion: "Friendship Day",
    from: "Tanya → Samaira",
    shayari: [
      "Dost nahin, teri toh dost bhagwan hai,",
      "Tere bina yaar sab sunna lagta hai,",
      "School se college, college se zindagi,",
      "Teri dosti hi meri sabse badi daulat hai.",
    ],
    memory: "10 years of friendship. She still laughs at jokes from Class 7.",
    image: "🌷",
    gradient: "from-[#8b3a5a] to-[#d4a0c0]",
    bg: "radial-gradient(ellipse at 30% 60%, rgba(180,100,160,0.25) 0%, transparent 70%), #100a10",
    tag: "#Friendship #Love",
  },
  {
    id: 6,
    theme: "Pahari Manzar",
    icon: <Mountain size={16} />,
    occasion: "Birthday",
    from: "Kabir → Zara",
    shayari: [
      "Tere janam din par ek baat kehna chahta hoon,",
      "Zindagi mein tera hona sabse bada tohfa hai,",
      "Manali ki baarish mein jo naya ehd kiya tha,",
      "Woh wada aaj bhi utna hi pakka hai.",
    ],
    memory: "Birthday trek to Manali where she conquered her fear of heights.",
    image: "🌲",
    gradient: "from-[#1a3d2b] to-[#5aab78]",
    bg: "radial-gradient(ellipse at 40% 40%, rgba(90,171,120,0.22) 0%, transparent 70%), #070e08",
    tag: "#Birthday #Mountains",
  },
];

const filters = ["All", "Birthday", "Anniversary", "Friendship Day", "Proposal", "Just Because"];

const SampleCard = ({ sample, index }) => {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
      className="card-3d group relative overflow-hidden rounded-3xl border border-white/8 p-6"
      style={{ background: sample.bg }}
    >
      {/* Glow */}
      <div className={`pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-gradient-to-br ${sample.gradient} opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30`} />

      {/* Header */}
      <div className="relative mb-5 flex items-start justify-between">
        <div>
          <div className={`mb-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${sample.gradient} px-3 py-1 text-xs font-bold text-white`}>
            {sample.icon}
            {sample.theme}
          </div>
          <p className="text-xs text-[#9a8f82]">{sample.from}</p>
        </div>
        <span className="text-2xl">{sample.image}</span>
      </div>

      {/* Occasion badge */}
      <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-[#9a8f82]">
        <Heart size={10} />
        {sample.occasion}
      </div>

      {/* Shayari */}
      <div className="mb-4 rounded-2xl border border-white/8 bg-black/30 p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#c9a84c]">AI Shayari</p>
        <div className="font-serif text-sm italic leading-7 text-[#e8d5a0]">
          {sample.shayari.slice(0, expanded ? 4 : 2).map((line) => (
            <p key={line}>{line}</p>
          ))}
          {!expanded && <p className="text-[#9a8f82]">…</p>}
        </div>
      </div>

      {/* Memory */}
      <p className="mb-4 text-xs leading-6 text-[#9a8f82] italic">
        Memory: "{sample.memory}"
      </p>

      {/* Tags */}
      <p className="mb-4 text-xs text-[#c9a84c]/60">{sample.tag}</p>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex-1 rounded-full border border-white/10 bg-white/6 py-2 text-xs font-semibold text-white/60 transition hover:bg-white/10"
        >
          {expanded ? "Show Less" : "Read Full Shayari"}
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs font-semibold text-[#c9a84c] transition hover:bg-white/10"
        >
          <Lock size={11} />
          Locked
        </button>
      </div>
    </motion.div>
  );
};

const GalleryPage = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? samples
    : samples.filter((s) => s.occasion === active);

  return (
    <main className="min-h-screen bg-[#070b12] text-[#f0e6d3]">
      <Navbar onStartCreating={() => (window.location.href = "/")} />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-10">
        <FloatingPetals count={14} />
        <div className="pointer-events-none absolute -top-20 right-1/4 h-[400px] w-[600px] rounded-full bg-[#c9546a]/7 blur-[110px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-[#c9546a]"
          >
            Sample Pages
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-6xl font-light leading-tight text-[#f0e6d3] sm:text-7xl"
          >
            Stories written{" "}
            <span className="italic text-[#c9a84c]">by AI,</span>{" "}
            <span className="italic text-[#c9546a]">felt by humans.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 text-[#9a8f82]"
          >
            Every page below was generated from real memories (names changed). Yours will be just as personal.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-30 px-4 py-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === f
                  ? "bg-gradient-to-r from-[#c9546a] to-[#c9a84c] text-white shadow-rose"
                  : "border border-white/10 bg-white/6 text-white/60 hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s, i) => (
            <SampleCard key={s.id} sample={s} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="section-divider mb-16" />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-light text-[#f0e6d3]">
            Create yours now.
          </h2>
          <p className="mt-3 text-[#9a8f82]">Your memories. Your shayari. Their surprise.</p>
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

export default GalleryPage;
