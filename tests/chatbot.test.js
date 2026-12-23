const test = require("node:test");
const assert = require("node:assert/strict");
const bot = require("../lib/chatbot");

test("skills question matches skills intent and lists real stack only", () => {
  const r = bot.ask(bot.createStore(), { message: "What are your skills?" });
  assert.equal(r.intent, "skills");
  assert.match(r.answer, /React\.js/);
  assert.match(r.answer, /TypeScript/);
  assert.doesNotMatch(r.answer, /Spring Boot|MongoDB|Next\.js|Docker|Firebase/);
});

test("experience answer names current role and employer", () => {
  const r = bot.ask(bot.createStore(), { message: "Tell me about your experience" });
  assert.equal(r.intent, "experience");
  assert.match(r.answer, /Full Stack Developer at Prudential Financial \(Jun 2025/);
  assert.doesNotMatch(r.answer, /UI React Developer/);
});

test("specific project question returns detail with GitHub link", () => {
  const r = bot.ask(bot.createStore(), { message: "Tell me about the Premium Payment Tracker" });
  assert.equal(r.intent, "project-detail");
  assert.equal(r.links[0].url, "https://github.com/kvlakshmi110602-a11y/premium-payment-tracker");
});

test("projects question lists recent projects and GitHub", () => {
  const r = bot.ask(bot.createStore(), { message: "Show me your projects" });
  assert.equal(r.intent, "projects");
  assert.match(r.answer, /github\.com\/kvlakshmi110602-a11y/);
});

test("contact answer uses current email and Netlify portfolio", () => {
  const r = bot.ask(bot.createStore(), { message: "How can I contact you?" });
  assert.equal(r.intent, "contact");
  assert.match(r.answer, /vlakshmik1106@gmail\.com/);
  assert.match(r.answer, /venkata-lakshmi-kothapalli\.netlify\.app/);
  assert.doesNotMatch(r.answer, /kvlakshmi110602@gmail\.com/);
});

test("unknown question falls back honestly instead of guessing", () => {
  const store = bot.createStore();
  const r = bot.ask(store, { message: "What is the weather on Mars?" });
  assert.equal(r.intent, "fallback");
  assert.equal(r.confidence, 0);
  assert.match(r.answer, /rather say so than guess/);
  assert.equal(store.stats.fallback, 1);
});

test("salary and visa questions are deflected to email", () => {
  const store = bot.createStore();
  for (const q of ["What salary do you expect?", "Do you need visa sponsorship?"]) {
    const r = bot.ask(store, { message: q });
    assert.match(r.intent, /^deflect-/);
    assert.match(r.answer, /vlakshmik1106@gmail\.com/);
  }
  assert.equal(store.stats.deflected, 2);
});

test("location answer is United States only, no city", () => {
  const r = bot.ask(bot.createStore(), { message: "Where are you based?" });
  assert.equal(r.intent, "location");
  assert.match(r.answer, /United States/);
  assert.doesNotMatch(r.answer, /Commerce/);
});

test("education and certifications come from the knowledge base", () => {
  const store = bot.createStore();
  assert.match(bot.ask(store, { message: "What is your education?" }).answer, /Master's in Computer Science/);
  assert.match(bot.ask(store, { message: "What certifications do you have?" }).answer, /Azure AI Fundamentals/);
});

test("conversation history is kept per conversation id", () => {
  const store = bot.createStore();
  const a = bot.ask(store, { message: "Hi" });
  bot.ask(store, { message: "What are your skills?", conversationId: a.conversationId });
  assert.equal(store.conversations.get(a.conversationId).length, 2);
  assert.equal(store.stats.asked, 2);
});

test("empty and over-long messages are rejected with 400", () => {
  const store = bot.createStore();
  assert.equal(bot.ask(store, { message: "  " }).status, 400);
  assert.equal(bot.ask(store, { message: "x".repeat(501) }).status, 400);
});

test("feedback updates helpful counters and validates input", () => {
  const store = bot.createStore();
  assert.deepEqual(bot.feedback(store, { helpful: true }), { ok: true, helpful: 1, notHelpful: 0 });
  assert.equal(bot.feedback(store, {}).status, 400);
});

test("matching is explainable: intent, confidence and matched terms returned", () => {
  const m = bot.matchIntent("Do you know React and Redux?");
  assert.equal(m.intent, "react");
  assert.ok(m.confidence > 0.5);
  assert.ok(m.matched.includes("react"));
});
