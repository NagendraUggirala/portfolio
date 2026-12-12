import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import nagendraImg from "../nagendra.png";
import { HERO_DATA } from "../data/portfolioData";
import { EASE_OUT } from "./MotionPrimitives";

export default function Hero({ theme, onNavigate }) {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const points = [];

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const count = window.innerWidth < 768 ? 22 : 42;
    for (let i = 0; i < count; i += 1) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.6,
        o: Math.random() * 0.35 + 0.1,
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === "dark";
      const dotRgb = isDark ? "147, 197, 253" : "37, 99, 235";

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${p.o})`;
        ctx.fill();
      }

      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.strokeStyle = `rgba(${dotRgb}, ${0.09 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [shouldReduceMotion, theme]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.52, ease: EASE_OUT },
    },
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="hero-content">
        <motion.div
          className="hi"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badges" variants={itemVariants}>
            {HERO_DATA.badges.map((badge) => (
              <span
                key={badge.text}
                className={`hbadge ${badge.tone === "accent" ? "hbadge-accent" : ""}`}
              >
                {badge.text}
              </span>
            ))}
          </motion.div>

          <motion.h1 className="htitle" variants={itemVariants}>
            <span className="l1">{HERO_DATA.firstName}</span>{" "}
            <span className="l2">{HERO_DATA.lastName}</span>
          </motion.h1>

          <motion.p className="hrole" variants={itemVariants}>
            {HERO_DATA.role}
          </motion.p>

          <motion.p className="hdesc" variants={itemVariants}>
            {HERO_DATA.description}
          </motion.p>

          <motion.div className="hacts" variants={itemVariants}>
            <motion.a
              href={HERO_DATA.primaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(HERO_DATA.primaryCta.href);
              }}
              className="bprim"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              {HERO_DATA.primaryCta.label}
            </motion.a>
            <motion.a
              href={HERO_DATA.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(HERO_DATA.secondaryCta.href);
              }}
              className="bsec"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              {HERO_DATA.secondaryCta.label}
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hphoto-wrap"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
        >
          <img
            className="hphoto"
            src={nagendraImg}
            alt="Nagendra Uggirala, Full Stack Developer and Digital Marketing Specialist"
            width={520}
            height={380}
          />
        </motion.div>
      </div>
    </section>
  );
}
