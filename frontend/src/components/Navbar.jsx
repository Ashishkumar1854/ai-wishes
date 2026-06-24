import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Gallery",      href: "/gallery" },
];

const Navbar = ({ onStartCreating, dark = true }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("english");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur-2xl">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 no-underline">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#c9a84c] to-[#c9546a] shadow-rose">
            <Sparkles size={16} className="text-white" />
          </div>
          <span
            className="hidden text-sm font-bold uppercase tracking-[0.22em] sm:block"
            style={{ color: dark ? "#f0e6d3" : "#14201f" }}
          >
            AI Wish Studio
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold transition-colors"
              style={{ color: dark ? "rgba(240,230,211,0.75)" : "rgba(20,32,31,0.7)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="hidden h-9 rounded-full border border-white/15 bg-white/10 px-3 text-sm font-semibold text-white/80 outline-none backdrop-blur transition focus:border-[#c9a84c] sm:block"
          >
            <option value="english" style={{ background: "#0d1220" }}>English</option>
            <option value="hindi"   style={{ background: "#0d1220" }}>हिंदी</option>
          </select>

          <button
            type="button"
            onClick={onStartCreating}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c9546a] to-[#c9a84c] px-4 py-2 text-sm font-bold text-white shadow-rose transition hover:opacity-90"
          >
            <Sparkles size={14} />
            <span className="hidden sm:inline">Create</span>
            <ArrowRight size={14} />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-white/80 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/70 p-4 backdrop-blur-2xl md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-3 text-sm font-semibold text-white/75 transition hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-white/10 pt-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-white/80 outline-none"
              >
                <option value="english" style={{ background: "#0d1220" }}>English</option>
                <option value="hindi"   style={{ background: "#0d1220" }}>हिंदी</option>
              </select>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
