import { useId, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./icon";

type Props = Omit<ComponentProps<"input">, "type" | "role"> & { label: ReactNode; hint?: ReactNode };

function Words({ id, label, hint }: { id: string; label: ReactNode; hint?: ReactNode }) {
  return <span><span id={id}>{label}</span>{hint && <small id={`${id}-hint`}>{hint}</small>}</span>;
}

function useWords(hint: ReactNode) {
  const id = useId();
  return { id, aria: { "aria-labelledby": id, "aria-describedby": hint ? `${id}-hint` : undefined } };
}

export function Checkbox({ label, hint, className = "", ...rest }: Props) {
  const { id, aria } = useWords(hint);
  return (
    <label className={`t-choice ${className}`}>
      <input {...rest} {...aria} type="checkbox" /><span className="t-mark"><Icon name="tick" /></span>
      <Words {...{ id, label, hint }} />
    </label>
  );
}

/** For a setting that takes effect at once. Use a checkbox when there is a Save button. */
export function Switch({ label, hint, className = "", ...rest }: Props) {
  const { id, aria } = useWords(hint);
  return (
    <label className={`t-choice ${className}`}>
      <input {...rest} {...aria} type="checkbox" role="switch" /><span className="t-mark" />
      <Words {...{ id, label, hint }} />
    </label>
  );
}

export function Radio({ label, hint, className = "", ...rest }: Props) {
  const { id, aria } = useWords(hint);
  return (
    <label className={`t-choice ${className}`}>
      <input {...rest} {...aria} type="radio" />
      <span className="t-mark">
        <svg width="24" height="24" viewBox="0 0 12 12" fill="currentColor" aria-hidden shapeRendering="crispEdges">
          <path fillRule="evenodd" d="M5 0h2v1h1v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-2h1v-1h1v-1h1v-1h1v-1h1zM5 1v1h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v1h2v-1h1v-1h1v-1h1v-1h1v-2h-1v-1h-1v-1h-1v-1h-1v-1z" />
          <path className="t-heart" d="M5 3h2v1h1v1h1v2h-1v1h-1v1h-2v-1h-1v-1h-1v-2h1v-1h1z" />
        </svg>
      </span>
      <Words {...{ id, label, hint }} />
    </label>
  );
}

export function ChoiceGroup({ legend, children }: { legend: ReactNode; children: ReactNode }) {
  return <fieldset className="t-group"><legend>{legend}</legend>{children}</fieldset>;
}
