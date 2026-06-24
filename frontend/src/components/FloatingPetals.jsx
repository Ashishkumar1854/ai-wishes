import { useEffect, useRef } from "react";

const PETAL_COLORS = [
  "#e8a0a8", "#f5bcc0", "#dba0b8", "#f0c8b8",
  "#c9a0d4", "#e8c8a0", "#f0a8b8", "#d4b8e0",
];

const FloatingPetals = ({ count = 18, className = "" }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const timeoutIds = [];
    const createdPetals = [];

    const createPetalLocal = () => {
      const petal = document.createElement("div");
      const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const size = 8 + Math.random() * 14;
      const left = Math.random() * 100;
      const duration = 8 + Math.random() * 12;
      const delay = Math.random() * 14;
      const isAlt = Math.random() > 0.5;

      petal.className = `petal${isAlt ? " petal-alt" : ""}`;
      Object.assign(petal.style, {
        left: `${left}%`,
        top: "-30px",
        width: `${size}px`,
        height: `${size * 1.5}px`,
        background: color,
        opacity: 0.75 + Math.random() * 0.25,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        borderRadius: "50% 0 50% 0",
        transform: `rotate(${Math.random() * 360}deg)`,
      });

      container.appendChild(petal);
      createdPetals.push(petal);

      const removeTimeout = setTimeout(() => {
        petal.remove();
        const idx = createdPetals.indexOf(petal);
        if (idx > -1) {
          createdPetals.splice(idx, 1);
        }
      }, (duration + delay + 1) * 1000);
      timeoutIds.push(removeTimeout);
    };

    // Initial burst
    for (let i = 0; i < count; i++) {
      const burstTimeout = setTimeout(() => {
        createPetalLocal();
      }, i * 400 + Math.random() * 800);
      timeoutIds.push(burstTimeout);
    }

    // Continuous drizzle
    const interval = setInterval(() => {
      createPetalLocal();
    }, 1200);

    return () => {
      clearInterval(interval);
      timeoutIds.forEach((id) => clearTimeout(id));
      createdPetals.forEach((petal) => petal.remove());
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};

export default FloatingPetals;
