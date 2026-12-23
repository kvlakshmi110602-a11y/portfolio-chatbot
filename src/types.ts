export interface ChatLink { label: string; url: string }
export interface ChatTurn {
  id: string;
  question: string;
  answer: string;
  intent: string;
  confidence: number;
  matched: string[];
  followUps: string[];
  links: ChatLink[];
}
export interface ChatResponse extends ChatTurn { ok: true; conversationId: string }
