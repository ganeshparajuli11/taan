import { useId, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./icon";

type Shared = {
  label: ReactNode;
  hint?: ReactNode;
  /** Say what is wrong and how to fix it: "Enter a date after 3 March". */
  error?: ReactNode;
};
type Aria = { id: string; "aria-describedby"?: string; "aria-invalid"?: true };

function Shell({ label, hint, error, id: given, describedBy, children }: Shared & { id?: string; describedBy?: string; children: (aria: Aria) => ReactNode }) {
  const auto = useId();
  const id = given ?? auto;
  const ids = [describedBy, hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className="t-field">
      <label className="t-label" htmlFor={id}>{label}</label>
      {hint && <p className="t-hint" id={`${id}-hint`}>{hint}</p>}
      <div className="t-box t-cut">{children({ id, "aria-describedby": ids || undefined, "aria-invalid": error ? true : undefined })}</div>
      {error && <p className="t-error" id={`${id}-error`}><Icon name="stop" size={14} /><span>{error}</span></p>}
    </div>
  );
}

export function TextField({ label, hint, error, id, ...rest }: ComponentProps<"input"> & Shared) {
  return <Shell {...{ label, hint, error, id }} describedBy={rest["aria-describedby"]}>{(aria) => <input type="text" {...rest} {...aria} />}</Shell>;
}

export function TextArea({ label, hint, error, id, ...rest }: ComponentProps<"textarea"> & Shared) {
  return <Shell {...{ label, hint, error, id }} describedBy={rest["aria-describedby"]}>{(aria) => <textarea {...rest} {...aria} />}</Shell>;
}

/** The browser's own select, so it works with every phone, keyboard and screen reader. */
export function Select({ label, hint, error, id, children, ...rest }: ComponentProps<"select"> & Shared) {
  return (
    <Shell {...{ label, hint, error, id }} describedBy={rest["aria-describedby"]}>
      {(aria) => <><select {...rest} {...aria}>{children}</select><Icon name="down" size={12} /></>}
    </Shell>
  );
}
