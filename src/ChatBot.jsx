import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "./components/MotionPrimitives";

const QUICK_CARDS = [
  {
    id: "work",
    icon: "💼",
    title: "Latest Experience",
    prompt: "Tell me about your recent work experience.",
    reply:
      "I worked for 2.3 months at ZSOFT TECHNOLOGY SERVICES PRIVATE LIMITED as a Full Stack Developer and Digital Marketing Specialist — building web features and APIs while planning and optimizing Meta Ads lead generation campaigns.",
  },
  {
    id: "meta-ads",
    icon: "📈",
    title: "Meta Ads Case Studies",
    prompt: "Tell me about your Meta Ads lead generation campaigns.",
    reply:
      "I managed Meta (Facebook & Instagram) lead generation campaigns for two SaaS products: Bulk Chat Support and AI Call Agents, testing video, image, and carousel creatives and optimizing audiences, CPL, and landing flows.",
  },
  {
    id: "hms",
    icon: "🏥",
    title: "HMS Mobile App",
    prompt: "Tell me about your HMS mobile app project.",
    reply:
      "The HMS project is a cross-platform hospital management solution with role-based dashboards, appointment flow, and AI-supported patient workflows.",
  },
];

function getBotReply(message) {
  const text = message.toLowerCase();

  if (text.includes("hi") || text.includes("hello") || text.includes("hey")) {
    return "Hello! Ask me about Nagendra's full-stack development work, Meta Ads case studies, projects, skills, education, or contact details.";
  }
  if (text.includes("name")) {
    return "This portfolio belongs to Nagendra Uggirala, a Full Stack Developer and Digital Marketing Specialist (Meta Ads).";
  }
  if (text.includes("meta") || text.includes("ads") || text.includes("marketing") || text.includes("case") || text.includes("bulk chat") || text.includes("call agent")) {
    return "Check the Meta Ads Lead Generation section for two SaaS case studies: Bulk Chat Support and AI Call Agents — covering campaign setup, creative/audience testing, metrics, and a side-by-side CPL & CPM comparison.";
  }
  if (text.includes("zsoft") || text.includes("experience") || text.includes("work")) {
    return "At ZSOFT TECHNOLOGY SERVICES PRIVATE LIMITED (2.3 months), I worked as a Full Stack Developer and Digital Marketing Specialist. Earlier, I completed a Frontend Developer Internship at VeriTech Software IT Services.";
  }
  if (text.includes("project")) {
    return "You can check the Selected Projects section for React, FastAPI, full-stack, and AI-integrated SaaS projects.";
  }
  if (text.includes("hms") || text.includes("hospital")) {
    return "The HMS project is a cross-platform hospital management app with role-based modules, scheduling, and AI-assisted workflows.";
  }
  if (text.includes("recruiter") || text.includes("recruitment")) {
    return "The AI Recruiter platform focuses on streamlined hiring workflows, role-based access control, and smart candidate evaluation support.";
  }
  if (text.includes("skill") || text.includes("tech")) {
    return "My core stack includes React.js, JavaScript, FastAPI, REST APIs, PostgreSQL, and Meta Ads Manager for SaaS lead generation.";
  }
  if (text.includes("react")) {
    return "I work extensively with React.js for reusable component architecture, responsive interfaces, and scalable full-stack web applications.";
  }
  if (text.includes("backend") || text.includes("fastapi") || text.includes("api")) {
    return "I build and integrate backend APIs with FastAPI, PostgreSQL, and JWT authentication.";
  }
  if (text.includes("ai")) {
    return "I integrate AI-driven features into web products, including OpenAI-powered workflows and SaaS automation.";
  }
  if (text.includes("education") || text.includes("college") || text.includes("degree")) {
    return "I hold a B.Tech in Electrical and Electronics Engineering from GIET Engineering College and a Diploma in EEE.";
  }
  if (text.includes("certificate") || text.includes("certification")) {
    return "Certifications include NxtWave CCBP 4.0 modules across React.js, Node.js, Python, Git, and HTML/CSS.";
  }
  if (text.includes("intern") || text.includes("internship")) {
    return "I completed a Frontend Developer Internship at VeriTech Software IT Services in Pune, building responsive React.js UIs and integrating REST APIs.";
  }
  if (text.includes("location") || text.includes("where")) {
    return "I am based in Hyderabad, Telangana, India.";
  }
  if (text.includes("resume") || text.includes("cv")) {
    return "You can request my latest resume through the Contact section, and I will share it promptly.";
  }
  if (text.includes("contact") || text.includes("hire")) {
    return "You can reach me from the Contact section or email me at nagendrauggirala@gmail.com.";
  }
  if (text.includes("thanks") || text.includes("thank you")) {
    return "You are welcome! Let me know if you want details on any project or campaign.";
  }

  return "I can answer questions about Full Stack projects, Meta Ads case studies, experience at ZSOFT, skills, education, and contact details.";
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hi! I am Nagendra's portfolio assistant. Ask me about Full Stack work, Meta Ads case studies, projects, or how to get in touch.",
    },
  ]);
  const messagesEndRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  function sendMessage(e) {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    window.setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: getBotReply(text),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 350);
  }

  function handleQuickCardClick(card) {
    const userMessage = {
      id: Date.now() + Math.random(),
      sender: "user",
      text: card.prompt,
    };
    const botMessage = {
      id: Date.now() + Math.random() + 1,
      sender: "bot",
      text: card.reply,
    };
    setMessages((prev) => [...prev, userMessage, botMessage]);
  }

  return (
    <div className="cb-wrap">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="cb-panel"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
          >
            <div className="cb-head">
              <div>
                <div className="cb-title">Portfolio Assistant</div>
                <div className="cb-sub">Online now</div>
              </div>
              <button
                className="cb-close"
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>

            <div className="cb-body">
              <div className="cb-cards">
                {QUICK_CARDS.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    className="cb-card"
                    onClick={() => handleQuickCardClick(card)}
                  >
                    <span className="cb-card-icon" aria-hidden="true">
                      {card.icon}
                    </span>
                    <span className="cb-card-text">{card.title}</span>
                  </button>
                ))}
              </div>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`cb-msg ${msg.sender === "user" ? "cb-user" : "cb-bot"}`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form className="cb-form" onSubmit={sendMessage}>
              <input
                className="cb-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                aria-label="Type your message"
              />
              <button className="cb-send" type="submit">
                Send
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        className="cb-toggle"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      >
        {isOpen ? "Close" : "Chat"}
      </motion.button>
    </div>
  );
}
