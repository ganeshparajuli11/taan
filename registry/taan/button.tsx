"use client";

import type { ComponentProps, MouseEvent } from "react";

type Look = "main" | "plain" | "quiet" | "bad";
type Shared = {
  /** main: the one thing to do here. plain: other actions. quiet: reads as a link. bad: deletes or cancels. */
  look?: Look;
};

const cls = (look: Look, extra = "") => `t-btn ${look === "quiet" ? "" : "t-cut"} ${extra}`.trim();

export type ButtonProps = ComponentProps<"button"> & Shared & {
  /** Shows this text, says it to screen readers, and ignores clicks until it is cleared. */
  busy?: string;
};

export function Button({ look = "plain", busy, className, children, onClick, type = "button", ...rest }: ButtonProps) {
  const guard = (e: MouseEvent<HTMLButtonElement>) => {
    if (busy) { e.preventDefault(); return; }
    onClick?.(e);
  };
  return (
    <button {...rest} type={type} data-look={look} className={cls(look, className)} onClick={guard} aria-disabled={busy ? true : rest["aria-disabled"]}>
      {busy ? <span role="status">{busy}</span> : children}
    </button>
  );
}

export function LinkButton({ look = "plain", className, ...rest }: ComponentProps<"a"> & Shared) {
  return <a {...rest} data-look={look} className={cls(look, className)} />;
}
