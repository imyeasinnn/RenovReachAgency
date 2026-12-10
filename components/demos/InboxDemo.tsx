"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCheck,
  Facebook,
  Inbox,
  Instagram,
  MessageSquare,
  PhoneMissed,
} from "lucide-react";
import clsx from "clsx";
import { useOnScreen } from "@/components/ui/Reveal";

/**
 * All-in-one inbox demo (service 06 only).
 * Messages arrive from four channels, get a typed reply, and are saved to
 * the customer record. Loops while in view. Pauses when off screen.
 */

type ChannelId = "facebook" | "instagram" | "sms" | "call";

const CHANNELS = [
  { id: "facebook" as ChannelId, label: "Facebook", Icon: Facebook },
  { id: "instagram" as ChannelId, label: "Instagram", Icon: Instagram },
  { id: "sms" as ChannelId, label: "SMS", Icon: MessageSquare },
  { id: "call" as ChannelId, label: "Calls", Icon: PhoneMissed },
];

const CHANNEL_ICON: Record<ChannelId, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  sms: MessageSquare,
  call: PhoneMissed,
};

const CHANNEL_LABEL: Record<ChannelId, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  sms: "Text",
  call: "Call",
};

type ScriptItem = {
  channel: ChannelId;
  name: string;
  text: string;
  time: string;
  reply: string | null;
  note?: string;
  typo?: { at: number; wrong: string };
};

const SCRIPTS: ScriptItem[][] = [
  [
    {
      channel: "facebook",
      name: "Sarah M.",
      text: "Hi, do you do kitchen remodels in Tampa?",
      time: "9:41",
      reply: "Yes we do! When can we call?",
      typo: { at: 4, wrong: "d" },
    },
    {
      channel: "instagram",
      name: "Dana R.",
      text: "Can I get a quote for a bathroom reno?",
      time: "9:43",
      reply: "Sure, quote coming today.",
    },
    {
      channel: "sms",
      name: "Jamie T.",
      text: "Running 10 min late for the estimate",
      time: "9:46",
      reply: "No problem, see you soon!",
    },
    {
      channel: "call",
      name: "Mike R.",
      text: "Missed call · 0:00",
      time: "9:47",
      reply: null,
      note: "Callback text sent",
    },
  ],
  [
    {
      channel: "facebook",
      name: "Luis A.",
      text: "Do you cover roof repairs in Brandon?",
      time: "10:02",
      reply: "We do. Free visit Friday?",
    },
    {
      channel: "instagram",
      name: "Priya S.",
      text: "Any openings this week for a fence?",
      time: "10:05",
      reply: "Thursday works. Morning?",
    },
    {
      channel: "sms",
      name: "Tom H.",
      text: "Can we move Tuesday's visit?",
      time: "10:07",
      reply: "Sure, Wednesday at 9.",
      typo: { at: 6, wrong: "d" },
    },
    {
      channel: "call",
      name: "Angela K.",
      text: "Missed call · 0:00",
      time: "10:09",
      reply: null,
      note: "Callback text sent",
    },
  ],
];

const ROW = 44; // row height (40px) plus gap (4px)

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const rand = (min: number, max: number) => Math.round(min + Math.random() * (max - min));

function charDelay(ch: string, prev: string) {
  let ms = rand(25, 80);
  if (ch === " ") ms += rand(20, 60);
  if (/[.,!?]/.test(ch)) ms += rand(60, 120);
  if (prev === " " && Math.random() < 0.06) ms += rand(200, 400);
  return ms;
}

function Chip({ channel, active }: { channel: ChannelId; active: boolean }) {
  const meta = CHANNELS.find((c) => c.id === channel)!;
  const Icon = meta.Icon;
  return (
    <span
      className={clsx(
        "inbox-channel inline-flex items-center gap-1 rounded-full border px-1.5 py-1 text-[0.55rem] font-medium transition-[transform,background-color,border-color,color] duration-300",
        active
          ? "scale-105 border-emerald/50 bg-emerald/15 text-mint"
          : "border-line bg-white/[0.02] text-muted"
      )}
    >
      <Icon size={9} />
      {meta.label}
    </span>
  );
}

function Row({
  item,
  offset,
  selected,
}: {
  item: ScriptItem;
  offset: number;
  selected: boolean;
}) {
  const Icon = CHANNEL_ICON[item.channel];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: offset, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "inbox-row absolute inset-x-1.5 bottom-1.5 flex h-10 items-center gap-2 rounded-lg border px-2",
        selected ? "border-emerald/40 bg-emerald/[0.07]" : "border-line/70 bg-white/[0.02]"
      )}
    >
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald/12 text-emerald">
        <Icon size={11} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-1">
          <p className="truncate text-[0.6rem] font-semibold text-ink">{item.name}</p>
          <span className="shrink-0 text-[0.48rem] text-muted/70">{item.time}</span>
        </div>
        <p className="truncate text-[0.56rem] text-muted">{item.text}</p>
      </div>
      <span className="shrink-0 rounded bg-white/[0.06] px-1 py-0.5 text-[0.42rem] font-semibold uppercase tracking-[0.04em] text-sage">
        {CHANNEL_LABEL[item.channel]}
      </span>
    </motion.div>
  );
}

export function InboxDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const reduce = useReducedMotion();

  const [rows, setRows] = useState<{ item: ScriptItem; id: string }[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [customerTyping, setCustomerTyping] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<ChannelId | null>(null);
  const [draft, setDraft] = useState("");
  const [replying, setReplying] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const [faded, setFaded] = useState(false);

  const aliveRef = useRef(0);

  useEffect(() => {
    if (reduce) return;
    if (!inView) {
      setRows([]);
      setSelected(null);
      setCustomerTyping(null);
      setHighlight(null);
      setDraft("");
      setReplying(false);
      setSent(null);
      setSaved(null);
      setClosing(false);
      setFaded(false);
      return;
    }

    const run = ++aliveRef.current;
    const alive = () => aliveRef.current === run;

    const typeOut = async (text: string, typo?: { at: number; wrong: string }) => {
      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (!alive()) return;
        if (typo && i === typo.at) {
          for (const ch of typo.wrong) {
            if (!alive()) return;
            out += ch;
            setDraft(out);
            await sleep(rand(70, 120));
          }
          await sleep(rand(220, 340));
          for (let k = 0; k < typo.wrong.length; k++) {
            if (!alive()) return;
            out = out.slice(0, -1);
            setDraft(out);
            await sleep(rand(70, 110));
          }
        }
        out += text[i];
        setDraft(out);
        await sleep(charDelay(text[i], text[i - 1] ?? ""));
      }
    };

    const play = async () => {
      let pass = 0;
      while (alive()) {
        const script = SCRIPTS[pass % SCRIPTS.length];

        setRows([]);
        setSelected(null);
        setDraft("");
        setSent(null);
        setSaved(null);
        setClosing(false);
        setFaded(false);
        setCustomerTyping(null);
        setHighlight(null);

        await sleep(600);
        if (!alive()) return;

        for (let i = 0; i < script.length; i++) {
          const item = script[i];
          const id = `${pass}-${i}`;

          setHighlight(null);
          setDraft("");
          setSent(null);
          setReplying(false);
          setCustomerTyping(item.name);
          await sleep(rand(600, 900));
          if (!alive()) return;

          setCustomerTyping(null);
          setRows((prev) => [...prev, { item, id }]);
          setSelected(id);
          setHighlight(item.channel);
          window.setTimeout(() => {
            if (alive()) setHighlight(null);
          }, 1200);
          await sleep(320);
          if (!alive()) return;

          if (item.reply) {
            setReplying(true);
            await sleep(180);
            await typeOut(item.reply, item.typo);
            if (!alive()) return;
            setReplying(false);
            setDraft("");
            setSent(item.reply);
          } else {
            setSent(item.note ?? "Callback text sent");
          }

          await sleep(420);
          if (!alive()) return;
          setSaved(item.name);
          await sleep(620);
          if (!alive()) return;
        }

        setClosing(true);
        await sleep(1200);
        if (!alive()) return;
        setClosing(false);
        setFaded(true);
        await sleep(480);
        if (!alive()) return;
        setFaded(false);
        pass += 1;
      }
    };

    void play();

    return () => {
      aliveRef.current += 1;
    };
  }, [inView, reduce]);

  // Static final frame for reduced motion.
  const staticRows = SCRIPTS[0].map((item, i) => ({ item, id: `s-${i}` }));
  const shownRows = reduce ? staticRows : rows;
  const shownSelected = reduce ? "s-0" : selected;
  const shownSaved = reduce ? "all four" : saved;
  const shownReply = reduce ? SCRIPTS[0][0].reply : sent;
  const activeName = shownRows.find((r) => r.id === shownSelected)?.item.name ?? null;

  return (
    <div ref={ref} className="inbox-demo">
      <div
        className={clsx(
          "overflow-hidden rounded-2xl border border-line bg-[#0d1712] transition-opacity duration-500",
          faded ? "opacity-40" : "opacity-100"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line/70 px-3 py-2">
          <span className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink">
            <Inbox size={12} className="text-emerald" /> Inbox
          </span>
          <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[0.55rem] font-semibold text-mint">
            {shownRows.length} new
          </span>
        </div>

        {/* Channel badges */}
        <div className="flex flex-wrap items-center gap-1 px-3 py-2">
          {CHANNELS.map((c) => (
            <Chip key={c.id} channel={c.id} active={!reduce && highlight === c.id} />
          ))}
        </div>

        {/* Message list */}
        <div className="relative mx-3 h-[11.5rem] overflow-hidden rounded-xl border border-line/60 bg-[#0a120e]">
          {shownRows.length === 0 && (
            <p className="absolute inset-0 grid place-items-center text-[0.6rem] text-muted/60">
              Waiting for messages…
            </p>
          )}
          {shownRows.map((r, i) => (
            <Row
              key={r.id}
              item={r.item}
              offset={-(shownRows.length - 1 - i) * ROW}
              selected={r.id === shownSelected}
            />
          ))}
        </div>

        {/* Reply thread */}
        <div className="mx-3 mt-2 flex h-[5.25rem] flex-col justify-end overflow-hidden rounded-xl border border-line/60 bg-[#0a120e] px-2.5 py-2">
          <p className="mb-1 truncate text-[0.52rem] text-sage">
            {customerTyping
              ? `New message from ${customerTyping}`
              : activeName
                ? `Replying to ${activeName}`
                : "Open a conversation"}
          </p>

          {!reduce && customerTyping && !replying && !shownReply && (
            <div className="flex items-center gap-1 rounded-lg border border-line bg-white/[0.04] px-2 py-1.5 text-[0.52rem] text-muted">
              <span className="flex gap-0.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1 w-1 animate-bounce rounded-full bg-muted"
                    style={{ animationDelay: `${i * 140}ms`, animationDuration: "900ms" }}
                  />
                ))}
              </span>
              typing…
            </div>
          )}

          {shownReply ? (
            <div className="max-w-[92%] rounded-lg rounded-bl-sm bg-emerald px-2 py-1.5 text-[0.6rem] leading-snug text-[#04170e]">
              {shownReply}
              <span className="ml-1 inline-flex align-middle text-[#04170e]/60">
                <CheckCheck size={9} />
              </span>
            </div>
          ) : draft ? (
            <div className="flex min-h-[1.6rem] max-w-[92%] items-center rounded-lg rounded-bl-sm border border-emerald/40 bg-emerald/10 px-2 py-1.5 text-[0.6rem] leading-snug text-ink">
              <span className="truncate">{draft}</span>
              <span className="ml-0.5 inline-block h-3 w-px shrink-0 animate-pulse bg-mint" />
            </div>
          ) : null}
        </div>

        {/* Customer record strip */}
        <div
          className={clsx(
            "mx-3 my-2 flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[0.55rem] transition-[background-color,border-color] duration-500",
            shownSaved ? "border-emerald/35 bg-emerald/[0.08] text-mint" : "border-line/60 text-muted/60"
          )}
        >
          <CheckCheck size={10} className={shownSaved ? "text-emerald" : "text-line"} />
          <span className="truncate">
            {shownSaved
              ? shownSaved === "all four"
                ? "All four conversations saved in the CRM"
                : `Saved to ${shownSaved}'s record`
              : "Nothing saved yet"}
          </span>
        </div>
      </div>

      <p
        className={clsx(
          "mt-2 flex items-center justify-center gap-1.5 text-[0.68rem] font-semibold text-mint transition-[opacity,transform] duration-500",
          reduce || closing ? "opacity-100" : "opacity-0"
        )}
      >
        <CheckCheck size={11} /> Every channel, one customer record.
      </p>
    </div>
  );
}
