import React, { useEffect, useRef, useState } from "react";
import type { ChatResponse, ChatTurn } from "../types";

// Accessible chat bubble: labelled controls, role="log" + aria-live for new
// answers, suggestion chips, typing indicator, and honest fallback answers
// rendered exactly as the API returns them (no client-side fact invention).
export function PortfolioChatbot({ apiBase = "" }: { apiBase?: string }) {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const conversationId = useRef<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch(`${apiBase}/api/summary`)
      .then((r) => r.json())
      .then((s) => setSuggestions(s.suggestions ?? []))
      .catch(() => setSuggestions([]));
  }, [apiBase]);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  async function ask(message: string) {
    const question = message.trim();
    if (!question) return;
    setDraft("");
    setTyping(true);
    try {
      const res = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, conversationId: conversationId.current }),
      });
      const data = (await res.json()) as ChatResponse;
      conversationId.current = data.conversationId;
      setTurns((t) => [...t, data]);
      setSuggestions(data.followUps ?? []);
    } finally {
      setTyping(false);
    }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Open portfolio chat">
        Ask me
      </button>
    );
  }
  return (
    <section aria-label="Portfolio chatbot">
      <div role="log" aria-live="polite" aria-label="Chat messages">
        {turns.map((t) => (
          <div key={t.id}>
            <p><strong>You:</strong> {t.question}</p>
            <p><strong>Assistant:</strong> {t.answer}</p>
            {t.links.map((l) => (
              <p key={l.url}><a href={l.url} target="_blank" rel="noopener">{l.label}</a></p>
            ))}
            <p><small>intent: {t.intent} · confidence: {t.confidence}</small></p>
          </div>
        ))}
        {typing && <p aria-label="Assistant is typing">Typing…</p>}
      </div>
      <div aria-label="Suggested questions">
        {suggestions.map((q) => (
          <button key={q} type="button" onClick={() => ask(q)}>{q}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void ask(draft); }}>
        <label htmlFor="portfolio-chat-input">Your question</label>
        <input id="portfolio-chat-input" ref={inputRef} value={draft} maxLength={500}
               onChange={(e) => setDraft(e.target.value)}
               placeholder="Ask about skills, experience, projects…" />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
