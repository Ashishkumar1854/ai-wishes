import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";

const CHAPTERS = [
  { title: "First Spark", subtitle: "Where our timeline began..." },
  { title: "Growing Closer", subtitle: "Weaving our stories together..." },
  { title: "Inside Jokes", subtitle: "Nicknames, laughter, and silly details..." },
  { title: "Quiet Promise", subtitle: "A whisper of tomorrow..." },
  { title: "Happy Occasion", subtitle: "My ultimate wish for you..." }
];

const LeftPageContent = ({ pageIdx, story }) => {
  return (
    <>
      <div className="w-full text-center">
        <span className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-900/40">
          Chapter {String(pageIdx + 1).padStart(2, "0")}
        </span>
        <h3 className="font-serif text-2xl font-semibold text-stone-900/80 mt-1">
          {CHAPTERS[pageIdx]?.title || "Our Memory"}
        </h3>
      </div>

      {/* Photo Frame (Scrapbook Style) */}
      <div className="relative my-6 p-3 bg-[#fdfbf7] shadow-[0_12px_28px_rgba(0,0,0,0.18)] rotate-[-1deg] border border-stone-900/5 max-w-[280px] w-full">
        {/* Vintage Diagonal Tape effect */}
        <div className="absolute -top-3 -left-4 w-12 h-6 bg-yellow-100/50 backdrop-blur-[1px] rotate-[-35deg] border-y border-stone-900/5 opacity-80" />
        <div className="absolute -top-3 -right-4 w-12 h-6 bg-yellow-100/50 backdrop-blur-[1px] rotate-[35deg] border-y border-stone-900/5 opacity-80" />

        <div className="overflow-hidden rounded-md border border-stone-900/10 aspect-square">
          <img
            src={story.aiGeneratedImageUrl || story.originalImageUrl || "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80"}
            alt={`Memory of ${CHAPTERS[pageIdx]?.title}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-3 text-center">
          <p className="font-serif text-xs italic text-stone-900/50">
            {CHAPTERS[pageIdx]?.subtitle || "A quiet moment"}
          </p>
        </div>
      </div>

      <div className="w-full text-center max-w-[300px]">
        <p className="text-xs leading-5 text-stone-900/65 font-medium">
          "{story.text}"
        </p>
      </div>
    </>
  );
};

const RightPageContent = ({ pageIdx, lines, totalPages }) => {
  return (
    <>
      <div className="w-full flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-stone-900/40">
        <span>Custom Shayari</span>
        <span>Page {pageIdx + 1} of {totalPages}</span>
      </div>

      {/* Shayari Box with Ink-Reveal Write-in Effect */}
      <div className="my-auto w-full max-w-[320px] text-center py-6">
        {lines.map((line, idx) => (
          <p key={`${pageIdx}-${idx}`} className="mb-3 ink-reveal font-serif italic text-[#3a2212] leading-10 text-lg sm:text-xl font-medium" style={{ textShadow: "0.5px 0.5px 0.5px rgba(0,0,0,0.05)" }}>
            {line}
          </p>
        ))}
      </div>
    </>
  );
};

const MemoryBook = ({ shayaris = [], timelineStories = [], celebrantName = "you", creatorName = "me" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [tempPage, setTempPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Parse shayaris list (ensure we have at least 5)
  const items = shayaris.length >= 5 
    ? shayaris 
    : [...shayaris, ...Array(5 - shayaris.length).fill("")].map((s, idx) => {
        if (s) return s;
        // Fallback placeholder if missing
        return `teri muskaan se hi meri saansein chalti hain\nhar ek yaad me teri he khushboo rehti hai\ntu na ho toh ye safar adhoora lagta hai\nteri dosti se hi meri zindagi me bahaar rehti hai`;
      });

  const totalPages = Math.min(items.length, 5);

  const nextPage = (e) => {
    e.stopPropagation();
    if (isFlipping) return;
    if (currentPage < totalPages - 1) {
      if (isMobile) {
        setDirection(1);
        setCurrentPage((prev) => prev + 1);
      } else {
        setDirection(1);
        setTempPage(currentPage + 1);
        setIsFlipping(true);
      }
    }
  };

  const prevPage = (e) => {
    e.stopPropagation();
    if (isFlipping) return;
    if (currentPage > 0) {
      if (isMobile) {
        setDirection(-1);
        setCurrentPage((prev) => prev - 1);
      } else {
        setDirection(-1);
        setTempPage(currentPage - 1);
        setIsFlipping(true);
      }
    }
  };

  // Helper to get matching story content (cycling if stories are less than 5)
  const getStoryForPage = (pageIdx) => {
    if (!timelineStories || timelineStories.length === 0) {
      return {
        text: "A beautiful memory in our timeline.",
        aiGeneratedImageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85"
      };
    }
    return timelineStories[pageIdx % timelineStories.length];
  };

  // Helper to get lines of shayari
  const getShayariLinesForPage = (pageIdx) => {
    return items[pageIdx]
      ? String(items[pageIdx]).replace(/\\n/g, "\n").split("\n")
      : ["Teri yaad se din shuru hota hai...", "Teri muskaan hi mera sahara hai."];
  };

  const currentStory = getStoryForPage(currentPage);
  const currentShayariLines = getShayariLinesForPage(currentPage);

  // 3D static display selectors
  const displayPageLeft = isFlipping && direction === -1 ? tempPage : currentPage;
  const displayPageRight = isFlipping && direction === 1 ? tempPage : currentPage;

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* ─── CLOSED BOOK COVER ─── */
          <motion.button
            key="cover"
            type="button"
            onClick={() => setIsOpen(true)}
            className="group relative flex w-full max-w-md aspect-[1.3/1] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#3b2314] via-[#1a0e08] to-[#0a0503] p-8 text-left shadow-[0_34px_90px_rgba(0,0,0,0.8)] cursor-pointer"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -6, rotate: -0.5 }}
            style={{ perspective: 1200 }}
          >
            {/* Vintage Gold Embossed Details */}
            <div className="absolute inset-4 rounded-[1.6rem] border border-[#c9a84c]/28 pointer-events-none" />
            <div className="absolute inset-5 rounded-[1.4rem] border border-[#c9a84c]/12 pointer-events-none" />
            
            {/* Atmospheric Backlight */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#c9546a]/15 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
            
            {/* Book Spine */}
            <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/60 via-black/20 to-transparent border-r border-[#c9a84c]/20" />

            <div className="relative pl-3 flex justify-between items-start w-full">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ffd166]">Chronicle of Us</p>
                <h2 className="mt-3 font-serif text-3xl font-light text-[#f0e6d3] tracking-wide leading-tight">
                  The Book of <span className="italic text-[#c9a84c] font-medium">Memories</span>
                </h2>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#c9546a]/10 border border-[#c9546a]/20 text-[#c9a84c] shadow-rose">
                <BookOpen size={18} className="animate-pulse" />
              </div>
            </div>

            <div className="relative pl-3 mt-6">
              <p className="font-serif text-sm italic text-[#ede0cf]/65">
                Prepared with love for {celebrantName}
              </p>
              <div className="mt-6 flex items-center gap-2">
                <span className="h-px w-8 bg-[#c9a84c]/30" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#c9a84c]/70">
                  By {creatorName}
                </span>
              </div>
            </div>

            <div className="relative pl-3 w-full text-center mt-4">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#ffd166]/80 group-hover:text-[#ffd166] transition-colors">
                <Sparkles size={11} className="animate-spin-slow" />
                Click to Open Book
              </span>
            </div>
          </motion.button>
        ) : (
          /* ─── OPENED BOOK SPREAD ─── */
          <motion.div
            key="book-spread"
            className="relative w-full max-w-4xl rounded-3xl border border-stone-800/40 bg-gradient-to-r from-[#ebdcb9] via-[#f7ebd3] to-[#ebdcb9] shadow-[0_34px_90px_rgba(0,0,0,0.7)] flex flex-col md:flex-row overflow-hidden"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.7 }}
            style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
          >
            {/* Book Center Spine */}
            <div className="absolute top-0 bottom-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-black/18 via-transparent to-black/18 pointer-events-none z-20 hidden md:block" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-black/10 pointer-events-none z-20 hidden md:block" />

            {/* Vintage Corner Corners Decoration */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-stone-900/10 pointer-events-none" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-stone-900/10 pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-stone-900/10 pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-stone-900/10 pointer-events-none" />

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-40 p-2 rounded-full bg-stone-900/10 text-stone-900/60 hover:bg-stone-900/20 hover:text-stone-900 transition-colors"
              aria-label="Close Book"
            >
              <X size={16} />
            </button>

            {/* LEFT PAGE: Photo & Memory Text (Static or Mobile Animated) */}
            <div className="w-full md:w-1/2 flex flex-col justify-between select-none min-h-[360px] md:min-h-[460px] md:border-r border-stone-900/5 relative">
              {isMobile ? (
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={currentPage}
                    custom={direction}
                    variants={{
                      initial: (dir) => ({
                        rotateY: dir > 0 ? 80 : -80,
                        opacity: 0,
                        transformOrigin: "right center"
                      }),
                      animate: {
                        rotateY: 0,
                        opacity: 1
                      },
                      exit: (dir) => ({
                        rotateY: dir > 0 ? -80 : 80,
                        opacity: 0,
                        transformOrigin: "right center"
                      })
                    }}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="w-full h-full flex flex-col items-center justify-between p-6 md:p-10 backface-hidden"
                  >
                    <LeftPageContent pageIdx={currentPage} story={getStoryForPage(currentPage)} />
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-between p-6 md:p-10">
                  <LeftPageContent pageIdx={displayPageLeft} story={getStoryForPage(displayPageLeft)} />
                </div>
              )}
            </div>

            {/* RIGHT PAGE: Custom Shayari (Static or Mobile Animated) */}
            <div className="w-full md:w-1/2 flex flex-col justify-between select-none min-h-[380px] md:min-h-[460px] bg-[#f9f1de]/20 md:bg-transparent relative">
              <div className="flex-1 relative w-full">
                {isMobile ? (
                  <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.div
                      key={currentPage}
                      custom={direction}
                      variants={{
                        initial: (dir) => ({
                          rotateY: dir > 0 ? -80 : 80,
                          opacity: 0,
                          transformOrigin: "left center"
                        }),
                        animate: {
                          rotateY: 0,
                          opacity: 1
                        },
                        exit: (dir) => ({
                          rotateY: dir > 0 ? 80 : -80,
                          opacity: 0,
                          transformOrigin: "left center"
                        })
                      }}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="w-full h-full flex flex-col items-center justify-between p-8 pb-4 md:p-10 md:pb-4 backface-hidden"
                    >
                      <RightPageContent pageIdx={currentPage} lines={getShayariLinesForPage(currentPage)} totalPages={totalPages} />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-between p-8 pb-4 md:p-10 md:pb-4">
                    <RightPageContent pageIdx={displayPageRight} lines={getShayariLinesForPage(displayPageRight)} totalPages={totalPages} />
                  </div>
                )}
              </div>

              {/* Navigation Controls */}
              <div className="w-full flex items-center justify-between gap-4 p-8 pt-0 md:p-10 md:pt-0 z-10">
                <button
                  type="button"
                  onClick={prevPage}
                  disabled={currentPage === 0 || isFlipping}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/10 text-stone-900/60 transition hover:bg-stone-900/5 hover:text-stone-900 ${
                    (currentPage === 0 || isFlipping) ? "opacity-25 cursor-not-allowed" : ""
                  }`}
                  aria-label="Previous Page"
                >
                  <ChevronLeft size={18} />
                </button>

                {currentPage === totalPages - 1 ? (
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    disabled={isFlipping}
                    className="rounded-full bg-gradient-to-br from-[#3b2314] to-[#1a0e08] border border-[#c9a84c]/25 px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#f0e6d3] shadow-md hover:opacity-90 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Close Book
                  </button>
                ) : (
                  <div className="h-px flex-1 bg-stone-900/10" />
                )}

                <button
                  type="button"
                  onClick={nextPage}
                  disabled={currentPage === totalPages - 1 || isFlipping}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/10 text-stone-900/60 transition hover:bg-stone-900/5 hover:text-stone-900 ${
                    (currentPage === totalPages - 1 || isFlipping) ? "opacity-25 cursor-not-allowed" : ""
                  }`}
                  aria-label="Next Page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* ─── DYNAMIC 3D LEAF-TURNING OVERLAY (Desktop Only) ─── */}
            {!isMobile && isFlipping && (
              <motion.div
                key={`leaf-${currentPage}-${tempPage}`}
                className="absolute top-0 bottom-0 w-1/2 z-30 transform-style-3d pointer-events-none overflow-visible"
                style={{
                  transformOrigin: direction === 1 ? "left center" : "right center",
                  left: direction === 1 ? "50%" : "0"
                }}
                initial={{ rotateY: direction === 1 ? 0 : -180 }}
                animate={{ rotateY: direction === 1 ? -180 : 0 }}
                transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1.0] }} // smooth cubic easeInOut
                onAnimationComplete={() => {
                  setCurrentPage(tempPage);
                  setIsFlipping(false);
                }}
              >
                {/* LEAF FRONT FACE (Facing viewer initially when going forward, shows old Shayari) */}
                <div 
                  className="absolute inset-0 backface-hidden bg-gradient-to-r from-[#ebdcb9] via-[#f7ebd3] to-[#ebdcb9] border-l border-stone-900/10 shadow-[4px_0_15px_rgba(0,0,0,0.15)] flex flex-col items-center justify-between p-8 pb-4 md:p-10 md:pb-4 select-none"
                  style={{ transform: "rotateY(0deg)" }}
                >
                  <RightPageContent 
                    pageIdx={direction === 1 ? currentPage : tempPage} 
                    lines={getShayariLinesForPage(direction === 1 ? currentPage : tempPage)} 
                    totalPages={totalPages} 
                  />
                  {/* Dummy footer space */}
                  <div className="h-[72px]" />
                </div>

                {/* LEAF BACK FACE (Revealed when card is flipped past 90 degrees, shows new Memory page) */}
                <div 
                  className="absolute inset-0 backface-hidden bg-gradient-to-r from-[#ebdcb9] via-[#f7ebd3] to-[#ebdcb9] border-r border-stone-900/10 shadow-[-4px_0_15px_rgba(0,0,0,0.15)] flex flex-col items-center justify-between p-6 md:p-10 select-none"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <LeftPageContent 
                    pageIdx={direction === 1 ? tempPage : currentPage} 
                    story={getStoryForPage(direction === 1 ? tempPage : currentPage)} 
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MemoryBook;
