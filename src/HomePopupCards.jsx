import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "./components/MotionPrimitives";

const SPOTLIGHT_CARDS = [
  {
    id: "zsoft-role",
    title: "Recent Role · 2.3 months",
    text: "Full Stack Developer & Digital Marketing Specialist at ZSOFT TECHNOLOGY SERVICES PRIVATE LIMITED.",
    href: "#experience",
  },
  {
    id: "meta-ads",
    title: "Meta Ads Case Studies",
    text: "Lead generation campaigns for Bulk Chat Support & AI Call Agents.",
    href: "#case-studies",
  },
];

export default function HomePopupCards({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKey(e) {
      if (e.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.aside
          className="hp-spotlight"
          aria-label="Portfolio highlights"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.35, delay: 0.55, ease: EASE_OUT }}
        >
          <div className="hp-head">
            <div>
              <div className="hp-title">Highlights</div>
              <div className="hp-sub">Full Stack + Meta Ads</div>
            </div>
            <button
              className="hp-close-btn"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Dismiss highlights"
            >
              ✕
            </button>
          </div>

          <div className="hp-spotlight-list">
            {SPOTLIGHT_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="hp-card"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  onNavigate?.(card.href);
                }}
              >
                <div className="hp-card-title">{card.title}</div>
                <div className="hp-card-text">{card.text}</div>
              </a>
            ))}
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
