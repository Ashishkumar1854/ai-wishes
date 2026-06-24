import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, MailOpen, Sparkles } from "lucide-react";

import Countdown from "../components/Countdown.jsx";
import LockScreen from "../components/LockScreen.jsx";
import MemoryBook from "../components/MemoryBook.jsx";

gsap.registerPlugin(ScrollTrigger);

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const demoWish = {
  creatorName: "Ashish",
  celebrantName: "Ashish",
  relationshipType: "special person",
  occasion: "Birthday",
  targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  timelineStories: [
    {
      text: "The first coffee plan that somehow turned into three hours of laughing and forgetting the time.",
      originalImageUrl: "",
      aiGeneratedImageUrl:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85"
    },
    {
      text: "That Shimla trip where the snow made everything feel softer and cinematic.",
      originalImageUrl: "",
      aiGeneratedImageUrl:
        "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=85"
    },
    {
      text: "A quiet promise hidden inside all the ordinary days you made feel special.",
      originalImageUrl: "",
      aiGeneratedImageUrl:
        "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85"
    }
  ],
  aiGeneratedLetter: {
    shayari: "Teri hasi ka password bas dil ko pata hai\\nHar yaad mein tera naam halka sa chhupa hai",
    bodyText:
      "This page is made from the small moments that became bigger than they looked. Every laugh, every strange little joke, every almost-forgotten memory is here because it belongs to both of you."
  }
};

const balloonPalette = [
  "#ffafcc",
  "#ff4d6d",
  "#ffd166",
  "#2dd4bf",
  "#bde0fe",
  "#d8c7ff"
];

const ambientScenes = {
  default:
    "radial-gradient(ellipse at 18% 18%, rgba(201,84,106,0.22), transparent 35%), radial-gradient(ellipse at 82% 12%, rgba(61,122,85,0.18), transparent 32%), linear-gradient(145deg, #070b12, #0d1520 54%, #0a1210)",
  cafe:
    "radial-gradient(ellipse at 22% 22%, rgba(201,168,76,0.28), transparent 36%), radial-gradient(ellipse at 76% 18%, rgba(201,84,106,0.20), transparent 30%), linear-gradient(145deg, #100c06, #1e1408 52%, #110e08)",
  winter:
    "radial-gradient(ellipse at 24% 18%, rgba(147,197,253,0.22), transparent 36%), radial-gradient(ellipse at 82% 16%, rgba(96,165,250,0.18), transparent 32%), linear-gradient(145deg, #060e1c, #0e1e38 52%, #0c1830)"
};

const getStoryScene = (storyText = "") => {
  if (/\b(shimla|manali|snow|mountain|mountains|winter|trip)\b/i.test(storyText)) {
    return "winter";
  }

  if (/\b(coffee|cafe|café|laughing|espresso|chai)\b/i.test(storyText)) {
    return "cafe";
  }

  return "default";
};

const normalizePoetryText = (value = "") => String(value).replace(/\\n/g, "\n");

const fireworkColors = ["#FFD700", "#FF1E56", "#00E5FF", "#09F260", "#F59E0B", "#FFFFFF"];

const getCelebrationTitle = (occasion = "Birthday", celebrantName = "Ashish") => {
  const cleanOccasion = occasion || "Birthday";
  const name = celebrantName && celebrantName.trim().toLowerCase() !== "you" ? celebrantName : "Ashish";
  const prefix = cleanOccasion.toLowerCase().includes("birthday") ? "Happy Birthday" : `Happy ${cleanOccasion}`;

  return `${prefix} ${name}`;
};

class RocketTrailSpark {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 1.8;
    this.vy = Math.random() * 2.2 + 0.8; // shoot down from rocket tail
    this.gravity = 0.05;
    this.friction = 0.96;
    this.alpha = 1;
    this.fade = Math.random() * 0.03 + 0.02;
    this.color = color;
    this.size = Math.random() * 1.6 + 0.6;
  }

  update() {
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.fade;
    return this.alpha > 0;
  }

  draw(ctx) {
    ctx.globalAlpha = Math.max(this.alpha, 0);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

class FireworkSpark {
  constructor({ x, y, color, angle, speed, size, type = "peony" }) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
    this.type = type;
    this.alpha = 1;
    this.history = [];
    this.maxHistory = 6;
    
    if (type === "willow") {
      this.vx = Math.cos(angle) * (speed * 0.65);
      this.vy = Math.sin(angle) * (speed * 0.65);
      this.friction = 0.975;
      this.gravity = 0.12;
      this.fade = Math.random() * 0.007 + 0.006; // long droop
    } else if (type === "crackle") {
      this.vx = Math.cos(angle) * (speed * 1.1);
      this.vy = Math.sin(angle) * (speed * 1.1);
      this.friction = 0.94;
      this.gravity = 0.07;
      this.fade = Math.random() * 0.02 + 0.016;
      this.hasCrackled = false;
    } else if (type === "crossette") {
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.friction = 0.96;
      this.gravity = 0.06;
      this.fade = Math.random() * 0.018 + 0.012;
      this.hasSplit = false;
    } else if (type === "strobe") {
      this.vx = Math.cos(angle) * (speed * 0.95);
      this.vy = Math.sin(angle) * (speed * 0.95);
      this.friction = 0.95;
      this.gravity = 0.08;
      this.fade = Math.random() * 0.014 + 0.008;
      this.strobeOffset = Math.random() * 100;
    } else if (type === "chrysanthemum") {
      this.vx = Math.cos(angle) * (speed * 0.85);
      this.vy = Math.sin(angle) * (speed * 0.85);
      this.friction = 0.965;
      this.gravity = 0.07;
      this.fade = Math.random() * 0.01 + 0.006;
    } else {
      // standard peony
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.friction = 0.95;
      this.gravity = 0.1; // gravity = 0.1 as specified
      this.fade = Math.random() * 0.016 + 0.01;
    }
  }

  update(sparksPool) {
    this.history.push({ x: this.x, y: this.y });
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }

    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.fade;

    // Crackle effect trigger
    if (this.type === "crackle" && !this.hasCrackled && this.alpha < 0.35 && Math.random() < 0.16) {
      this.hasCrackled = true;
      const subSparksCount = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < subSparksCount; i++) {
        const subAngle = Math.random() * Math.PI * 2;
        const subSpeed = Math.random() * 2.2 + 0.8;
        sparksPool.push(
          new FireworkSpark({
            x: this.x,
            y: this.y,
            color: "#FFFFFF", // brilliant white crackle
            angle: subAngle,
            speed: subSpeed,
            size: Math.random() * 1.0 + 0.5,
            type: "peony"
          })
        );
      }
    }

    // Crossette splitting trigger
    if (this.type === "crossette" && !this.hasSplit && this.alpha < 0.45) {
      this.hasSplit = true;
      const splitAngles = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];
      splitAngles.forEach((a) => {
        sparksPool.push(
          new FireworkSpark({
            x: this.x,
            y: this.y,
            color: this.color,
            angle: a + (Math.random() - 0.5) * 0.15,
            speed: 1.5 + Math.random() * 0.6,
            size: this.size * 0.72,
            type: "peony"
          })
        );
      });
    }

    // Chrysanthemum trailing gold sparks
    if (this.type === "chrysanthemum" && Math.random() < 0.28 && this.alpha > 0.25) {
      sparksPool.push(
        new FireworkSpark({
          x: this.x,
          y: this.y,
          color: "#ffd166", // warm gold sparkle
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.3,
          size: this.size * 0.6,
          type: "peony"
        })
      );
    }

    return this.alpha > 0;
  }

  draw(ctx) {
    if (this.history.length === 0) return;

    // Strobe twinkling effect
    if (this.type === "strobe") {
      const isFlashing = Math.sin(Date.now() * 0.08 + this.strobeOffset) > 0;
      if (!isFlashing) return;
    }

    ctx.globalAlpha = Math.max(this.alpha, 0);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.size;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(this.history[0].x, this.history[0].y);
    for (let i = 1; i < this.history.length; i++) {
      ctx.lineTo(this.history[i].x, this.history[i].y);
    }
    ctx.lineTo(this.x, this.y);
    ctx.stroke();

    // Crackle twinkling
    if (this.type === "crackle" && Math.random() < 0.22) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

class FireworkRocket {
  constructor({ x, y, targetX, targetY, color, speed = 8, direct = false }) {
    this.x = x;
    this.y = y;
    this.startX = x;
    this.startY = y;
    this.targetX = targetX;
    this.targetY = targetY;
    this.color = color;
    this.direct = direct;
    this.exploded = false;
    this.history = [];
    this.maxHistory = 8;

    if (direct) {
      this.duration = 55; // 55 frames, about 0.9s
      this.currentFrame = 0;
      this.vx = (targetX - x) / this.duration;
      this.vy = (targetY - y) / this.duration;
    } else {
      this.vx = (Math.random() - 0.5) * 1.5;
      const heightScale = Math.min(window.innerHeight, 1000) / 1000;
      this.vy = - (Math.random() * 4.5 + 13.5) * heightScale;
      this.gravity = 0.08;
    }
  }

  update(trailSparksPool) {
    this.history.push({ x: this.x, y: this.y });
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }

    if (this.direct) {
      this.x += this.vx;
      this.y += this.vy;
      this.currentFrame++;

      if (Math.random() < 0.72) {
        trailSparksPool.push(new RocketTrailSpark(this.x, this.y, this.color));
      }
      
      return this.currentFrame >= this.duration;
    } else {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;

      if (Math.random() < 0.65) {
        trailSparksPool.push(new RocketTrailSpark(this.x, this.y, "rgba(255, 190, 60, 0.85)"));
      }

      return this.vy >= -0.5 || this.y <= this.targetY;
    }
  }

  draw(ctx) {
    if (this.history.length === 0) return;

    ctx.strokeStyle = this.color;
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(this.history[0].x, this.history[0].y);
    for (let i = 1; i < this.history.length; i++) {
      ctx.lineTo(this.history[i].x, this.history[i].y);
    }
    ctx.lineTo(this.x, this.y);
    ctx.stroke();

    // Rocket head flare
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, 7);
    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.3, this.color);
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

class InteractiveSpark {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 2.2;
    this.vy = (Math.random() - 0.5) * 2.2 - 0.6; // upward bias
    this.gravity = 0.04;
    this.friction = 0.98;
    this.alpha = 1;
    this.fade = Math.random() * 0.022 + 0.015;
    
    // Choose beautiful color for custom mouse stardust: gold, teal, violet, pink
    const hueOptions = [42, 175, 195, 330];
    const hue = hueOptions[Math.floor(Math.random() * hueOptions.length)];
    this.color = `hsla(${hue}, 100%, 75%, ${this.alpha})`;
    this.size = Math.random() * 2 + 0.8;
  }

  update() {
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.fade;
    return this.alpha > 0;
  }

  draw(ctx) {
    ctx.globalAlpha = Math.max(this.alpha, 0);
    
    // Draw twinkling cross
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(this.x - this.size * 2, this.y);
    ctx.lineTo(this.x + this.size * 2, this.y);
    ctx.moveTo(this.x, this.y - this.size * 2);
    ctx.lineTo(this.x, this.y + this.size * 2);
    ctx.stroke();
  }
}

const FireworksCanvas = ({ active, onFinale }) => {
  const canvasRef = useRef(null);
  const onFinaleRef = useRef(onFinale);

  useEffect(() => {
    onFinaleRef.current = onFinale;
  }, [onFinale]);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const rockets = [];
    const sparks = [];
    const trailSparks = [];
    const interactiveSparks = [];
    let animationFrame;
    let randomRocketTimer;
    let finaleTriggered = false;
    let finaleNotified = false;
    let hasGrandFinaleExploded = false;
    const startedAt = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const explode = (x, y, color, power = 1, isGrandFinale = false) => {
      if (isGrandFinale) {
        // Multi-tiered center explosion
        // 1. Gold Willow
        const willowCount = 100;
        for (let i = 0; i < willowCount; i++) {
          const angle = (Math.PI * 2 * i) / willowCount + (Math.random() - 0.5) * 0.08;
          const speed = gsap.utils.random(3.5, 9.5) * power;
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: "#FFD700", // Gold
              angle,
              speed,
              size: gsap.utils.random(1.5, 2.8),
              type: "willow"
            })
          );
        }
        // 2. Crimson Peony
        const crimsonCount = 80;
        for (let i = 0; i < crimsonCount; i++) {
          const angle = (Math.PI * 2 * i) / crimsonCount;
          const speed = gsap.utils.random(4, 11) * power;
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: "#FF1E56", // Crimson Red
              angle,
              speed,
              size: gsap.utils.random(1.2, 2.2),
              type: "peony"
            })
          );
        }
        // 3. Royal Teal Peony
        const tealCount = 80;
        for (let i = 0; i < tealCount; i++) {
          const angle = (Math.PI * 2 * i) / tealCount;
          const speed = gsap.utils.random(4.5, 12) * power;
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: "#00E5FF", // Royal Teal
              angle,
              speed,
              size: gsap.utils.random(1.2, 2.2),
              type: "peony"
            })
          );
        }
        // 4. Emerald & White Crackles
        const crackleCount = 65;
        for (let i = 0; i < crackleCount; i++) {
          const angle = (Math.PI * 2 * i) / crackleCount;
          const speed = gsap.utils.random(3, 8.5) * power;
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: i % 2 === 0 ? "#09F260" : "#FFFFFF", // Emerald or White
              angle,
              speed,
              size: gsap.utils.random(1.4, 2.5),
              type: "crackle"
            })
          );
        }
        // 5. Twinkling Silver Strobes & Gold Chrysanthemums (New Year / Wedding finale look)
        const finaleSparkleCount = 60;
        for (let i = 0; i < finaleSparkleCount; i++) {
          const angle = (Math.PI * 2 * i) / finaleSparkleCount + (Math.random() - 0.5) * 0.12;
          const speed = gsap.utils.random(4, 10) * power;
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: i % 2 === 0 ? "#ffd166" : "#FFFFFF", // Gold or Silver
              angle,
              speed,
              size: gsap.utils.random(1.2, 2.4),
              type: i % 2 === 0 ? "chrysanthemum" : "strobe"
            })
          );
        }
      } else {
        // Standard random firework explosion
        const count = Math.floor(gsap.utils.random(80, 100) * power);
        // Added realistic Crossette, Strobe (twinkling), and Chrysanthemum (gold sparkle rain) types
        const types = ["peony", "willow", "crackle", "crossette", "strobe", "chrysanthemum"];
        const type = types[Math.floor(Math.random() * types.length)];
        
        for (let index = 0; index < count; index += 1) {
          const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.12;
          const speed = gsap.utils.random(2.8, 8.2) * power * (0.6 + Math.random() * 0.6);
          sparks.push(
            new FireworkSpark({
              x,
              y,
              color: fireworkColors[index % fireworkColors.length] || color,
              angle,
              speed,
              size: gsap.utils.random(1.2, 2.5),
              type
            })
          );
        }
      }
    };

    const launchRandomRocket = () => {
      rockets.push(
        new FireworkRocket({
          x: gsap.utils.random(80, window.innerWidth - 80),
          y: window.innerHeight + 18,
          targetX: gsap.utils.random(120, window.innerWidth - 120),
          targetY: gsap.utils.random(90, window.innerHeight * 0.46),
          color: fireworkColors[gsap.utils.random(0, fireworkColors.length - 1, 1)]
        })
      );
    };

    const launchFinale = () => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight * 0.42;
      const corners = [
        [0, window.innerHeight],
        [window.innerWidth, window.innerHeight],
        [0, 0],
        [window.innerWidth, 0]
      ];

      corners.forEach(([x, y], index) => {
        rockets.push(
          new FireworkRocket({
            x,
            y,
            targetX: centerX,
            targetY: centerY,
            color: fireworkColors[index % fireworkColors.length],
            speed: 15,
            direct: true
          })
        );
      });
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = event.clientX || (event.touches && event.touches[0]?.clientX);
      const clientY = event.clientY || (event.touches && event.touches[0]?.clientY);
      
      if (clientX !== undefined && clientY !== undefined) {
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        interactiveSparks.push(new InteractiveSpark(x, y));
        if (Math.random() < 0.35) {
          interactiveSparks.push(new InteractiveSpark(x, y));
        }
      }
    };

    const tick = (time) => {
      const elapsed = time - startedAt;
      
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(17, 7, 8, 0.18)"; // elegant deep dark background fade
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";

      if (!finaleTriggered && elapsed >= 8000) {
        finaleTriggered = true;
        launchFinale();
      }

      // Update and draw rocket trail sparks
      for (let index = trailSparks.length - 1; index >= 0; index -= 1) {
        const ts = trailSparks[index];
        if (!ts.update()) {
          trailSparks.splice(index, 1);
        } else {
          ts.draw(ctx);
        }
      }

      // Update and draw interactive stardust sparks
      for (let index = interactiveSparks.length - 1; index >= 0; index -= 1) {
        const is = interactiveSparks[index];
        if (!is.update()) {
          interactiveSparks.splice(index, 1);
        } else {
          is.draw(ctx);
        }
      }

      // Update and draw rockets
      for (let index = rockets.length - 1; index >= 0; index -= 1) {
        const rocket = rockets[index];
        const shouldExplode = rocket.update(trailSparks);
        rocket.draw(ctx);

        if (shouldExplode) {
          if (rocket.direct) {
            if (!hasGrandFinaleExploded) {
              hasGrandFinaleExploded = true;
              explode(rocket.targetX, rocket.targetY, rocket.color, 1.5, true);
            }
          } else {
            explode(rocket.x, rocket.y, rocket.color, 1.0, false);
          }
          rockets.splice(index, 1);
        }
      }

      // Update and draw explosion sparks
      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        if (!spark.update(sparks)) {
          sparks.splice(index, 1);
        } else {
          spark.draw(ctx);
        }
      }

      if (!finaleNotified && elapsed >= 9400) {
        finaleNotified = true;
        onFinaleRef.current?.();
      }

      animationFrame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    
    launchRandomRocket();
    randomRocketTimer = window.setInterval(() => {
      if (performance.now() - startedAt < 8000) {
        launchRandomRocket();
      }
    }, 450);
    animationFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.clearInterval(randomRocketTimer);
      cancelAnimationFrame(animationFrame);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[2] h-full w-full pointer-events-none" />;
};

const CelebrationBalloon = ({ balloon, onPop }) => {
  const balloonRef = useRef(null);

  useLayoutEffect(() => {
    const element = balloonRef.current;

    if (!element) {
      return undefined;
    }

    const tween = gsap.fromTo(
      element,
      {
        y: "12vh",
        x: 0,
        opacity: 0,
        scale: balloon.scale,
        rotate: balloon.rotate
      },
      {
        y: "-128vh",
        x: `random(-40, 40)`,
        opacity: 1,
        rotate: balloon.rotate * -1,
        duration: balloon.duration,
        ease: "none",
        onComplete: () => onPop(balloon.id, false)
      }
    );

    const sway = gsap.to(element, {
      x: `+=${balloon.sway}`,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    return () => {
      tween.kill();
      sway.kill();
    };
  }, [balloon, onPop]);

  return (
    <button
      ref={balloonRef}
      type="button"
      onClick={(event) => onPop(balloon.id, true, event)}
      className="absolute bottom-[-18vh] z-10 h-32 w-20 text-current opacity-0 drop-shadow-[0_22px_44px_rgba(255,255,255,0.24)]"
      style={{
        left: `${balloon.left}%`,
        color: balloon.color,
        transformOrigin: "50% 100%"
      }}
      aria-label="Pop balloon"
    >
      <svg viewBox="0 0 100 155" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id={`balloonShine-${balloon.id}`} cx="34%" cy="24%" r="68%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.94)" />
            <stop offset="26%" stopColor="rgba(255,255,255,0.58)" />
            <stop offset="52%" stopColor="currentColor" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.72" />
          </radialGradient>
          <linearGradient id={`balloonEdge-${balloon.id}`} x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.54)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
          </linearGradient>
        </defs>
        <path
          d="M50,3 C18,3 3,31 3,61 C3,91 25,112 50,112 C75,112 97,91 97,61 C97,31 82,3 50,3 Z"
          fill={`url(#balloonShine-${balloon.id})`}
          stroke={`url(#balloonEdge-${balloon.id})`}
          strokeWidth="2"
        />
        <path d="M27,24 C18,36 16,52 19,67" stroke="rgba(255,255,255,0.56)" strokeWidth="5" strokeLinecap="round" fill="none" />
        <polygon points="50,110 42,122 58,122" fill="currentColor" opacity="0.9" />
        <path d="M50,121 C42,133 57,140 48,153" stroke="rgba(255,255,255,0.58)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    </button>
  );
};

const CinematicUnlockSequence = ({ creatorName, celebrantName, occasion, onComplete }) => {
  const rootRef = useRef(null);
  const topRibbonRef = useRef(null);
  const bottomRibbonRef = useRef(null);
  const genericTitleRef = useRef(null);
  const celebrationRef = useRef(null);
  const sloganRef = useRef(null);
  const [activeBalloons, setActiveBalloons] = useState([]);
  const [fireworksActive, setFireworksActive] = useState(false);
  const [finaleRevealed, setFinaleRevealed] = useState(false);
  const celebrationTitle = getCelebrationTitle(occasion, celebrantName);

  const removeBalloon = useMemo(
    () => (balloonId, burst = false, event) => {
      if (burst && event?.currentTarget) {
        gsap.to(event.currentTarget, {
          scale: 0,
          opacity: 0,
          duration: 0.2,
          ease: "back.in(1.9)"
        });
      }

      window.setTimeout(() => {
        setActiveBalloons((current) => current.filter((item) => item.id !== balloonId));
      }, burst ? 180 : 0);
    },
    []
  );

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.set(genericTitleRef.current, { opacity: 0, y: 24, filter: "blur(10px)" });
      gsap.set(celebrationRef.current?.children || [], { opacity: 0, scale: 0.84, y: 34, filter: "blur(14px)" });
      gsap.set(sloganRef.current, { opacity: 0, y: 26, scale: 0.95, filter: "blur(10px)" });

      const timeline = gsap.timeline({
        defaults: { ease: "power3.inOut" }
      });

      timeline
        .fromTo(
          [topRibbonRef.current, bottomRibbonRef.current],
          { scaleX: 0, transformOrigin: "50% 50%" },
          { scaleX: 1, duration: 0.75, stagger: 0.08 }
        )
        .to(topRibbonRef.current, { xPercent: -112, rotate: -3, duration: 0.72 }, "+=0.25")
        .to(bottomRibbonRef.current, { xPercent: 112, rotate: 3, duration: 0.72 }, "<")
        .add(() => setFireworksActive(true), "-=0.15")
        .to(rootRef.current, { backgroundColor: "rgba(6, 10, 18, 0.94)", duration: 0.5 }, "-=0.2")
        .to(genericTitleRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75 }, "-=0.1");
    }, rootRef);

    return () => context.revert();
  }, [onComplete]);

  useLayoutEffect(() => {
    if (!finaleRevealed) {
      return undefined;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline
        .to(genericTitleRef.current, { opacity: 0, y: -34, filter: "blur(12px)", duration: 0.7, ease: "power3.inOut" })
        .to(
          celebrationRef.current?.children || [],
          {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
            stagger: 0.055,
            duration: 0.86,
            ease: "back.out(1.7)"
          },
          "-=0.15"
        )
        .to(sloganRef.current, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.86, ease: "power3.out" }, "-=0.25")
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.85,
            ease: "power2.inOut",
            onComplete: () => {
              setFireworksActive(false);
              onComplete();
            }
          },
          "+=4.8"
        );
    }, rootRef);

    return () => context.revert();
  }, [finaleRevealed, onComplete]);

  useEffect(() => {
    let batch = 0;
    const spawn = () => {
      const count = gsap.utils.random(3, 4, 1);
      const nextBalloons = Array.from({ length: count }, (_, index) => ({
        id: `${Date.now()}-${batch}-${index}`,
        left: gsap.utils.random(4, 92),
        color: balloonPalette[gsap.utils.random(0, balloonPalette.length - 1, 1)],
        scale: gsap.utils.random(0.78, 1.18),
        rotate: gsap.utils.random(-8, 8),
        duration: gsap.utils.random(8, 12),
        sway: gsap.utils.random(-40, 40)
      }));

      batch += 1;
      // Optimization: Slice count reduced from 28 to 16 to decrease simultaneous DOM rendering layout overhead
      setActiveBalloons((current) => [...current.slice(-16), ...nextBalloons]);
    };

    spawn();
    const interval = window.setInterval(spawn, 2000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div ref={rootRef} className="fixed inset-0 z-[80] overflow-hidden bg-[#110708] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.13),transparent_28%),linear-gradient(135deg,rgba(232,93,79,0.38),rgba(6,10,18,0.92))]" />
      <FireworksCanvas active={fireworksActive} onFinale={() => setFinaleRevealed(true)} />

      <div
        ref={topRibbonRef}
        className="absolute left-1/2 top-1/2 h-20 w-[130vw] -translate-x-1/2 -translate-y-[70%] bg-gradient-to-b from-[#ff4d5f] via-[#c41230] to-[#76091b] shadow-[0_22px_80px_rgba(255,40,70,0.48)]"
        style={{ clipPath: "polygon(0 16%, 100% 0, 96% 50%, 100% 100%, 0 84%, 4% 50%)" }}
      />
      <div
        ref={bottomRibbonRef}
        className="absolute left-1/2 top-1/2 h-20 w-[130vw] -translate-x-1/2 translate-y-[10%] bg-gradient-to-b from-[#ff9aaa] via-[#df173a] to-[#7a0719] shadow-[0_22px_80px_rgba(255,40,70,0.4)]"
        style={{ clipPath: "polygon(4% 0, 100% 15%, 96% 50%, 100% 85%, 4% 100%, 0 50%)" }}
      />

      {activeBalloons.map((balloon) => (
        <CelebrationBalloon key={balloon.id} balloon={balloon} onPop={removeBalloon} />
      ))}

      <div className="pointer-events-none absolute inset-x-4 top-1/2 z-20 mx-auto max-w-6xl -translate-y-1/2 text-center select-none">
        <div ref={genericTitleRef} className="flex flex-col items-center">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.4em] text-[#ffd166]/90 drop-shadow-[0_2px_8px_rgba(255,209,102,0.3)]">Unlocked</p>
          <h1 className="text-3xl font-black leading-[1.1] sm:text-5xl lg:text-6xl tracking-tight text-white/95">
            A secret timeline from <span className="bg-gradient-to-r from-[#ffd166] to-[#ff4d6d] bg-clip-text text-transparent">{creatorName}</span>
          </h1>
        </div>
        
        <div className="flex flex-col items-center justify-center mt-6">
          <h2 ref={celebrationRef} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-6xl font-black leading-[0.95] sm:text-8xl lg:text-9xl tracking-tighter">
            {`✨ ${celebrationTitle} ✨`.split(" ").map((word, index) => (
              <span 
                key={`${word}-${index}`} 
                className="inline-block bg-gradient-to-br from-white via-[#ffd166] to-[#ff4d6d] bg-clip-text text-transparent drop-shadow-[0_10px_45px_rgba(255,77,109,0.35)] filter"
                style={{ textShadow: "0 0 40px rgba(255, 77, 109, 0.2)" }}
              >
                {word}
              </span>
            ))}
          </h2>
          
          <div
            ref={sloganRef}
            className="mx-auto mt-10 max-w-2xl rounded-[1.6rem] border border-white/15 bg-gradient-to-b from-white/12 via-white/8 to-white/5 px-8 py-6 text-lg font-medium leading-8 text-white/90 shadow-[0_30px_100px_rgba(255,77,109,0.22),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-md"
          >
            <Sparkles className="inline-block mr-2 mb-1 text-[#ffd166] animate-pulse" size={18} />
            Your personal universe of shared moments, inside jokes, and magic.
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineItemImage = ({ story, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const originalUrl = story.originalImageUrl;
  const aiUrl = story.aiGeneratedImageUrl || demoWish.timelineStories[index % demoWish.timelineStories.length].aiGeneratedImageUrl;

  if (!originalUrl) {
    return (
      <div className="overflow-hidden rounded-[1.25rem] bg-white/10 h-72 w-full md:h-full min-h-[300px]">
        <img
          src={aiUrl}
          alt={`Memory ${index + 1}`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div 
      className="perspective-1000 w-full h-72 md:h-full min-h-[320px] cursor-pointer group select-none"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={`relative w-full h-full transform-style-3d transition-transform duration-700 ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT: Original photo with a polaroid border & tape accent */}
        <div className="absolute inset-0 w-full h-full backface-hidden rounded-[1.25rem] bg-[#fbf9f5] text-stone-800 p-4 pb-6 flex flex-col justify-between shadow-2xl border border-stone-200">
          {/* Tape Accent */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 border border-white/60 shadow-[0_2px_4px_rgba(0,0,0,0.05)] rotate-[-2deg] opacity-75 backdrop-blur-[2px] pointer-events-none z-10" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.15), rgba(255,255,255,0.05))" }} />
          
          <div className="w-full flex-1 overflow-hidden rounded-lg bg-stone-100 relative">
            <img
              src={originalUrl}
              alt={`Original Memory ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/10 to-transparent pointer-events-none" />
          </div>
          
          <div className="mt-4 text-center">
            <span className="font-serif italic text-base text-stone-500 font-medium">Our Original Moment</span>
            <div className="mt-1 flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full w-fit mx-auto">
              <Sparkles size={9} /> Tap to reveal AI magic
            </div>
          </div>
        </div>

        {/* BACK: AI Cinematic Painting */}
        <div className="absolute inset-0 w-full h-full backface-hidden [transform:rotateY(180deg)] rounded-[1.25rem] overflow-hidden bg-stone-950 shadow-2xl border border-white/10">
          <img
            src={aiUrl}
            alt={`AI Memory ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/90 shadow-md flex items-center gap-1">
            <span>✨ Tap to see original photo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineItem = ({ story, index }) => (
  <motion.article
    data-timeline-card
    data-scene={getStoryScene(story.text)}
    className="relative grid gap-5 rounded-[1.6rem] border border-white/10 bg-[#0d1220]/92 p-4 md:grid-cols-[0.86fr_1.14fr] md:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
    initial={{ opacity: 0, y: 34, scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-120px" }}
    transition={{ duration: 0.55, ease: "easeOut" }}
  >
    <TimelineItemImage story={story} index={index} />
    <div className="flex min-h-64 flex-col justify-between p-1 md:p-3">
      <span className="text-sm font-black uppercase tracking-[0.24em] text-[#ffc857]">Memory {String(index + 1).padStart(2, "0")}</span>
      <p className="mt-8 text-2xl font-black leading-tight text-white md:text-4xl">{story.text}</p>
      <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-white/45">
        {story.originalImageUrl ? "Original photo & AI transformation" : "AI-painted timeline frame"}
      </p>
    </div>
  </motion.article>
);

// EnvelopeLetter component replaced by MemoryBook

const WishViewPage = ({ slug }) => {
  const ambientRef = useRef(null);
  const pageRef = useRef(null);
  const [metadata, setMetadata] = useState(null);
  const [wishPage, setWishPage] = useState(null);
  const [unlockingWish, setUnlockingWish] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const lockNames = useMemo(
    () => ({
      senderName: metadata?.creatorName || demoWish.creatorName,
      recipientName: metadata?.celebrantName || demoWish.celebrantName
    }),
    [metadata]
  );

  useEffect(() => {
    const loadMetadata = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/wishes/${slug}`);

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        setMetadata(data.wishPage);
      } catch (_error) {
        setMetadata(null);
      }
    };

    loadMetadata();
  }, [slug]);

  useLayoutEffect(() => {
    if (!wishPage || !pageRef.current || !ambientRef.current) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set(ambientRef.current, { background: ambientScenes.default });

      gsap.utils.toArray("[data-timeline-card]").forEach((card) => {
        const scene = card.dataset.scene || "default";

        ScrollTrigger.create({
          trigger: card,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => gsap.to(ambientRef.current, { background: ambientScenes[scene], duration: 0.9, ease: "power2.out" }),
          onEnterBack: () => gsap.to(ambientRef.current, { background: ambientScenes[scene], duration: 0.9, ease: "power2.out" })
        });
      });
    }, pageRef);

    return () => context.revert();
  }, [wishPage]);

  const unlockWish = async (passcode) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/api/wishes/unlock/${slug}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ passcode })
      });

      if (!response.ok) {
        throw new Error(response.status === 401 ? "Wrong passcode. Try the special one." : "Could not unlock this wish yet.");
      }

      const data = await response.json();
      setUnlockingWish(data.wishPage);
    } catch (requestError) {
      if (passcode.trim().toLowerCase() === "demo") {
        setUnlockingWish(demoWish);
      } else {
        setError(requestError.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!wishPage && !unlockingWish) {
    return (
      <LockScreen
        senderName={lockNames.senderName}
        recipientName={lockNames.recipientName}
        onUnlock={unlockWish}
        loading={loading}
        error={error}
      />
    );
  }

  if (unlockingWish) {
    return (
      <CinematicUnlockSequence
        creatorName={unlockingWish.creatorName}
        celebrantName={unlockingWish.celebrantName}
        occasion={unlockingWish.occasion}
        onComplete={() => {
          setWishPage(unlockingWish);
          setUnlockingWish(null);
        }}
      />
    );
  }

  const stories = wishPage.timelineStories?.length ? wishPage.timelineStories : demoWish.timelineStories;
  const letter = wishPage.aiGeneratedLetter || demoWish.aiGeneratedLetter;

  return (
    <main ref={pageRef} className="relative min-h-screen overflow-hidden bg-stone-950 text-white">
      <div ref={ambientRef} className="fixed inset-0 z-0 transition-colors duration-700" />
      <div className="fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />

      <section className="relative z-10 grid min-h-screen place-items-center px-4 py-20 sm:px-6">
        {/* Ambient floating petals */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="petal"
              style={{
                left: `${10 + i * 11}%`,
                top: "-20px",
                width: `${8 + (i % 3) * 4}px`,
                height: `${12 + (i % 3) * 6}px`,
                background: ["#e8a0a8","#f5bcc0","#dba0b8","#e8c8a0","#c9a0d4","#f0a8b8","#d4b8e0","#e8d4b0"][i % 8],
                animationDuration: `${9 + i * 1.5}s`,
                animationDelay: `${i * 0.8}s`,
                opacity: 0.5,
              }}
            />
          ))}
        </div>

        <motion.div
          className="relative z-10 mx-auto max-w-5xl text-center"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-[#c9a84c]/25 bg-[#c9a84c]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[#e8cc7a]">
            <Heart size={13} />
            Unlocked for {wishPage.celebrantName}
          </div>
          <h1
            className="font-serif text-5xl font-light leading-[1.08] text-[#f0e6d3] sm:text-7xl lg:text-[86px]"
            style={{ fontFamily: "Cormorant Garamond, Georgia, serif" }}
          >
            A secret timeline{" "}
            <span className="italic" style={{ color: "#c9546a" }}>from</span>{" "}
            <span className="shimmer-text glow-text-gold">{wishPage.creatorName}.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/55">
            Scroll through the moments, then open the letter waiting at the end.
          </p>
          <div className="mx-auto mt-10 max-w-2xl">
            <Countdown targetDate={wishPage.targetDate} />
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/18 to-transparent" />
        <div className="relative mx-auto grid max-w-5xl gap-10">
          {stories.map((story, index) => (
            <TimelineItem key={`${story.text}-${index}`} story={story} index={index} />
          ))}
        </div>
      </section>

      <div className="relative z-10">
        <MemoryBook
          shayaris={letter.shayaris || (letter.shayari ? [letter.shayari] : [])}
          timelineStories={stories}
          celebrantName={wishPage.celebrantName}
          creatorName={wishPage.creatorName}
        />

        <section className="px-4 pb-14 text-center sm:px-6">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
            <Sparkles size={15} />
            Made with memories
          </div>
        </section>
      </div>
    </main>
  );
};

export default WishViewPage;
