// Portfolio Chatbot — transparent, rule-based intent matching over a curated
// knowledge base. No external AI service and no generated facts: every answer
// comes verbatim from the knowledge base below, so the bot can never invent
// a skill, employer, or date. Unknown questions get an honest fallback that
// points to email instead of guessing.

const PROFILE = {
  name: "Venkata Lakshmi Kothapalli",
  title: "Full Stack Developer",
  location: "United States",
  email: "vlakshmik1106@gmail.com",
  portfolio: "https://venkata-lakshmi-kothapalli.netlify.app/",
  github: "https://github.com/kvlakshmi110602-a11y",
  summary:
    "Full Stack Software Developer with 4+ years of web and application development experience, currently a Full Stack Developer at Prudential Financial (Jun 2025–present).",
};

const SKILLS = {
  frontend: ["React.js", "Angular", "Vue.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "Material UI", "Storybook", "Kendo UI", "Redux / Redux Toolkit / Redux Thunk", "responsive design", "WCAG accessibility", "cross-browser compatibility"],
  backend: ["Java", "Python", "C++", "Node.js", "REST APIs", "JSON"],
  data: ["MySQL", "SQL Server"],
  quality: ["Jest", "React Testing Library", "Playwright", "Git/GitHub", "CI/CD", "Agile", "code reviews", "Jira", "Confluence"],
};

const EXPERIENCE = [
  { role: "Full Stack Developer", org: "Prudential Financial", place: "Newark, NJ", period: "Jun 2025–present" },
  { role: "Student IT Support Assistant", org: "East Texas A&M University–Commerce", period: "Sep 2024–May 2025" },
  { role: "Web Developer", org: "Aavanto, Bangalore, India", period: "Oct 2021–Dec 2023" },
  { role: "Java Developer Intern", org: "HSOI", period: "Sep 2021" },
];

const EDUCATION = [
  "Master's in Computer Science, East Texas A&M University–Commerce (Dec 2025)",
  "Bachelor's in Computer Science and Information Technology, Siddharth Institute of Engineering & Technology, Andhra Pradesh, India (May 2023)",
];

const CERTIFICATIONS = [
  "Programming in Java (NPTEL)",
  "Microsoft Azure AI Fundamentals (Certiport)",
  "Microsoft Azure Fundamentals (Certiport)",
  "Core Java (HSOI)",
  "Python Coder (Kaggle)",
  "Generative AI Fundamentals (Databricks)",
];

// Public sample projects (finance/insurance-style, fictional data).
const PROJECTS = [
  ["Premium Payment Tracker", "premium-payment-tracker", "due dates, grace periods, partial payments, autopay"],
  ["Secure Login & MFA Flow UI", "secure-login-mfa-flow", "lockout, MFA expiry, recovery codes, session timeouts"],
  ["Support Ticket Tracker", "support-ticket-tracker", "SLA tracking, auto-triage, assignment"],
  ["Performance Monitoring Dashboard", "performance-monitoring-dashboard", "Core Web Vitals-style metrics and budgets"],
  ["Design System Component Library", "design-system-component-library", "Storybook-style catalog, design tokens, contrast checks"],
  ["Account Activity Timeline", "account-activity-timeline", "transactions, running balance, CSV export"],
  ["Accessibility Audit Dashboard", "accessibility-audit-dashboard", "WCAG issues, contrast checker, page scores"],
  ["Notification Center", "notification-center", "preferences, quiet hours, delivery decisions"],
  ["Policy Document Search", "policy-document-search", "ranked search, facets, pagination"],
  ["Advisor Appointment Scheduler", "advisor-appointment-scheduler", "calendar slots, conflict-safe booking"],
  ["Retirement Savings Calculator", "retirement-savings-calculator", "projections, employer match, goal solver"],
  ["Document Upload & Review Center", "document-upload-review-center", "upload validation, review queue"],
  ["Premium & Budget Tracker", "premium-budget-tracker", "income/expense and premium categorization"],
  ["Benefits Enrollment Portal", "benefits-enrollment-portal", "plan selection, eligibility, cost summary"],
  ["Customer Onboarding Workflow", "customer-onboarding-workflow", "multi-step accessible form"],
  ["Insurance Support Chatbot", "insurance-support-chatbot", "rule-based FAQ chat"],
  ["Policy Claims Dashboard", "policy-claims-dashboard", "claims table, search/filter, CRUD"],
  ["Portfolio Chatbot", "portfolio-chatbot", "this chatbot — intent matching over a curated knowledge base"],
].map(([name, slug, blurb]) => ({ name, slug, blurb, url: `https://github.com/kvlakshmi110602-a11y/${slug}` }));

const SUGGESTIONS = [
  "What are your skills?",
  "Tell me about your experience",
  "Show me your projects",
  "What is your education?",
  "How can I contact you?",
];

// Each intent: keywords (weighted), answer builder, follow-up suggestions.
// Matching is explainable: the API returns the intent, score and matched terms.
const INTENTS = [
  { id: "greeting", keywords: ["hi", "hello", "hey", "namaste"],
    answer: () => `Hi! I'm a small rule-based assistant for ${PROFILE.name}'s portfolio. Ask me about her skills, experience, projects, education, or how to contact her.`,
    followUps: SUGGESTIONS.slice(0, 3) },
  { id: "skills", keywords: ["skill", "skills", "stack", "tech", "technologies", "languages", "framework", "tools", "know"],
    answer: () => `Frontend: ${SKILLS.frontend.join(", ")}. Backend: ${SKILLS.backend.join(", ")}. Databases: ${SKILLS.data.join(", ")}. Testing & delivery: ${SKILLS.quality.join(", ")}.`,
    followUps: ["Tell me about your experience", "Show me your projects"] },
  { id: "react", keywords: ["react", "redux", "typescript", "javascript", "angular", "vue"],
    answer: () => `Yes — React.js with TypeScript and Redux/Redux Toolkit is a core part of her stack, alongside Angular and Vue.js. Her recent sample projects (Premium Payment Tracker, Secure Login & MFA Flow UI) are React + TypeScript with Node.js REST APIs.`,
    followUps: ["Show me your projects", "What are your skills?"] },
  { id: "experience", keywords: ["experience", "work", "job", "career", "prudential", "employer", "history", "background", "about"],
    answer: () => `${PROFILE.summary} Roles: ` + EXPERIENCE.map(e => `${e.role} at ${e.org} (${e.period})`).join("; ") + ".",
    followUps: ["What are your skills?", "Show me your projects", "What is your education?"] },
  { id: "projects", keywords: ["project", "projects", "portfolio work", "built", "github", "samples", "demos"],
    answer: () => `She publishes small full-stack sample projects on GitHub (${PROFILE.github}). Recent ones: ` + PROJECTS.slice(0, 5).map(p => `${p.name} — ${p.blurb}`).join("; ") + `. Ask about a specific one, e.g. "Tell me about the Premium Payment Tracker".`,
    followUps: ["Tell me about the Premium Payment Tracker", "What are your skills?"] },
  { id: "education", keywords: ["education", "degree", "master", "bachelor", "university", "college", "studied", "school"],
    answer: () => EDUCATION.join(". ") + ".",
    followUps: ["What certifications do you have?", "Tell me about your experience"] },
  { id: "certifications", keywords: ["certification", "certifications", "certificate", "certified", "azure", "nptel"],
    answer: () => "Certifications: " + CERTIFICATIONS.join("; ") + ".",
    followUps: ["What is your education?", "What are your skills?"] },
  { id: "contact", keywords: ["contact", "email", "reach", "hire", "connect", "message her", "get in touch"],
    answer: () => `You can reach ${PROFILE.name} at ${PROFILE.email}. Portfolio: ${PROFILE.portfolio} GitHub: ${PROFILE.github}`,
    followUps: ["Show me your projects", "Tell me about your experience"] },
  { id: "location", keywords: ["location", "where", "based", "live", "remote", "relocate"],
    answer: () => `${PROFILE.name} is based in the ${PROFILE.location}. For role-specific location or work-model questions, email ${PROFILE.email}.`,
    followUps: ["How can I contact you?", "Tell me about your experience"] },
  { id: "accessibility", keywords: ["accessibility", "wcag", "a11y", "accessible", "screen reader"],
    answer: () => `Accessibility is a recurring theme in her work: WCAG-minded UI, labelled controls, text (not colour-only) status, aria-live updates and visible focus. See the Accessibility Audit Dashboard and Design System Component Library projects on GitHub.`,
    followUps: ["Show me your projects", "What are your skills?"] },
  { id: "testing", keywords: ["testing", "tests", "jest", "playwright", "quality", "ci/cd", "cicd"],
    answer: () => `Testing and delivery: Jest, React Testing Library, Playwright, Git/GitHub, CI/CD, Agile, code reviews, Jira and Confluence. Each sample project ships with automated tests that run with zero install.`,
    followUps: ["Show me your projects"] },
  { id: "thanks", keywords: ["thanks", "thank you", "great", "awesome", "bye", "goodbye"],
    answer: () => `You're welcome! If you'd like to continue the conversation, email ${PROFILE.email}.`,
    followUps: SUGGESTIONS.slice(0, 2) },
];

// Sensitive topics the bot must not speculate about.
const DEFLECT = [
  { id: "salary", keywords: ["salary", "compensation", "pay rate", "hourly rate", "expected pay"] },
  { id: "visa", keywords: ["visa", "sponsorship", "work authorization", "citizenship", "opt", "ead"] },
  { id: "personal", keywords: ["phone", "address", "date of birth", "age", "married"] },
];

function normalize(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9+#/ ]+/g, " ").replace(/\s+/g, " ").trim();
}

function projectByName(q) {
  return PROJECTS.find(p => {
    const name = normalize(p.name);
    const words = name.split(" ").filter(w => w.length > 3);
    return q.includes(name) || words.filter(w => q.includes(w)).length >= Math.min(2, words.length);
  });
}

function matchIntent(raw) {
  const q = normalize(raw);
  if (!q) return { intent: "empty", score: 0, matched: [] };
  for (const d of DEFLECT) {
    const hit = d.keywords.find(k => q.includes(k));
    if (hit) return { intent: "deflect-" + d.id, score: 1, matched: [hit] };
  }
  const project = projectByName(q);
  if (project && /(tell|about|project|what|show|link)/.test(q)) {
    return { intent: "project-detail", score: 0.95, matched: [project.name], project };
  }
  let best = null;
  for (const intent of INTENTS) {
    const matched = intent.keywords.filter(k => q.includes(k));
    if (!matched.length) continue;
    // Longer keyword matches are stronger evidence than short ones.
    const weight = matched.reduce((s, k) => s + k.length, 0);
    if (!best || weight > best.weight) best = { intent: intent.id, weight, matched, def: intent };
  }
  if (!best) return { intent: "fallback", score: 0, matched: [] };
  const score = Math.min(1, 0.55 + best.weight / 40);
  const rounded = Math.round(score * 100) / 100;
  return { intent: best.intent, score: rounded, confidence: rounded, matched: best.matched, def: best.def };
}

function createStore() {
  return { conversations: new Map(), seq: 0, stats: { asked: 0, fallback: 0, deflected: 0, helpful: 0, notHelpful: 0, byIntent: {} } };
}

function ask(store, input) {
  const message = String((input && input.message) || "").trim();
  if (!message) return { ok: false, status: 400, error: "Message is required." };
  if (message.length > 500) return { ok: false, status: 400, error: "Message is too long (500 characters max)." };
  const conversationId = (input && input.conversationId) || `conv-${++store.seq}`;
  if (!store.conversations.has(conversationId)) store.conversations.set(conversationId, []);
  const history = store.conversations.get(conversationId);

  const m = matchIntent(message);
  let answer, followUps = SUGGESTIONS.slice(0, 3), links = [];
  if (m.intent.startsWith("deflect-")) {
    answer = `That's best discussed directly with ${PROFILE.name} — email ${PROFILE.email} and she can share the right details for the role.`;
    store.stats.deflected++;
  } else if (m.intent === "project-detail") {
    answer = `${m.project.name}: ${m.project.blurb}. It's a sample project with fictional data, built with React/TypeScript and a Node.js REST API, with automated tests.`;
    links = [{ label: "View on GitHub", url: m.project.url }];
    followUps = ["Show me your projects", "What are your skills?"];
  } else if (m.intent === "fallback" || m.intent === "empty") {
    answer = `I don't have a reliable answer for that — I only answer from ${PROFILE.name}'s portfolio facts, and I'd rather say so than guess. Try asking about skills, experience, projects, or education, or email ${PROFILE.email}.`;
    store.stats.fallback++;
  } else {
    answer = m.def.answer();
    followUps = m.def.followUps || followUps;
    if (m.intent === "contact") links = [{ label: "Portfolio", url: PROFILE.portfolio }, { label: "GitHub", url: PROFILE.github }];
    if (m.intent === "projects") links = [{ label: "GitHub profile", url: PROFILE.github }];
  }
  store.stats.asked++;
  store.stats.byIntent[m.intent] = (store.stats.byIntent[m.intent] || 0) + 1;
  const turn = { id: `turn-${history.length + 1}`, question: message, answer, intent: m.intent, confidence: m.score, matched: m.matched, followUps, links, at: new Date().toISOString() };
  history.push(turn);
  return { ok: true, conversationId, ...turn };
}

function feedback(store, input) {
  if (!input || typeof input.helpful !== "boolean") return { ok: false, status: 400, error: "helpful (boolean) is required." };
  if (input.helpful) store.stats.helpful++; else store.stats.notHelpful++;
  return { ok: true, helpful: store.stats.helpful, notHelpful: store.stats.notHelpful };
}

function summary(store) {
  return {
    profile: { name: PROFILE.name, title: PROFILE.title, location: PROFILE.location, email: PROFILE.email, portfolio: PROFILE.portfolio, github: PROFILE.github },
    suggestions: SUGGESTIONS,
    intents: INTENTS.map(i => i.id).concat(["project-detail", "fallback"]),
    projectCount: PROJECTS.length,
    stats: store.stats,
    conversations: store.conversations.size,
  };
}

module.exports = { PROFILE, SKILLS, EXPERIENCE, EDUCATION, CERTIFICATIONS, PROJECTS, SUGGESTIONS, INTENTS, normalize, matchIntent, createStore, ask, feedback, summary };
