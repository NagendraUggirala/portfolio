import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROJECTS_LIST } from "../data/portfolioData";
import { EASE_OUT, SectionHeader } from "./MotionPrimitives";

const FILTERS = [
  { id: "all", label: "All", icon: "▦" },
  { id: "react", label: "React", icon: "⚛️" },
  { id: "ai", label: "AI", icon: "🧠" },
  { id: "fullstack", label: "Full Stack", icon: "🧱" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS_LIST;
    return PROJECTS_LIST.filter((project) => project.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="section-surface-base">
      <div className="sw">
        <SectionHeader
          label="Portfolio Highlights"
          titleLead="Selected"
          titleAccent="Projects"
          subtitle="A curated selection of projects showcasing frontend, full-stack, and AI-driven development."
        />

        <div className="pfil" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <motion.button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`fb${isActive ? " active" : ""}`}
                onClick={() => setActiveFilter(filter.id)}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              >
                <span className="fbi" aria-hidden="true">
                  {filter.icon}
                </span>
                <span>{filter.label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="pgrid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.name}
              className="pc"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.48, delay: index * 0.06, ease: EASE_OUT }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="ph">
                <div className="pi" aria-hidden="true">
                  {project.icon}
                </div>
                <div className="pls">
                  {project.github ? (
                    <a
                      href={project.github}
                      className="pl"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                      aria-label={`View source code for ${project.name} on GitHub`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.09.39-1.98 1.03-2.67-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.69 1.03 1.58 1.03 2.67 0 3.82-2.34 4.66-4.57 4.91.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
                      </svg>
                    </a>
                  ) : null}
                  {project.homepage ? (
                    <a
                      href={project.homepage}
                      className="pl"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Live Demo"
                      aria-label={`View live demo for ${project.name}`}
                    >
                      🔗
                    </a>
                  ) : null}
                </div>
              </div>

              <h3 className="pt">{project.name}</h3>

              <div className="pd">
                <ul>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="pst">
                {project.stack.map((tech) => (
                  <span key={tech} className="ptch">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pacts">
                {project.github ? (
                  <motion.a
                    href={project.github}
                    className="pbtn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View code for ${project.name}`}
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  >
                    View Code
                  </motion.a>
                ) : null}
                {project.homepage ? (
                  <motion.a
                    href={project.homepage}
                    className="pbtn pbtn-live"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo for ${project.name}`}
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  >
                    Live Demo
                  </motion.a>
                ) : null}
              </div>

              <div className="pss" aria-label="Repository statistics">
                <span className="pstat">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  {project.stars}
                </span>
                <span className="pstat">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <line x1="18" y1="2" x2="18" y2="9" />
                    <line x1="18" y1="20" x2="18" y2="22" />
                    <polyline points="6 2 6 6 18 9 6 18 6 22" />
                  </svg>
                  {project.forks}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
