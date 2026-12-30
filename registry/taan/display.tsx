import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./icon";
import { Weave } from "./weave";

export type Status = "note" | "good" | "warn" | "bad";
const GLYPH: Record<Status, IconName> = { note: "note", good: "tick", warn: "warn", bad: "stop" };

export function Tag({ status = "note", children }: { status?: Status; children: ReactNode }) {
  return <span className="t-tag" data-status={status}><Icon name={GLYPH[status]} size={13} />{children}</span>;
}

/** Set `live` when the notice appears after something the person did, so that it is read out. */
export function Notice({ status = "note", title, live, children }: { status?: Status; title: ReactNode; live?: boolean; children?: ReactNode }) {
  return (
    <div className="t-notice t-cut" data-status={status} role={live ? (status === "bad" ? "alert" : "status") : undefined}>
      <Icon name={GLYPH[status]} size={20} />
      <div><strong>{title}</strong>{children && <p>{children}</p>}</div>
    </div>
  );
}

/** One bounded piece of work, such as a form or a bill. Not a wrapper for every paragraph. */
export function Sheet({ tone = "plain", className = "", ...rest }: ComponentProps<"section"> & { tone?: "plain" | "cloth" | "main" }) {
  return <section {...rest} data-tone={tone} className={`t-sheet t-cut ${className}`} />;
}

export function Empty({ word, title, children }: { word: string; title: ReactNode; children?: ReactNode }) {
  return <div className="t-empty"><Weave word={word} thread={3} /><strong>{title}</strong>{children}</div>;
}

/** For a wait with no known end. Use Progress when you can count. With reduced motion the words do the work. */
export function Loading({ children = "Loading" }: { children?: ReactNode }) {
  return <span className="t-loading" role="status"><span aria-hidden><Weave word="loading" thread={2} /></span><span>{children}</span></span>;
}

export function Progress({ label, value, max = 100, text, word = "taan" }: { label: string; value: number; max?: number; text?: string; word?: string }) {
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const words = text ?? `${Math.round(share * 100)}%`;
  return (
    <div className="t-progress">
      <div aria-hidden><span>{label}</span><span>{words}</span></div>
      <div className="t-loom" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(max, Math.max(0, value))} aria-valuetext={words}>
        {share > 0 && <div style={{ width: `${share * 100}%` }}><Weave word={word} thread={2} /></div>}
      </div>
    </div>
  );
}
