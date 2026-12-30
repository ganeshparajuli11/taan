import { useId, type CSSProperties } from "react";

/** One repeat of cloth. rows[y][x] is a thread: 0 ground, 1 main, 2 second, 3 third, 4 ink. */
export type Cloth = { size: number; rows: number[][] };

function hash(text: string) {
  let h = 2166136261;
  for (const ch of text.trim().toLowerCase()) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The same word always weaves the same cloth. */
export function weave(word: string, size = 16): Cloth {
  const r = random(hash(word || "taan"));
  const half = size / 2;
  // Main thread twice, so it leads in every cloth.
  const order = [1, 1, 2, 0, r() < 0.6 ? 3 : 4];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const zigzag = r() < 0.35 ? 2 + Math.floor(r() * 2) : 0;
  const wide = 1 + Math.floor(r() * 2);
  const tall = 1 + Math.floor(r() * 2);
  const tread = 1 + Math.floor(r() * 2);
  const heart = Math.floor(r() * 4) + 1;
  const picks = Array.from({ length: 5 }, () => [Math.floor(r() * half), Math.floor(r() * half), 1 + Math.floor(r() * 4)]);
  const rows = Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => {
      const dx = x < half ? half - 1 - x : x - half;
      const dy = y < half ? half - 1 - y : y - half;
      if (dx + dy < 2) return heart;
      for (const [px, py, thread] of picks) if (dx === px && dy === py) return thread;
      const across = zigzag ? Math.abs((dx % (2 * zigzag)) - zigzag) : dx * wide;
      return order[Math.floor((across + dy * tall) / (tread + 1)) % order.length];
    }),
  );
  return { size, rows };
}

const THREADS = ["", "var(--t-main)", "var(--t-second)", "var(--t-third)", "var(--t-ink)"];

/** Joins neighbouring threads of one colour into a single path. */
export function threadPath({ rows }: Cloth, thread: number) {
  let d = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      if (row[x] !== thread) { x++; continue; }
      let end = x;
      while (row[end] === thread) end++;
      d += `M${x} ${y}h${end - x}v1H${x}z`;
      x = end;
    }
  });
  return d;
}

export type WeaveProps = {
  /** The word to weave: a name, an id, a page title. */
  word: string;
  /** Size of one thread in pixels. */
  thread?: number;
  /** Give a label only when the cloth tells the reader something. It is hidden from screen readers otherwise. */
  label?: string;
  /** weave: rows appear from the top when it first shows. run: the cloth moves along slowly, for one large weave at most, with a way to pause it. */
  motion?: "weave" | "run";
  className?: string;
  style?: CSSProperties;
};

export function Weave({ word, thread = 4, label, motion, className = "", style }: WeaveProps) {
  // The word is part of the id because two React roots on one page can hand out the same useId.
  const id = `w${useId().replace(/[^a-zA-Z0-9]/g, "")}-${hash(word)}-${String(thread).replace(".", "_")}`;
  const cloth = weave(word);
  return (
    <svg className={`t-weave ${className}`} data-motion={motion} style={{ "--t-run": `${cloth.size * thread}px`, ...style } as CSSProperties} width="100%" height="100%" shapeRendering="crispEdges"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <defs>
        <pattern id={id} width={cloth.size} height={cloth.size} patternUnits="userSpaceOnUse" patternTransform={`scale(${thread})`}>
          {[1, 2, 3, 4].map((t) => <path key={t} d={threadPath(cloth, t)} style={{ fill: THREADS[t] }} />)}
        </pattern>
      </defs>
      <rect x={-cloth.size * thread} width="100%" height="100%" style={{ width: `calc(100% + ${cloth.size * thread}px)` }} fill={`url(#${id})`} />
    </svg>
  );
}

/** A person's own cloth, in place of a grey circle. Put the name beside it, or pass `label`. */
export function Avatar({ name, size = 40, label }: { name: string; size?: number; label?: string }) {
  const cloth = weave(name);
  return (
    <svg className="t-avatar" width={size} height={size} viewBox={`0 0 ${cloth.size} ${cloth.size}`} shapeRendering="crispEdges"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {[1, 2, 3, 4].map((t) => <path key={t} d={threadPath(cloth, t)} style={{ fill: THREADS[t] }} />)}
    </svg>
  );
}
