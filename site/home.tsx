import { useState } from "react";
import { Button, LinkButton } from "../registry/taan/button";
import { Checkbox } from "../registry/taan/choice";
import { Loading, Notice, Progress, Sheet, Tag } from "../registry/taan/display";
import { Select, TextField } from "../registry/taan/field";
import { Weave } from "../registry/taan/weave";
import { Desk } from "./desk";
import { BothModes, Code } from "./shell";

export function Home() {
  const [word, setWord] = useState("Hello");
  const [run, setRun] = useState(true);
  return (
    <>
      <div className="hero">
        <Weave key={run ? "run" : "still"} word={word} thread={16} motion={run ? "run" : undefined} />
        <div className="wrap">
          <Sheet>
            <h1 className="t-title">A component kit that looks woven, not generated</h1>
            <p>Taan is a free set of accessible React components with stepped edges and patterns drawn from the way cloth is charted for the loom. Every word weaves its own pattern.</p>
            <TextField label="Weave a word" value={word} maxLength={40} autoComplete="off" onChange={(e) => setWord(e.target.value)} />
            <div className="row"><LinkButton look="main" href="components.html">See the components</LinkButton><LinkButton href="guide.html">Install it</LinkButton><Button look="quiet" onClick={() => setRun(!run)} className="moving">{run ? "Pause the cloth" : "Move the cloth"}</Button></div>
          </Sheet>
        </div>
      </div>

      <section className="part">
        <div className="wrap">
          <header><h2 className="t-title">A working screen</h2><p>A booking desk made only from Taan components. Add a guest to see the form, the errors and the new pattern. The guests and prices are samples.</p></header>
          <Desk />
        </div>
      </section>

      <section className="both" aria-labelledby="both">
        <div className="wrap"><header><h2 className="t-title" id="both">Light and dark are equals</h2><p>Dark mode has its own colours for every cloth. Tests check the contrast of all six sets.</p></header></div>
        <BothModes>{() => (
          <div className="stack">
            <h3 className="t-title">Dinner order</h3>
            <Select label="Dish"><option>Dal bhat</option><option>Thukpa</option><option>Momo</option></Select>
            <Checkbox label="No chilli" defaultChecked />
            <Progress label="Orders cooked" value={9} max={14} text="9 of 14" word="orders" />
            <div className="row wide"><Tag status="good">Served</Tag><Tag status="warn">Running late</Tag><Tag status="bad">Sold out</Tag></div>
            <Notice title="The kitchen closes at 9 pm">Orders after that are for breakfast.</Notice>
            <div className="row"><Button look="main">Send order</Button><Button>Save for later</Button></div>
          </div>
        )}</BothModes>
      </section>

      <section className="part">
        <div className="wrap split">
          <div className="stack"><h2 className="t-title">It moves like a loom</h2><p>Motion goes one row at a time, in steps. Corners open under the pointer, ticks stitch in and progress is woven. People who ask their device for less motion get none of it.</p>
            <div className="row wide"><Button look="main">Point at me</Button><Loading>Weaving</Loading></div><p><a href="guide.html#motion">See every movement</a></p></div>
          <div className="stack"><h2 className="t-title">Put it in your project</h2><p>One command copies the code in, and it becomes yours to change. The rules file comes too, so your AI coding tool lays screens out the same way.</p>
            <Code label="Install command">npx shadcn@latest add ganeshparajuli11/taan/all</Code></div>
        </div>
      </section>
    </>
  );
}
