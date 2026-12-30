"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./icon";

/** The browser's own modal: it traps focus, closes on Escape and returns focus to the button that opened it.
    It opens on the element marked `data-start`, or else on the first field. */
export function Dialog({ title, open, onClose, children, closeLabel = "Close" }: {
  title: ReactNode; open: boolean; onClose: () => void; children: ReactNode; closeLabel?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const el = ref.current;
    if (open && el && !el.open) {
      el.showModal();
      (el.querySelector<HTMLElement>("[data-start]") ?? el.querySelector<HTMLElement>(".t-dialog-body :is(input, select, textarea)"))?.focus();
    }
    if (!open && el?.open) el.close();
  }, [open]);
  return (
    <dialog ref={ref} className="t-dialog t-cut" aria-labelledby={id} onClose={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="t-dialog-head">
        <h2 className="t-title" id={id}>{title}</h2>
        <button type="button" className="t-btn t-close" data-look="quiet" aria-label={closeLabel} onClick={() => ref.current?.close()}><Icon name="cross" /></button>
      </div>
      <div className="t-dialog-body">{open && children}</div>
    </dialog>
  );
}
