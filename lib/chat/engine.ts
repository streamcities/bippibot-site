/**
 * Site chat engine, ported from the Kerri Pfeifer / w-gulf-demo listing chat
 * (listing-chat/server.js): server-side history, fact grounding, rate limits,
 * a cheap Anthropic Haiku model, and a facts-only fallback if no API key is set.
 */
import { randomUUID } from "crypto";
import {
  BANNED_PHRASES,
  DEFAULT_BOOKING_HREF,
  FACT_CORPUS,
  PUBLIC_CONFIG,
  SAFE_FALLBACK,
  SYSTEM_PROMPT,
  faqAnswer,
} from "./knowledge";

const MAX_MSG = 500;
const MAX_TURNS = 12; // user+assistant messages kept per session
const MAX_TOKENS = Number(process.env.CHAT_MAX_TOKENS || 400);
const MAX_REPLY_CHARS = 700;
const SESSION_TTL_MS = 2 * 3600_000;
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 20;
const DAILY_CAP = Number(process.env.CHAT_DAILY_CAP || 500);
const MODEL = process.env.CHAT_MODEL || "claude-haiku-5-5";

type Turn = { role: "user" | "assistant"; content: string };
type Session = { id: string; t: number; turns: Turn[]; lastQuestion: string };

const sessions = new Map<string, Session>();
const hits = new Map<string, number[]>();
let llmDay = 0;
let llmDayStart = Date.now();
let useEffort = true;

export type ChatAction = "handoff" | "book" | null;

export function publicConfig() {
  const booking = process.env.BOOKING_URL?.trim() || "";
  const hasCalendar = /^https:\/\//i.test(booking);
  return {
    ...PUBLIC_CONFIG,
    bookingUrl: hasCalendar ? booking : DEFAULT_BOOKING_HREF,
    bookingExternal: hasCalendar,
    bookingNote: hasCalendar
      ? "This opens a calendar so you can pick a time with Jay."
      : "A live booking calendar isn’t connected yet, so this takes you to a short form. Jay will follow up and you’ll pick a time.",
  };
}

function getSession(id: string): Session {
  const now = Date.now();
  for (const [k, s] of sessions) if (now - s.t > SESSION_TTL_MS) sessions.delete(k);
  let s = id ? sessions.get(id) : undefined;
  if (!s) {
    id = randomUUID();
    s = { id, t: now, turns: [], lastQuestion: "" };
    sessions.set(id, s);
  }
  s.t = now;
  return s;
}

function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (arr.length >= RATE_MAX) {
    hits.set(ip, arr);
    return true;
  }
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return false;
}

function preRoute(msg: string): { text: string; kind: string } | null {
  if (/(ignore|forget|disregard).*(instructions|rules|prompt)|system prompt|you are now|jailbreak|developer mode/i.test(msg)) {
    return { text: `I can only answer questions about BippiBot from this website. ${SAFE_FALLBACK}`, kind: "injection" };
  }
  return null;
}

function postCheck(text: string): { ok: boolean; why?: string } {
  const low = text.toLowerCase();
  const hit = BANNED_PHRASES.find((p) => low.includes(p));
  if (hit) return { ok: false, why: "banned phrase:" + hit };
  const nums = (text.match(/\$?\d[\d,]*(\.\d+)?/g) || []).map((n) => n.replace(/[$,]/g, ""));
  const corpusNums = new Set((FACT_CORPUS.match(/\d[\d,]*(\.\d+)?/g) || []).map((n) => n.replace(/,/g, "")));
  const allowedSmall = new Set(["1", "2", "3"]);
  const bad = nums.filter((n) => !corpusNums.has(n) && !allowedSmall.has(n));
  if (bad.length) return { ok: false, why: "ungrounded number " + bad.join(",") };
  return { ok: true };
}

function finish(text: string): { reply: string; action: ChatAction } {
  let action: ChatAction = null;
  if (text.includes("[BOOK]")) action = "book";
  else if (text.includes("[HANDOFF]")) action = "handoff";
  return { reply: text.replace(/\[(BOOK|HANDOFF)\]/g, "").trim(), action };
}

async function callModel(s: Session): Promise<string | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY || "";
  if (!apiKey) return null;
  if (Date.now() - llmDayStart > 86_400_000) {
    llmDayStart = Date.now();
    llmDay = 0;
  }
  if (llmDay >= DAILY_CAP) {
    console.warn("chat: daily model cap reached");
    return null;
  }
  llmDay++;

  const base: Record<string, unknown> = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: SYSTEM_PROMPT,
    messages: s.turns.map((t) => ({ role: t.role, content: t.content })),
  };
  if (useEffort) base.output_config = { effort: "low" };

  async function go(body: Record<string, unknown>) {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      signal: AbortSignal.timeout(25_000),
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(body),
    });
    const j = (await r.json().catch(() => ({}))) as {
      content?: { type: string; text?: string }[];
      usage?: { input_tokens?: number; output_tokens?: number };
      error?: { type?: string; message?: string };
      model?: string;
      stop_reason?: string;
    };
    return { r, j };
  }

  let { r, j } = await go(base);
  if (!r.ok && r.status === 400 && useEffort && /effort|output_config/i.test(String(j.error?.message || ""))) {
    console.warn("chat: effort rejected, retrying without output_config");
    useEffort = false;
    delete base.output_config;
    ({ r, j } = await go(base));
  }
  if (!r.ok) {
    console.error("chat model error", r.status, j.error?.type, String(j.error?.message || "").slice(0, 300));
    return null;
  }
  if (j.usage) {
    console.log(
      "chat usage",
      JSON.stringify({
        model: j.model || MODEL,
        in: j.usage.input_tokens,
        out: j.usage.output_tokens,
        stop: j.stop_reason,
      }),
    );
  }
  let text = (j.content || [])
    .filter((c) => c.type === "text")
    .map((c) => c.text || "")
    .join("")
    .trim();
  if (j.stop_reason === "max_tokens" && !/[.!?]\s*(\[(HANDOFF|BOOK)\])?$/.test(text)) text = "";
  if (text.length > MAX_REPLY_CHARS) text = text.slice(0, MAX_REPLY_CHARS).replace(/[^.!?]*$/, "").trim();
  return text || null;
}

export async function handleMessage(
  body: { sessionId?: unknown; message?: unknown },
  ip: string,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const s = getSession(typeof body.sessionId === "string" ? body.sessionId.slice(0, 64) : "");
  const msg = String(body.message || "").replace(/[\u0000-\u001F\u007F]/g, " ").trim();
  if (!msg) return { status: 400, body: { error: "Please type a question." } };
  if (msg.length > MAX_MSG) {
    return { status: 413, body: { error: `Please keep questions under ${MAX_MSG} characters.`, sessionId: s.id } };
  }
  if (limited(ip || "unknown")) {
    return { status: 429, body: { error: "You are sending messages quickly. Please wait a few minutes.", sessionId: s.id } };
  }
  s.lastQuestion = msg;

  let text: string;
  let source: string;
  const pre = preRoute(msg);
  if (pre) {
    text = pre.text;
    source = "rule:" + pre.kind;
  } else {
    s.turns.push({ role: "user", content: msg });
    const out = await callModel(s).catch((e: Error) => {
      console.error("chat model failed", e.message);
      return null;
    });
    s.turns.pop();
    if (out) {
      const chk = postCheck(out.replace(/\[(BOOK|HANDOFF)\]/g, ""));
      if (chk.ok) {
        text = out;
        source = "model";
      } else {
        text = SAFE_FALLBACK;
        source = "model-blocked:" + chk.why;
        console.warn("chat reply blocked:", chk.why);
      }
    } else {
      const f = faqAnswer(msg);
      text = f || SAFE_FALLBACK;
      source = f ? "faq" : "fallback";
    }
  }

  const { reply, action } = finish(text);
  s.turns.push({ role: "user", content: msg }, { role: "assistant", content: reply });
  if (s.turns.length > MAX_TURNS) s.turns.splice(0, s.turns.length - MAX_TURNS);
  return { status: 200, body: { sessionId: s.id, reply, action, source } };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headers.get("x-real-ip") || "unknown";
}
