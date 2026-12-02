"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";

type Config = {
  title: string;
  subtitle: string;
  launcherLabel: string;
  greeting: string;
  suggestions: string[];
  note: string;
  handoffName: string;
  bookingUrl: string;
  bookingExternal: boolean;
  bookingNote: string;
};

type Action = "handoff" | "book" | null;
type Msg = { id: string; who: "me" | "bot"; text: string; error?: boolean };

let seq = 0;
const nid = () => `m${++seq}`;

/**
 * First-party site AI assistant. Replaces the unused third-party script slot.
 * Talks to /api/chat/* and posts leads to the existing /api/submit-lead path.
 */
export default function ChatWidget() {
  const [cfg, setCfg] = useState<Config | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sid, setSid] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      return sessionStorage.getItem("bb_chat_sid");
    } catch {
      return null;
    }
  });
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [showLead, setShowLead] = useState(false);
  const [leadQuestion, setLeadQuestion] = useState("");
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [leadError, setLeadError] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  useEffect(() => {
    fetch("/api/chat/config", { headers: { Accept: "application/json" } })
      .then((r) => r.json())
      .then((c: Config) => {
        setCfg(c);
        setMessages([{ id: nid(), who: "bot", text: c.greeting }]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, showLead, leadStatus, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!cfg) return null;

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy || !cfg) return;
    setBusy(true);
    setInput("");
    setShowLead(false);
    setMessages((m) => [...m, { id: nid(), who: "me", text: q }]);
    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ sessionId: sid, message: q }),
      });
      const j = (await res.json().catch(() => ({}))) as {
        sessionId?: string;
        reply?: string;
        action?: Action;
        error?: string;
      };
      if (j.sessionId) {
        setSid(j.sessionId);
        try {
          sessionStorage.setItem("bb_chat_sid", j.sessionId);
        } catch {
          /* ignore */
        }
      }
      if (j.error) {
        setMessages((m) => [...m, { id: nid(), who: "bot", text: j.error || "Something went wrong.", error: true }]);
      } else {
        setMessages((m) => [...m, { id: nid(), who: "bot", text: j.reply || "" }]);
        if (j.action === "handoff") {
          setLeadQuestion(q);
          setShowLead(true);
          setLeadStatus("idle");
        }
      }
    } catch {
      setMessages((m) => [
        ...m,
        { id: nid(), who: "bot", text: "Could not reach the assistant. Please try again.", error: true },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <div className="bb-chat" style={{ fontFamily: "var(--font-sans)" }}>
      <style>{CSS}</style>
      <button
        type="button"
        className={`bb-chat-launch${open ? " bb-chat-hide" : ""}`}
        aria-controls="bb-chat-panel"
        aria-expanded={open}
        aria-label={cfg.launcherLabel}
        onClick={() => setOpen(true)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />
        </svg>
        <span>{cfg.launcherLabel}</span>
      </button>

      <div
        id="bb-chat-panel"
        className={open ? "bb-chat-panel bb-chat-on" : "bb-chat-panel"}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="bb-chat-head">
          <div>
            <h2 id={titleId}>{cfg.title}</h2>
            <p>{cfg.subtitle}</p>
          </div>
          <button type="button" className="bb-chat-x" aria-label="Close chat" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>

        <div className="bb-chat-log" ref={logRef} role="log" aria-live="polite" aria-label="Conversation">
          {messages.map((m) => (
            <div key={m.id} className={`bb-chat-m ${m.who === "me" ? "bb-chat-me" : "bb-chat-bot"}${m.error ? " bb-chat-err" : ""}`}>
              <span className="bb-chat-sr">{m.who === "me" ? "You: " : "Assistant: "}</span>
              {m.text}
            </div>
          ))}
          {busy ? <div className="bb-chat-m bb-chat-bot bb-chat-typing">Typing…</div> : null}

          {showLead && leadStatus !== "sent" ? (
            <LeadForm
              question={leadQuestion}
              status={leadStatus}
              error={leadError}
              onSubmit={async (data) => {
                setLeadStatus("sending");
                setLeadError("");
                const fullName = data.name.trim().replace(/\s+/g, " ");
                const [first_name, ...rest] = fullName.split(" ");
                const testMark =
                  /test/i.test(fullName) || /test/i.test(data.need) || /test/i.test(data.email) ? "TEST. " : "";
                try {
                  const res = await fetch("/api/submit-lead", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      first_name,
                      last_name: rest.join(" "),
                      email: data.email,
                      phone: data.phone,
                      source: `${testMark}Website chatbot`.trim(),
                      notes: [
                        testMark ? "TEST lead from the website chatbot." : "Lead from the website chatbot.",
                        data.need ? `What they need: ${data.need}` : "",
                        leadQuestion ? `Last question: ${leadQuestion}` : "",
                      ]
                        .filter(Boolean)
                        .join("\n"),
                      custom_fields: {
                        form: "website-chatbot",
                        need: data.need,
                        last_question: leadQuestion,
                        test: Boolean(testMark),
                      },
                    }),
                  });
                  if (!res.ok) throw new Error(String(res.status));
                  setLeadStatus("sent");
                  setShowLead(false);
                  setMessages((m) => [
                    ...m,
                    {
                      id: nid(),
                      who: "bot",
                      text: "Thanks, your details were sent to Jay. He’ll follow up. You can also book a discovery call below.",
                    },
                  ]);
                } catch {
                  setLeadStatus("error");
                  setLeadError("Could not send that just now. Please try again, or use the contact form.");
                }
              }}
            />
          ) : null}

          <a
            className="bb-chat-book"
            href={cfg.bookingUrl}
            {...(cfg.bookingExternal ? { target: "_blank", rel: "noopener" } : {})}
          >
            Book a discovery call
          </a>
          <p className="bb-chat-book-note">{cfg.bookingNote}</p>
        </div>

        <div className="bb-chat-chips" role="group" aria-label="Suggested questions">
          {cfg.suggestions.map((s) => (
            <button key={s} type="button" className="bb-chat-chip" onClick={() => void send(s)} disabled={busy}>
              {s}
            </button>
          ))}
        </div>

        <form className="bb-chat-in" onSubmit={onSubmit}>
          <input
            ref={inputRef}
            type="text"
            maxLength={500}
            placeholder="Ask a question…"
            aria-label="Your question"
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="bb-chat-send" type="submit" disabled={busy || !input.trim()}>
            Send
          </button>
        </form>
        <div className="bb-chat-note">{cfg.note}</div>
      </div>
    </div>
  );
}

function LeadForm({
  question,
  status,
  error,
  onSubmit,
}: {
  question: string;
  status: "idle" | "sending" | "sent" | "error";
  error: string;
  onSubmit: (data: { name: string; email: string; phone: string; need: string }) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState(question);
  const [hp, setHp] = useState("");

  return (
    <form
      className="bb-chat-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (hp) return;
        if (name.trim().length < 2) return;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return;
        void onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim(), need: need.trim() });
      }}
    >
      <strong>Send your details to Jay</strong>
      <label>
        Name *
        <input name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Email *
        <input name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Phone *
        <input name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>
      <label>
        What they need *
        <textarea name="need" rows={3} required value={need} onChange={(e) => setNeed(e.target.value)} />
      </label>
      <div className="bb-chat-hp" aria-hidden="true">
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" name="company_website" value={hp} onChange={(e) => setHp(e.target.value)} />
        </label>
      </div>
      {error ? <p className="bb-chat-form-err">{error}</p> : null}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send to Jay"}
      </button>
    </form>
  );
}

const CSS = `
.bb-chat{--p:#101B3C;--a:#2F6FED;--t:#22B8CF;--ink:#101B3C;--muted:#5B6478;--line:#E4E7F0;--bg:#F6F8FC}
.bb-chat *{box-sizing:border-box}
.bb-chat-launch{position:fixed;right:16px;bottom:16px;z-index:40;display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:12px 16px 12px 14px;background:linear-gradient(90deg,var(--a),var(--t));color:#fff;font:600 15px var(--font-sans),system-ui,sans-serif;box-shadow:0 8px 24px rgba(16,27,60,.28);cursor:pointer;transition:opacity .2s,transform .2s}
.bb-chat-launch:hover{transform:translateY(-1px)}
.bb-chat-launch:focus-visible,.bb-chat button:focus-visible,.bb-chat input:focus-visible,.bb-chat textarea:focus-visible{outline:3px solid var(--t);outline-offset:2px}
.bb-chat-launch.bb-chat-hide{opacity:0;pointer-events:none;transform:translateY(12px)}
.bb-chat-panel{position:fixed;right:16px;bottom:16px;z-index:40;width:370px;max-width:calc(100vw - 32px);height:min(580px,calc(100vh - 100px));display:none;flex-direction:column;background:#fff;border-radius:14px;box-shadow:0 16px 48px rgba(16,27,60,.35);overflow:hidden}
.bb-chat-panel.bb-chat-on{display:flex}
@media(max-width:600px){.bb-chat-panel{right:0;left:0;bottom:0;width:100%;max-width:none;top:66px;height:auto;border-radius:14px 14px 0 0}.bb-chat-launch{right:12px;bottom:12px}}
.bb-chat-head{display:flex;align-items:center;gap:10px;background:var(--p);color:#fff;padding:12px 12px 12px 16px}
.bb-chat-head h2{margin:0;font-size:16px;line-height:1.2;color:#fff}
.bb-chat-head p{margin:2px 0 0;font-size:12px;opacity:.85}
.bb-chat-x{margin-left:auto;background:rgba(255,255,255,.15);border:0;color:#fff;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer;flex:none}
.bb-chat-log{flex:1;overflow-y:auto;padding:14px;background:var(--bg);display:flex;flex-direction:column;gap:8px}
.bb-chat-m{max-width:85%;padding:9px 12px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word;font-size:15px;line-height:1.45}
.bb-chat-bot{background:#fff;border:1px solid var(--line);align-self:flex-start;color:var(--ink)}
.bb-chat-me{background:var(--p);color:#fff;align-self:flex-end}
.bb-chat-typing{opacity:.7;font-style:italic}
.bb-chat-err{background:#fdecec;color:#8a1f1f;align-self:stretch;max-width:none}
.bb-chat-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px;background:var(--bg);border-top:1px solid var(--line)}
.bb-chat-chip{border:1px solid var(--a);background:#fff;color:var(--p);border-radius:999px;padding:6px 10px;font:600 13px var(--font-sans),system-ui,sans-serif;cursor:pointer}
.bb-chat-chip:disabled{opacity:.5}
.bb-chat-in{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line);background:#fff}
.bb-chat-in input{flex:1;min-width:0;font:inherit;padding:10px 12px;border:1px solid #c5d0e8;border-radius:999px;color:var(--ink)}
.bb-chat-send{border:0;background:var(--p);color:#fff;border-radius:999px;padding:0 16px;font:700 14px var(--font-sans),system-ui,sans-serif;cursor:pointer}
.bb-chat-send:disabled{opacity:.5}
.bb-chat-form{background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px;display:grid;gap:8px;align-self:stretch}
.bb-chat-form label{display:grid;gap:3px;font-size:13px;font-weight:600;color:var(--ink)}
.bb-chat-form input,.bb-chat-form textarea{font:inherit;padding:8px 10px;border:1px solid #c5d0e8;border-radius:8px;width:100%;color:var(--ink);font-weight:400}
.bb-chat-hp{position:absolute;left:-9999px}
.bb-chat-form button{border:0;background:var(--p);color:#fff;border-radius:8px;padding:10px;font:700 14px var(--font-sans),system-ui,sans-serif;cursor:pointer}
.bb-chat-form button:disabled{opacity:.5}
.bb-chat-form-err{margin:0;font-size:13px;color:#8a1f1f}
.bb-chat-note{font-size:11px;opacity:.75;padding:0 14px 8px;background:#fff;color:var(--muted)}
.bb-chat-book{align-self:stretch;display:block;text-align:center;border-radius:8px;padding:10px 12px;background:linear-gradient(90deg,var(--a),var(--t));color:#fff;font:700 14px var(--font-sans),system-ui,sans-serif;text-decoration:none}
.bb-chat-book-note{margin:0;font-size:11px;color:var(--muted);align-self:stretch}
.bb-chat-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
`;
