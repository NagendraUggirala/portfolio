import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { parseMetricValue } from "../data/caseStudies";

export const EASE_OUT = [0.22, 1, 0.36, 1];

export function SectionHeader({ label, titleLead, titleAccent, subtitle }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="section-head"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
    >
      <div className="slabel">{label}</div>
      <h2 className="stitle">
        <span className="tp">{titleLead}</span>{" "}
        <span className="tg">{titleAccent}</span>
      </h2>
      {subtitle ? <p className="psub">{subtitle}</p> : null}
    </motion.div>
  );
}

export function RevealBlock({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

function formatMetric(num, parsed) {
  const formatted = num.toLocaleString(undefined, {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
  });
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

export function CountUpMetric({ value }) {
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseMetricValue(value), [value]);

  const [display, setDisplay] = useState(() =>
    parsed ? `${parsed.prefix}0${parsed.suffix}` : value
  );

  useEffect(() => {
    hasAnimatedRef.current = false;
  }, [value]);

  useEffect(() => {
    if (!parsed) {
      setDisplay(value);
      return undefined;
    }

    if (shouldReduceMotion) {
      setDisplay(formatMetric(parsed.numeric, parsed));
      hasAnimatedRef.current = true;
      return undefined;
    }

    if (!isInView || hasAnimatedRef.current) {
      return undefined;
    }

    hasAnimatedRef.current = true;
    let rafId = 0;
    const duration = 700;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.numeric * eased;
      setDisplay(formatMetric(current, parsed));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(formatMetric(parsed.numeric, parsed));
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, parsed, shouldReduceMotion, value]);

  const isPlaceholder =
    !parsed && typeof value === "string" && value.includes("ADD REAL");

  return (
    <span
      ref={ref}
      className={isPlaceholder ? "metric-val metric-placeholder" : "metric-val"}
    >
      {display}
    </span>
  );
}
