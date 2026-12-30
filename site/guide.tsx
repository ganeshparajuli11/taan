import { useState, type ReactNode } from "react";
import { Button } from "../registry/taan/button";
import { Checkbox, Switch } from "../registry/taan/choice";
import { Dialog } from "../registry/taan/dialog";
import { Loading, Progress, Tag } from "../registry/taan/display";
import { Tabs } from "../registry/taan/tabs";
import { Weave } from "../registry/taan/weave";
import { CLOTHS, Code, REPO } from "./shell";

const RULES = [
  ["Start at the left", "Centre a block only when it is alone on the screen. Three equal cards in a row is a habit, not a layout."],
  ["A pattern has a job", "It stands for a person, for progress, for the open tab or for an empty place. It never fills a gap."],
  ["One main button in a view", "Everything else is plain or quiet, so people can see the next step."],
  ["Status is a glyph and words", "Colour helps, but nobody has to see it to understand the screen."],
  ["Plain colour only", "No gradients, glows, glass or soft shadows. The cloth supplies the richness."],
  ["Real words", "Buttons say what happens. No slogans, invented quotes or invented numbers."],
];
const LINKS = [["install", "Install"], ["cloths", "Cloths and dark mode"], ["motion", "Motion"], ["rules", "Rules"], ["shadcn", "With shadcn/ui"]];

function Moves() {
  const [turn, setTurn] = useState(0);
  const [on, setOn] = useState(true);
  const [n, setN] = useState(3);
  const [open, setOpen] = useState(false);
  const rows: [string, string, ReactNode][] = [
    ["The cut opens", "Point at a button and its corners step wider. Press it and they close.", <Button look="main">Point, then press</Button>],
    ["Rows are woven", "A weave appears from the top, one row at a time.", <div className="stack" style={{ width: "100%" }}><div className="strip"><Weave key={turn} word="motion" thread={6} motion="weave" /></div><div><Button onClick={() => setTurn(turn + 1)}>Weave it again</Button></div></div>],
    ["Marks are stitched", "A tick crosses its box in five stitches. A switch moves in four.", <div><Checkbox label="Breakfast" checked={on} onChange={(e) => setOn(e.target.checked)} /><Switch label="Open to guests" checked={on} onChange={(e) => setOn(e.target.checked)} /></div>],
    ["Progress grows", "New cloth is added in twelve steps.", <div className="stack" style={{ width: "100%" }}><Progress label="Rooms cleaned" value={n} max={7} text={`${n} of 7`} word="rooms" /><div><Button onClick={() => setN(n >= 7 ? 1 : n + 1)}>{n >= 7 ? "Start again" : "Clean a room"}</Button></div></div>],
    ["The open tab is threaded", "Its band is drawn from the left.", <Tabs label="Example" tabs={[["one", "Rooms"], ["two", "Meals"], ["three", "Guests"]].map(([id, label]) => ({ id, label, content: <p>{label} go here.</p> }))} />],
    ["A dialog unrolls", "It opens downwards, like cloth from a bolt.", <><Button onClick={() => setOpen(true)}>Unroll it</Button><Dialog title="Unrolled" open={open} onClose={() => setOpen(false)}><div className="stack"><p>Press Escape to close.</p><div><Button data-start onClick={() => setOpen(false)}>Close it</Button></div></div></Dialog></>],
    ["Waiting has a rhythm", "Cloth is woven and pulled through until the work is done.", <Loading>Fetching bookings</Loading>],
  ];
  return <div className="moves">{rows.map(([name, text, demo]) => <div key={name}><div><h3>{name}</h3><p>{text}</p></div><div className="row">{demo}</div></div>)}</div>;
}

export function Guide() {
  return (
    <div className="wrap docs">
      <nav aria-label="On this page"><ul>{LINKS.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul></nav>
      <div>
        <header className="top"><h1 className="t-title">Guide</h1><p>How to install Taan, change its colours and keep screens built with it from looking generic.</p></header>

        <section className="piece" id="install">
          <h2 className="t-title">Install</h2>
          <div className="split">
            <div className="stack"><h3>Copy the code in</h3><p>This is the way most people should use it. The files land in your project and are yours to change. You need a React project set up for the shadcn command line tool.</p>
              <Code label="Install commands">{"npx shadcn@latest init\nnpx shadcn@latest add ganeshparajuli11/taan/all"}</Code></div>
            <div className="stack"><h3>Or add the package</h3><p>Choose this to get updates through npm. GitHub asks everyone for a token, even for public packages, so create one with the <code>read:packages</code> permission first.</p>
              <Code label="Package commands">{"npm config set @ganeshparajuli11:registry https://npm.pkg.github.com\nnpm login --scope=@ganeshparajuli11 --auth-type=legacy --registry=https://npm.pkg.github.com\nnpm install @ganeshparajuli11/taan"}</Code></div>
          </div>
          <h3>Then import the styles once</h3>
          <Code label="Import code">{`import "@fontsource-variable/anek-latin/standard.css";\nimport "@/components/taan/taan.css";              // copied code\n// import "@ganeshparajuli11/taan/taan.css";      // package\n\nimport { Button } from "@/components/taan/button";  // copied code\n// import { Button } from "@ganeshparajuli11/taan"; // package`}</Code>
          <p>Put the <code>t-root</code> class on <code>body</code> to set the font, text colour and background.</p>
        </section>

        <section className="piece" id="cloths">
          <h2 className="t-title">Cloths and dark mode</h2>
          <p>A cloth is a full set of colours. Set the cloth and the mode on the <code>html</code> element. To show part of a page differently, set both on that part and give it the <code>t-root</code> class.</p>
          <Code label="Cloth code">{`<html data-cloth="dhara" data-theme="dark">`}</Code>
          <div className="cloths">{CLOTHS.flatMap(([id, name]) => ["light", "dark"].map((mode) => (
            <div key={id + mode} className="t-root" data-cloth={id} data-theme={mode}>
              <div className="strip"><Weave word={name} thread={6} /></div>
              <div className="stack"><h3 className="t-title">{name}, {mode}</h3><div className="row wide"><Tag status="good">Paid</Tag><Tag status="bad">Overdue</Tag></div><div className="row"><Button look="main">Save</Button><Button>Cancel</Button></div></div>
            </div>
          )))}</div>
          <p>To make your own, copy one block in <code>taan.css</code>, change its values and run the contrast test in the repository.</p>
        </section>

        <section className="piece" id="motion">
          <h2 className="t-title">Motion</h2>
          <p>Everything moves in steps, as thread does. Nothing fades, floats or bounces. If a device asks for less motion, all of this stops and the words carry the meaning.</p>
          <Moves />
        </section>

        <section className="piece" id="rules">
          <h2 className="t-title">Rules that ship with the code</h2>
          <p>Components alone don't stop a generic page. <a href={`${REPO}/blob/main/registry/rules/TAAN.md`}>TAAN.md</a> installs beside them. Point your AI coding tool's instructions file at it.</p>
          <ul className="rules">{RULES.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
        </section>

        <section className="piece" id="shadcn">
          <h2 className="t-title">With shadcn/ui</h2>
          <p>Keep the shadcn/ui components you have. The bridge gives them Taan's colours, font and square corners. Import it after your global styles.</p>
          <Code label="Bridge command">npx shadcn@latest add ganeshparajuli11/taan/bridge</Code>
        </section>
      </div>
    </div>
  );
}
