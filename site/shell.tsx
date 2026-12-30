import { useEffect, useState, type ReactNode } from "react";
import { Button, LinkButton } from "../registry/taan/button";
import { ChoiceGroup, Radio, Switch } from "../registry/taan/choice";
import { Avatar, Weave } from "../registry/taan/weave";

export const REPO = "https://github.com/ganeshparajuli11/taan";
export const CLOTHS = [["makhamali", "Makhamali"], ["dhara", "Dhara"], ["sal", "Sal"]] as const;
const PAGES = [["components.html", "Components"], ["guide.html", "Guide"], [REPO, "GitHub"]];

function keep(key: string, value: string) {
  document.documentElement.setAttribute(`data-${key}`, value);
  try { localStorage.setItem(`taan-${key}`, value); } catch { /* private browsing */ }
}

export function Shell({ page, children }: { page: string; children: ReactNode }) {
  // The script in the page head has already set both on <html>; these catch up after the first render.
  const [cloth, setCloth] = useState("makhamali");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setCloth(document.documentElement.dataset.cloth ?? "makhamali");
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar wrap">
        <a className="logo" href="index.html"><Avatar name="taan" size={32} />Taan</a>
        <nav aria-label="Site">{PAGES.map(([href, name]) => <a key={href} href={href} aria-current={href === page ? "page" : undefined}>{name}</a>)}</nav>
        <form>
          <ChoiceGroup legend="Cloth">{CLOTHS.map(([id, name]) => <Radio key={id} name="cloth" label={name} checked={cloth === id} onChange={() => { setCloth(id); keep("cloth", id); }} />)}</ChoiceGroup>
          <Switch label="Dark" checked={dark} onChange={(e) => { setDark(e.target.checked); keep("theme", e.target.checked ? "dark" : "light"); }} />
        </form>
      </header>
      <main id="main">{children}</main>
      <footer>
        <Weave word="Taan" thread={3} />
        <div className="wrap">
          <p>The look is inspired by Dhaka cloth, woven by Limbu weavers in eastern Nepal and in Palpa. The patterns here are generated and don't copy traditional motifs.</p>
          <p>Made by <a href="https://parajuliganesh.com.np">Ganesh Parajuli</a>. Free to use under the <a href={`${REPO}/blob/main/LICENSE`}>MIT licence</a>.</p>
        </div>
      </footer>
    </>
  );
}

/** The same live parts in light and in dark. A phone shows only the mode in use. */
export function BothModes({ children }: { children: (mode: "light" | "dark") => ReactNode }) {
  const [cloth, setCloth] = useState<string>();
  useEffect(() => {
    const read = () => setCloth(document.documentElement.dataset.cloth);
    read();
    const watch = new MutationObserver(read);
    watch.observe(document.documentElement, { attributeFilter: ["data-cloth"] });
    return () => watch.disconnect();
  }, []);
  return (
    <div className="modes">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className="t-root mode" data-theme={mode} data-cloth={cloth ?? "makhamali"} role="group" aria-label={mode === "light" ? "Light" : "Dark"}>{children(mode)}</div>
      ))}
    </div>
  );
}

export function Code({ children, label }: { children: string; label: string }) {
  const [said, setSaid] = useState("");
  useEffect(() => {
    if (!said) return;
    const t = setTimeout(() => setSaid(""), 2000);
    return () => clearTimeout(t);
  }, [said]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(children); setSaid("Copied"); }
    catch { setSaid("Select the code to copy it"); }
  };
  return (
    <div className={label.includes("ommand") ? "code command" : "code"}>
      <pre tabIndex={0} role="region" aria-label={label}><code>{children}</code></pre>
      <div className="row"><Button look="quiet" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}>Copy</Button><span role="status">{said}</span></div>
    </div>
  );
}

export { LinkButton };
