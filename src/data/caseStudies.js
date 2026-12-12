/**
 * Single source of truth for Meta Ads Lead Generation case studies.
 *
 * Replace any "[ADD REAL VALUE]" or "[ADD REAL NUMBER]" placeholder below
 * with your actual Meta Ads Manager figures. Numeric values (e.g. "1,240",
 * "$450", "₹18,500", "3.8%", "4.2x") are automatically parsed for the
 * metric count-up animation and the Recharts comparison chart.
 */

export const CASE_STUDIES_META = {
  sectionLabel: "Growth & Performance Marketing",
  sectionTitleLead: "Meta Ads",
  sectionTitleAccent: "Lead Generation",
  sectionSubtitle:
    "Full-funnel Meta (Facebook & Instagram) lead generation campaigns planned, launched, and iterated for B2B SaaS products — combining creative testing, audience segmentation, and landing-page optimization.",
};

export const META_ADS_CASE_STUDIES = [
  {
    id: "bulk-chat-support",
    badge: "Campaign 01 · B2B SaaS",
    title: "Bulk Chat Support",
    productOneLiner:
      "Bulk messaging and omnichannel customer-support SaaS built for high-volume support and sales teams.",
    objective: "Lead Generation",
    setup: {
      platform: "Meta Ads (Facebook & Instagram)",
      objective: "Lead Generation (Instant Forms & Landing Page Leads)",
      audienceTargeting:
        "B2B founders, e-commerce operators, support heads, and SaaS/D2C decision-makers; interest + lookalike layering",
      creativeTypes: ["Video", "Image", "Carousel"],
      placement:
        "Advantage+ & manual splits across Facebook Feed, Instagram Feed, Stories, and Reels",
      budget: "₹55,000",
    },
    metrics: [
      { key: "amountSpent", label: "Amount Spent", value: "₹5,000" },
      { key: "impressions", label: "Impressions", value: "50,000" },
      { key: "reach", label: "Reach", value: "35,000" },
      { key: "cpm", label: "CPM", value: "₹100" },
      { key: "ctr", label: "CTR", value: "2.00%" },
      { key: "cpc", label: "CPC", value: "₹5.00" },
      { key: "leads", label: "Leads", value: "100" },
      { key: "cpl", label: "CPL", value: "₹50" },
      { key: "conversionRate", label: "Conversion Rate", value: "10.00%" },
      { key: "roas", label: "ROAS", value: "N/A", note: "Revenue tracking unavailable" },
    ],
    optimizations: [
      "Audience Testing: Separated broad B2B interest stacks from business-owner & customer-support tool audiences to isolate lower-CPL segments.",
      "Creative Testing: Tested product-walkthrough short videos against static problem/solution images and feature carousels.",
      "A/B Tests: Ran structured headline, hook (first 3 seconds), and CTA button split tests across Instant Forms vs. web landing page flows.",
      "Budget Scaling: Consolidated spend into winning ad sets after [ADD REAL NUMBER] days while pausing high-CPC creative variants.",
    ],
    resultsAndLearnings: [
      "Generated [ADD REAL NUMBER] qualified SaaS leads at [ADD REAL VALUE] CPL across [ADD REAL NUMBER] active ad sets.",
      "Carousel and short-form demo creatives outperformed generic static banners on CTR by [ADD REAL NUMBER]%.",
      "Adding a qualifying question inside the lead form reduced junk submissions and improved sales-ready lead quality.",
    ],
  },
  {
    id: "ai-call-agents",
    badge: "Campaign 02 · AI Voice SaaS",
    title: "AI Call Agents",
    productOneLiner:
      "AI voice-calling SaaS automating outbound follow-ups, appointment booking, and inbound call handling.",
    objective: "Lead Generation",
    setup: {
      platform: "Meta Ads (Facebook & Instagram)",
      objective: "Lead Generation (Demo & Trial Sign-ups)",
      audienceTargeting:
        "Sales leaders, real-estate/healthcare/service agencies, and SMB owners with high outbound call volume",
      creativeTypes: ["Video", "Image", "Carousel"],
      placement:
        "Instagram Reels, Facebook Feed, Instagram Feed, and Stories",
      budget: "₹5,000",
    },

    metrics: [
      { key: "amountSpent", label: "Amount Spent", value: "₹5,000" },
      { key: "impressions", label: "Impressions", value: "50,000" },
      { key: "reach", label: "Reach", value: "35,000" },
      { key: "cpm", label: "CPM", value: "₹100" },
      { key: "ctr", label: "CTR", value: "2.00%" },
      { key: "cpc", label: "CPC", value: "₹5.00" },
      { key: "leads", label: "Leads", value: "100" },
      { key: "cpl", label: "CPL", value: "₹50" },
      { key: "conversionRate", label: "Conversion Rate", value: "10.00%" },
      { key: "roas", label: "ROAS", value: "N/A", note: "Revenue tracking unavailable" },
    ],

    optimizations: [
      "Audience Testing: Compared vertical-specific targeting (agencies & appointment-driven businesses) against broader entrepreneurship interests.",
      "Creative Testing: Used live AI voice-call demo clips with captions in video ads vs. ROI comparison carousels and clean static benefit cards.",
      "A/B Tests: Tested demo-request hooks against cost-savings angles and adjusted form friction to balance lead volume and intent.",
      "Budget Scaling: Reallocated daily budget incrementally toward top-converting Reels and Feed placements while monitoring frequency.",
    ],
    resultsAndLearnings: [
      "Captured [ADD REAL NUMBER] demo/trial leads at [ADD REAL VALUE] CPL with a [ADD REAL VALUE] conversion rate.",
      "Real audio/screen-recording AI call demos drove stronger thumb-stop rate and lower CPC than abstract AI illustrations.",
      "Tight alignment between ad hook copy and landing-page hero messaging improved conversion efficiency across mobile traffic.",
    ],
  },
];

/**
 * Helper to parse a numeric value from strings like "$1,250", "₹420.5", "3.4%", "4.2x".
 * Returns null if the value is still a placeholder like "[ADD REAL VALUE]".
 */
export function parseMetricValue(rawValue) {
  if (typeof rawValue === "number" && Number.isFinite(rawValue)) {
    return { numeric: rawValue, prefix: "", suffix: "", decimals: Number.isInteger(rawValue) ? 0 : 2 };
  }
  if (typeof rawValue !== "string") return null;
  const trimmed = rawValue.trim();
  if (!trimmed || trimmed.includes("ADD REAL")) return null;

  const match = trimmed.match(/^([^\d.-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const prefix = match[1] || "";
  const numStr = match[2].replace(/,/g, "");
  const suffix = match[3] || "";
  const numeric = Number(numStr);
  if (!Number.isFinite(numeric)) return null;

  const decimalPart = numStr.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  return { numeric, prefix, suffix, decimals };
}

/**
 * Extracts side-by-side comparison data for Bulk Chat Support vs AI Call Agents.
 */
export function getCampaignComparisonData(studies = META_ADS_CASE_STUDIES) {
  const bulk = studies.find((s) => s.id === "bulk-chat-support");
  const aiCalls = studies.find((s) => s.id === "ai-call-agents");

  const pickMetric = (study, key) =>
    study?.metrics.find((m) => m.key === key)?.value ?? "[ADD REAL VALUE]";

  const keysToCompare = [
    { key: "cpm", label: "CPM" },
    { key: "cpc", label: "CPC" },
    { key: "cpl", label: "CPL" },
    { key: "ctr", label: "CTR (%)" },
  ];

  const chartData = keysToCompare.map(({ key, label }) => {
    const bulkRaw = pickMetric(bulk, key);
    const aiRaw = pickMetric(aiCalls, key);
    const bulkParsed = parseMetricValue(bulkRaw);
    const aiParsed = parseMetricValue(aiRaw);
    return {
      metric: label,
      bulkValue: bulkParsed ? bulkParsed.numeric : 0,
      aiValue: aiParsed ? aiParsed.numeric : 0,
      bulkDisplay: bulkRaw,
      aiDisplay: aiRaw,
    };
  });

  const hasNumericChartData = chartData.some(
    (item) => item.bulkValue > 0 || item.aiValue > 0
  );

  return {
    sideBySide: {
      cpl: {
        bulk: pickMetric(bulk, "cpl"),
        aiCalls: pickMetric(aiCalls, "cpl"),
      },
      cpm: {
        bulk: pickMetric(bulk, "cpm"),
        aiCalls: pickMetric(aiCalls, "cpm"),
      },
    },
    chartData,
    hasNumericChartData,
  };
}
