import { useEffect, useRef } from "react";

const FireflyField = ({ count = 22, className = "" }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const flies = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "firefly";
      Object.assign(el.style, {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDuration: `${4 + Math.random() * 8}s`,
        animationDelay: `${Math.random() * 6}s`,
        width: `${2 + Math.random() * 3}px`,
        height: `${2 + Math.random() * 3}px`,
        opacity: 0.3 + Math.random() * 0.5,
      });
      container.appendChild(el);
      flies.push(el);
    }

    return () => flies.forEach((f) => f.remove());
  }, [count]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};

export default FireflyField;
