import { useEffect, useState, type ReactNode } from "react";
import { Button, LinkButton } from "../registry/taan/button";
import { Checkbox, ChoiceGroup, Radio, Switch } from "../registry/taan/choice";
import { Dialog } from "../registry/taan/dialog";
import { Empty, Loading, Notice, Progress, Sheet, Tag } from "../registry/taan/display";
import { Select, TextArea, TextField } from "../registry/taan/field";
import { Icon, iconNames } from "../registry/taan/icon";
import { Table } from "../registry/taan/table";
import { Tabs } from "../registry/taan/tabs";
import { Avatar, Weave } from "../registry/taan/weave";
import { BothModes, Code } from "./shell";

type Part = { id: string; name: string; text: string; from: string; code: string; props: [string, string][]; demo: (mode: string) => ReactNode };

function SaveDemo() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => setBusy(false), 1800);
    return () => clearTimeout(t);
  }, [busy]);
  return <Button look="main" busy={busy ? "Saving…" : undefined} onClick={() => setBusy(true)}>Save changes</Button>;
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button look="bad" onClick={() => setOpen(true)}>Delete room</Button>
      <Dialog title="Delete the Nilgiri room?" open={open} onClose={close}>
        <div className="stack"><p>Its past bookings stay in your records. You can't undo this.</p>
          <div className="row"><Button look="bad" onClick={close}>Delete room</Button><Button data-start onClick={close}>Keep it</Button></div></div>
      </Dialog>
    </>
  );
}

function NoticeDemo() {
  const [shown, setShown] = useState(0);
  return (
    <>
      <Notice title="Check-in opens at 2 pm" />
      <Notice status="warn" title="Rain is forecast">Tell guests the upper trail may be closed.</Notice>
      <Notice status="bad" title="2 photos didn't upload">They are larger than 10 MB. Choose smaller ones.</Notice>
      <Button onClick={() => setShown(shown + 1)}>Save prices</Button>
      {shown > 0 && <Notice key={shown} live status="good" title="Prices saved" />}
    </>
  );
}

function ProgressDemo() {
  const [n, setN] = useState(4);
  return <><Progress label="Rooms cleaned" value={n} max={7} text={`${n} of 7`} word="rooms" /><Button onClick={() => setN(n >= 7 ? 1 : n + 1)}>{n >= 7 ? "Start again" : "Clean a room"}</Button></>;
}

function WeaveDemo({ mode }: { mode: string }) {
  const [word, setWord] = useState("Kathmandu");
  const [turn, setTurn] = useState(0);
  return <><div className="strip"><Weave key={turn} word={word} thread={8} motion="weave" /></div><TextField id={`word-${mode}`} label="Word" value={word} maxLength={40} autoComplete="off" onChange={(e) => setWord(e.target.value)} /><Button onClick={() => setTurn(turn + 1)}>Weave it again</Button></>;
}

const FIELD_PROPS: [string, string][] = [["label", "Always shown above the box"], ["hint", "Help that is needed before typing"], ["error", "What is wrong and how to fix it. Also marks the box"], ["…rest", "Every normal input, textarea or select prop"]];

export const PARTS: Part[] = [
  { id: "button", name: "Button", from: "button", text: "Use one main button in a view. LinkButton looks the same and goes somewhere.",
    code: `<Button look="main" onClick={save}>Save changes</Button>\n<Button>Preview</Button>\n<Button look="quiet">See history</Button>\n<LinkButton href="/rooms">All rooms</LinkButton>`,
    props: [["look", "main, plain (default), quiet or bad"], ["busy", "Text to show while waiting. Clicks do nothing until it is cleared"], ["…rest", "Every normal button prop"]],
    demo: () => <div className="row"><SaveDemo /><Button>Preview</Button><Button look="quiet">See history</Button><Button look="bad">Delete</Button><LinkButton href="#button">All rooms</LinkButton><Button disabled>Not ready</Button></div> },
  { id: "field", name: "Fields", from: "field", text: "Text field, text area and select. Each one joins its label, hint and error to the input for screen readers.",
    code: `<TextField label="Phone" type="tel" hint="We only call about your booking" />\n<TextField label="Nights" error="Enter a whole number from 1 to 30" />\n<Select label="Room"><option>Nilgiri</option></Select>\n<TextArea label="Anything we should know?" />`,
    props: FIELD_PROPS,
    demo: () => <><TextField label="Phone" type="tel" hint="We only call about your booking" /><TextField label="Nights" defaultValue="0" error="Enter a whole number from 1 to 30" /><Select label="Room"><option>Nilgiri</option><option>Lamjung</option></Select><TextArea label="Anything we should know?" /></> },
  { id: "choice", name: "Checkbox, radio and switch", from: "choice", text: "Use a switch for a setting that takes effect at once, and a checkbox when there is a Save button.",
    code: `<ChoiceGroup legend="Beds">\n  <Radio name="beds" label="One double" defaultChecked />\n  <Radio name="beds" label="Two singles" hint="Can be pushed together" />\n</ChoiceGroup>\n<Checkbox label="Breakfast" />\n<Switch label="Take walk-in guests" />`,
    props: [["label", "Words beside the control, which can be clicked too"], ["hint", "A second line in a softer colour"], ["…rest", "checked, onChange, disabled and other input props"]],
    demo: (m) => <><ChoiceGroup legend="Beds"><Radio name={`beds-${m}`} label="One double" defaultChecked /><Radio name={`beds-${m}`} label="Two singles" hint="Can be pushed together" /></ChoiceGroup><div><Checkbox label="Breakfast" defaultChecked /><Checkbox label="Packed lunch" /><Switch label="Take walk-in guests" defaultChecked /></div></> },
  { id: "tabs", name: "Tabs", from: "tabs", text: "Left and right arrows move between tabs. Home and End jump to the first and last.",
    code: `<Tabs label="Room details" tabs={[\n  { id: "room", label: "Room", content: <p>Two windows, facing the valley.</p> },\n  { id: "meals", label: "Meals", content: <p>Breakfast is included.</p> },\n]} />`,
    props: [["label", "Names the set for screen readers"], ["tabs", "A list of id, label and content"], ["start", "The id of the tab to open first"]],
    demo: () => <Tabs label="Room details" tabs={[{ id: "room", label: "Room", content: <p>Two windows, facing the valley.</p> }, { id: "meals", label: "Meals", content: <p>Breakfast is included.</p> }, { id: "reviews", label: "Reviews", content: <Empty word="reviews" title="No reviews yet"><p className="t-soft">They appear after a guest checks out.</p></Empty> }]} /> },
  { id: "dialog", name: "Dialog", from: "dialog", text: "The browser's own modal. It keeps focus inside, closes with Escape and puts focus back where it was.",
    code: `<Dialog title="Delete the Nilgiri room?" open={open} onClose={() => setOpen(false)}>\n  <p>Its past bookings stay in your records.</p>\n  <Button look="bad" onClick={remove}>Delete room</Button>\n  <Button data-start onClick={() => setOpen(false)}>Keep it</Button>\n</Dialog>`,
    props: [["title", "Heading, also read out when it opens"], ["open, onClose", "You hold the open state"], ["data-start", "Put this on the element that should get focus first"]],
    demo: () => <div><DialogDemo /></div> },
  { id: "notice", name: "Notice and tag", from: "display", text: "Status is always a glyph and words. Save the prices to see a live notice weave in.",
    code: `<Notice status="warn" title="Rain is forecast">Tell guests early.</Notice>\n<Notice live status="good" title="Prices saved" />\n<Tag status="good">Paid</Tag>`,
    props: [["status", "note (default), good, warn or bad"], ["title", "The message, for Notice"], ["live", "Reads the notice out when it appears"]],
    demo: () => <><div className="row wide"><Tag>Draft</Tag><Tag status="good">Paid</Tag><Tag status="warn">Due soon</Tag><Tag status="bad">Overdue</Tag></div><NoticeDemo /></> },
  { id: "sheet", name: "Sheet", from: "display", text: "One bounded piece of work, such as a form or a bill. Plain text and tables don't need one.",
    code: `<Sheet>…</Sheet>\n<Sheet tone="cloth">…</Sheet>\n<Sheet tone="main">…</Sheet>`,
    props: [["tone", "plain (default), cloth or main"], ["…rest", "Every normal section prop"]],
    demo: () => <><Sheet><strong>Bill for Maya Gurung</strong><p>3 nights, Rs 8,100</p></Sheet><Sheet tone="cloth"><strong>House notes</strong><p>Hot water runs from 6 to 9 am.</p></Sheet><Sheet tone="main"><strong>Full moon dinner</strong><p>Thursday, on the roof.</p></Sheet></> },
  { id: "progress", name: "Progress and loading", from: "display", text: "Progress is cloth being woven. Use Loading only when you can't count what is left.",
    code: `<Progress label="Rooms cleaned" value={4} max={7} text="4 of 7" />\n<Loading>Fetching bookings</Loading>`,
    props: [["label", "What is being counted"], ["value, max", "max is 100 unless you set it"], ["text", "Words in place of a percentage"], ["word", "The word its cloth is woven from"]],
    demo: () => <><ProgressDemo /><Loading>Fetching bookings</Loading></> },
  { id: "table", name: "Table", from: "table", text: "The first column names each row. In a narrow space every row stacks, with column names beside the values.",
    code: `<Table caption="Rooms" rows={rooms} rowKey={(r) => r.name} columns={[\n  { key: "name", label: "Room", cell: (r) => r.name },\n  { key: "price", label: "Price", number: true, cell: (r) => r.price },\n]} />`,
    props: [["caption", "Names the table"], ["columns", "key, label, cell, and number to align right"], ["rows, rowKey", "Your data and a unique key for each row"], ["empty", "Words to show when there are no rows"]],
    demo: () => <Table caption="Rooms" rows={[{ n: "Nilgiri", b: 2, p: "Rs 2,700" }, { n: "Lamjung", b: 3, p: "Rs 3,400" }, { n: "Manaslu", b: 1, p: "Rs 1,900" }]} rowKey={(r) => r.n} columns={[{ key: "n", label: "Room", cell: (r) => r.n }, { key: "b", label: "Beds", number: true, cell: (r) => r.b }, { key: "p", label: "Price", number: true, cell: (r) => r.p }]} /> },
  { id: "avatar", name: "Avatar", from: "weave", text: "A person's own cloth in place of a grey circle. The same name always looks the same.",
    code: `<Avatar name="Maya Gurung" size={48} />`,
    props: [["name", "The word to weave"], ["size", "In pixels. 40 unless you set it"], ["label", "Only when the name isn't written beside it"]],
    demo: () => <div className="people">{["Maya Gurung", "Tom Akers", "Sabina Rai", "Jonas Weber", "Asha Tamang", "Olu Adeyemi"].map((n) => <span key={n} className="who"><Avatar name={n} size={48} />{n}</span>)}</div> },
  { id: "weave", name: "Weave", from: "weave", text: "A field of cloth from any word. Let it stand for something, and keep text off it.",
    code: `<Weave word="Kathmandu" thread={8} motion="weave" />`,
    props: [["word", "The word to weave"], ["thread", "Size of one thread in pixels"], ["motion", "weave draws it row by row. run moves it along, and needs a pause button"], ["label", "Only when the cloth tells the reader something"]],
    demo: (m) => <WeaveDemo mode={m} /> },
  { id: "empty", name: "Empty state", from: "display", text: "Say what will appear here and what to do next.",
    code: `<Empty word="guests" title="No guests tonight">\n  <Button look="main">Add booking</Button>\n</Empty>`,
    props: [["word", "The word its cloth is woven from"], ["title", "What is missing"], ["children", "The next step"]],
    demo: () => <Empty word="guests" title="No guests tonight"><Button look="main">Add booking</Button></Empty> },
  { id: "icon", name: "Icon", from: "icon", text: "Twelve icons charted on an 11 by 11 grid. They are sharpest at 11, 22 and 33 pixels.",
    code: `<Icon name="search" size={22} />\n<Icon name="cross" label="Close" />`,
    props: [["name", iconNames.join(", ")], ["size", "In pixels. 16 unless you set it"], ["label", "Only when there are no words beside it"]],
    demo: () => <div className="icons">{iconNames.map((n) => <span key={n}><Icon name={n} size={33} />{n}</span>)}</div> },
];

export function Components() {
  return (
    <div className="wrap docs">
      <nav aria-label="Components"><ul>{PARTS.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.name}</a></li>)}</ul></nav>
      <div>
        <header className="top"><h1 className="t-title">Components</h1><p>Everything here is live, in light and dark. Change the cloth at the top to see each part in another set of colours.</p></header>
        {PARTS.map((p) => (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="piece">
            <h2 className="t-title" id={`${p.id}-title`}>{p.name}</h2>
            <p>{p.text}</p>
            <BothModes>{(mode) => <div className="stack">{p.demo(mode)}</div>}</BothModes>
            <div className="split">
              <Code label={`${p.name} code`}>{p.code}</Code>
              <div className="stack">
                <dl>{p.props.map(([k, v]) => <div key={k}><dt><code>{k}</code></dt><dd>{v}</dd></div>)}</dl>
                <Code label={`${p.name} install command`}>{`npx shadcn@latest add ganeshparajuli11/taan/${p.from}`}</Code>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
