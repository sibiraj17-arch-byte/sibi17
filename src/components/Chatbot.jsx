import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolioData";
import { getBotResponse, SUGGESTED_QUESTIONS } from "../data/chatbotEngine";

const GREETING = "Hi, I'm Sibi's portfolio assistant. Ask me about experience, projects, skills, or education — I'll only answer from the resume content.";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  function respond(text) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setInput("");
    setTyping(true);
    const delay = 380 + Math.random() * 380;
    setTimeout(() => {
      const reply = getBotResponse(clean);
      setMessages((m) => [...m, { role: "bot", text: reply }]);
      setTyping(false);
    }, delay);
  }

  function handleSubmit(e) {
    e.preventDefault();
    respond(input);
  }

  return (
    <>
      <button
        className="chatbot-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
      >
        {!open && <span className="ping" aria-hidden="true" />}
        {!open && <span className="chatbot-hint">Ask me anything 👋</span>}
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 1 1-3.5-6.6" />
            <path d="M21 4v5h-5" />
            <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
            <circle cx="13" cy="12" r="1" fill="currentColor" stroke="none" />
          </svg>
        )}
      </button>

      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Portfolio assistant chat">
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="chatbot-avatar">
                <img src={profile.avatar} alt="" />
              </div>
              <div>
                <div className="chatbot-title mono">ASK_SIBI</div>
                <div className="chatbot-status">online</div>
              </div>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ✕
            </button>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((m, i) => (
              <div className={`chat-msg ${m.role}`} key={i}>
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="chatbot-typing" aria-label="Assistant is typing">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>

          <div className="chat-suggestions">
            {SUGGESTED_QUESTIONS.slice(0, 4).map((q) => (
              <button className="chat-suggestion" key={q} onClick={() => respond(q)}>
                {q}
              </button>
            ))}
          </div>

          <form className="chatbot-input-row" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about experience, projects…"
              aria-label="Type your question"
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
