import { useState } from "react";
import { motion } from "framer-motion";

const beforeImage =
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85";
const afterImage =
  "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85";

const ImageSlider = () => {
  const [position, setPosition] = useState(58);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/50 bg-stone-950 shadow-glass md:aspect-[5/4]">
      <img
        src={afterImage}
        alt="AI transformed cinematic memory"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img src={beforeImage} alt="Original personal memory" className="h-full w-full object-cover" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/58 via-transparent to-stone-950/12" />

      <motion.div
        className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/35 bg-white/20 p-3 text-xs font-bold uppercase tracking-[0.22em] text-white backdrop-blur-xl"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>Original</span>
        <span>AI Artwork</span>
      </motion.div>

      <div
        className="absolute inset-y-0 z-10 w-1 bg-white shadow-[0_0_30px_rgba(255,255,255,0.9)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white/30 backdrop-blur-xl" />
      </div>

      <input
        aria-label="Compare original image and AI artwork"
        type="range"
        min="8"
        max="92"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
};

export default ImageSlider;
