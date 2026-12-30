"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Weave } from "./weave";

export type Tab = { id: string; label: string; content: ReactNode };

export function Tabs({ label, tabs, start }: { label: string; tabs: Tab[]; start?: string }) {
  const base = useId();
  const [open, setOpen] = useState(start ?? tabs[0]?.id);
  const list = useRef<HTMLDivElement>(null);
  const current = tabs.find((t) => t.id === open) ?? tabs[0];
  if (!current) return null;

  const onKeyDown = (e: KeyboardEvent) => {
    const at = tabs.indexOf(current);
    const back = getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    const next = back === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
    const to = { [next]: (at + 1) % tabs.length, [back]: (at - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setOpen(tabs[to].id);
    list.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[to]?.focus();
  };

  return (
    <div>
      <div className="t-tabs" role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" className="t-tab" id={`${base}-${t.id}`} aria-controls={`${base}-panel`}
            aria-selected={t === current} tabIndex={t === current ? 0 : -1} onClick={() => setOpen(t.id)}>
            <span>{t.label}</span><Weave word="tabs" thread={1} />
          </button>
        ))}
      </div>
      <div className="t-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${current.id}`} tabIndex={0}>{current.content}</div>
    </div>
  );
}
