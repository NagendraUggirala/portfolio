import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CASE_STUDIES_META,
  META_ADS_CASE_STUDIES,
  getCampaignComparisonData,
} from "../data/caseStudies";
import { CountUpMetric, EASE_OUT, SectionHeader } from "./MotionPrimitives";

function ComparisonTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const row = payload[0]?.payload;

  return (
    <div className="cs-chart-tooltip">
      <div className="cs-chart-tooltip-title">{label}</div>
      <div className="cs-chart-tooltip-row">
        <span className="cs-dot cs-dot-bulk" />
        <span>Bulk Chat Support:</span>
        <strong>{row?.bulkDisplay ?? "[ADD REAL VALUE]"}</strong>
      </div>
      <div className="cs-chart-tooltip-row">
        <span className="cs-dot cs-dot-ai" />
        <span>AI Call Agents:</span>
        <strong>{row?.aiDisplay ?? "[ADD REAL VALUE]"}</strong>
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  const [selectedView, setSelectedView] = useState("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleStudies = useMemo(() => {
    if (selectedView === "all") return META_ADS_CASE_STUDIES;
    return META_ADS_CASE_STUDIES.filter((s) => s.id === selectedView);
  }, [selectedView]);

  const comparison = useMemo(
    () => getCampaignComparisonData(META_ADS_CASE_STUDIES),
    []
  );

  return (
    <section id="case-studies" className="section-surface-alt">
      <div className="sw">
        <SectionHeader
          label={CASE_STUDIES_META.sectionLabel}
          titleLead={CASE_STUDIES_META.sectionTitleLead}
          titleAccent={CASE_STUDIES_META.sectionTitleAccent}
          subtitle={CASE_STUDIES_META.sectionSubtitle}
        />

        <motion.div
          className="cs-toolbar"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div className="pfil cs-tabs" role="tablist" aria-label="Filter Meta Ads case studies">
            <button
              type="button"
              role="tab"
              aria-selected={selectedView === "all"}
              className={`fb${selectedView === "all" ? " active" : ""}`}
              onClick={() => setSelectedView("all")}
            >
              <span>All Campaigns</span>
            </button>
            {META_ADS_CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={selectedView === study.id}
                className={`fb${selectedView === study.id ? " active" : ""}`}
                onClick={() => setSelectedView(study.id)}
              >
                <span>{study.title}</span>
              </button>
            ))}
          </div>

          {CASE_STUDIES_META.placeholderNotice ? (
            <div className="cs-data-hint" role="note">
              <span>{CASE_STUDIES_META.placeholderNotice}</span>
            </div>
          ) : null}
        </motion.div>

        <div className="cs-list">
          {visibleStudies.map((study, studyIdx) => (
            <motion.article
              key={study.id}
              className="cs-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: studyIdx * 0.08, ease: EASE_OUT }}
            >
              <header className="cs-card-head">
                <div>
                  <span className="cs-badge">{study.badge}</span>
                  <h3 className="cs-title">{study.title}</h3>
                  <p className="cs-oneliner">{study.productOneLiner}</p>
                </div>
                <div className="cs-objective-pill">
                  <span className="cs-objective-k">Objective</span>
                  <span className="cs-objective-v">{study.objective}</span>
                </div>
              </header>

              <div className="cs-setup-box">
                <h4 className="cs-subhead">Campaign Setup</h4>
                <dl className="cs-setup-grid">
                  <div className="cs-setup-item">
                    <dt>Platform</dt>
                    <dd>{study.setup.platform}</dd>
                  </div>
                  <div className="cs-setup-item">
                    <dt>Objective</dt>
                    <dd>{study.setup.objective}</dd>
                  </div>
                  <div className="cs-setup-item">
                    <dt>Audience Targeting</dt>
                    <dd>{study.setup.audienceTargeting}</dd>
                  </div>
                  <div className="cs-setup-item">
                    <dt>Placement</dt>
                    <dd>{study.setup.placement}</dd>
                  </div>
                  <div className="cs-setup-item">
                    <dt>Creative Types</dt>
                    <dd className="cs-creative-chips">
                      {study.setup.creativeTypes.map((type) => (
                        <span key={type} className="ptch">
                          {type}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="cs-setup-item">
                    <dt>Budget</dt>
                    <dd>
                      {String(study.setup.budget).includes("ADD REAL") ? (
                        <span className="cs-inline-placeholder">
                          {study.setup.budget}
                        </span>
                      ) : (
                        <strong>{study.setup.budget}</strong>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="cs-metrics-block">
                <h4 className="cs-subhead">Campaign Metrics</h4>
                <div className="cs-metrics-grid">
                  {study.metrics.map((metric) => (
                    <motion.div
                      key={metric.key}
                      className="cs-metric-card"
                      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="cs-metric-label">
                        <span>{metric.label}</span>
                        {metric.note ? (
                          <span className="cs-metric-note">{metric.note}</span>
                        ) : null}
                      </div>
                      <div className="cs-metric-value">
                        <CountUpMetric value={metric.value} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="cs-insights-grid">
                <div className="cs-insight-panel">
                  <h4 className="cs-subhead">What Worked &amp; What I Optimized</h4>
                  <ul className="cs-bullet-list">
                    {study.optimizations.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="cs-insight-panel">
                  <h4 className="cs-subhead">Results &amp; Key Learnings</h4>
                  <ul className="cs-bullet-list">
                    {study.resultsAndLearnings.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Comparison Block: Bulk Chat Support vs AI Call Agents */}
        <motion.div
          className="cs-comparison-card"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
        >
          <div className="cs-comparison-head">
            <div>
              <span className="cs-badge">Head-to-Head Comparison</span>
              <h3 className="cs-title">Bulk Chat Support vs AI Call Agents</h3>
              <p className="cs-oneliner">
                Side-by-side CPL and CPM benchmark across both Meta Ads lead generation campaigns.
              </p>
            </div>
            {!comparison.hasNumericChartData ? (
              <span className="cs-awaiting-badge">
                Awaiting real numbers in src/data/caseStudies.js
              </span>
            ) : null}
          </div>

          <div className="cs-sbs-grid">
            <div className="cs-sbs-box">
              <div className="cs-sbs-metric-name">Cost Per Lead (CPL)</div>
              <div className="cs-sbs-pair">
                <div className="cs-sbs-col">
                  <span className="cs-sbs-camp">
                    <span className="cs-dot cs-dot-bulk" /> Bulk Chat Support
                  </span>
                  <strong className="cs-sbs-val">
                    <CountUpMetric value={comparison.sideBySide.cpl.bulk} />
                  </strong>
                </div>
                <div className="cs-sbs-col">
                  <span className="cs-sbs-camp">
                    <span className="cs-dot cs-dot-ai" /> AI Call Agents
                  </span>
                  <strong className="cs-sbs-val">
                    <CountUpMetric value={comparison.sideBySide.cpl.aiCalls} />
                  </strong>
                </div>
              </div>
            </div>

            <div className="cs-sbs-box">
              <div className="cs-sbs-metric-name">Cost Per 1,000 Impressions (CPM)</div>
              <div className="cs-sbs-pair">
                <div className="cs-sbs-col">
                  <span className="cs-sbs-camp">
                    <span className="cs-dot cs-dot-bulk" /> Bulk Chat Support
                  </span>
                  <strong className="cs-sbs-val">
                    <CountUpMetric value={comparison.sideBySide.cpm.bulk} />
                  </strong>
                </div>
                <div className="cs-sbs-col">
                  <span className="cs-sbs-camp">
                    <span className="cs-dot cs-dot-ai" /> AI Call Agents
                  </span>
                  <strong className="cs-sbs-val">
                    <CountUpMetric value={comparison.sideBySide.cpm.aiCalls} />
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="cs-chart-wrap" aria-label="Campaign metrics comparison chart">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={comparison.chartData}
                margin={{ top: 12, right: 16, left: 0, bottom: 4 }}
                barGap={8}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(100, 116, 139, 0.22)"
                  vertical={false}
                />
                <XAxis
                  dataKey="metric"
                  tick={{ fill: "var(--text-muted)", fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: "var(--card-border)" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--text-faint)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                />
                <Tooltip content={<ComparisonTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                <Bar
                  dataKey="bulkValue"
                  name="Bulk Chat Support"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                  minPointSize={8}
                />
                <Bar
                  dataKey="aiValue"
                  name="AI Call Agents"
                  fill="#0f172a"
                  radius={[6, 6, 0, 0]}
                  minPointSize={8}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
