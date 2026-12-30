import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import { Avatar, Weave } from "../registry/taan/weave";
import { Button } from "../registry/taan/button";
import { Checkbox, ChoiceGroup, Radio, Switch } from "../registry/taan/choice";
import { Dialog } from "../registry/taan/dialog";
import { Empty, Notice, Progress, Sheet, Tag, type Status } from "../registry/taan/display";
import { Icon, iconNames } from "../registry/taan/icon";
import { Select, TextArea, TextField } from "../registry/taan/field";
import { Table } from "../registry/taan/table";
import { Tabs } from "../registry/taan/tabs";

const CLOTHS = [["makhamali", "Makhamali"], ["dhara", "Dhara"], ["sal", "Sal"]] as const;

type Booking = { guest: string; room: string; nights: number; due: number; status: Status; word: string };
const START: Booking[] = [
  { guest: "Maya Gurung", room: "Machhapuchhre", nights: 3, due: 0, status: "good", word: "Paid" },
  { guest: "Tom Akers", room: "Hiunchuli", nights: 2, due: 5400, status: "warn", word: "Half paid" },
  { guest: "Sabina Rai", room: "Annapurna", nights: 1, due: 2700, status: "note", word: "Arrives today" },
  { guest: "Jonas Weber", room: "Dhaulagiri", nights: 4, due: 10800, status: "bad", word: "No reply" },
];
const RATE = 2700;
const BEDS = 7;
const money = (n: number) => `Rs ${n.toLocaleString("en-GB")}`;

function Desk() {
  const [rows, setRows] = useState(START);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<{ guest?: string; nights?: string }>({});
  const [saved, setSaved] = useState("");
  const due = rows.reduce((sum, r) => sum + r.due, 0);
  const full = rows.length >= BEDS;

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const guest = String(data.get("guest")).trim();
    const nights = Number(data.get("nights"));
    const wrong = {
      guest: !guest ? "Enter the guest's name" : rows.some((r) => r.guest.toLowerCase() === guest.toLowerCase()) ? "This guest already has a booking" : undefined,
      nights: Number.isInteger(nights) && nights >= 1 && nights <= 30 ? undefined : "Enter a whole number from 1 to 30",
    };
    setError(wrong);
    if (wrong.guest || wrong.nights) {
      (form.elements.namedItem(wrong.guest ? "guest" : "nights") as HTMLElement).focus();
      return;
    }
    const paid = data.get("paid") === "on";
    setRows([...rows, { guest, nights, room: String(data.get("room")), due: paid ? 0 : nights * RATE, status: paid ? "good" : "note", word: paid ? "Paid" : "Pays on arrival" }]);
    setSaved(guest);
    setOpen(false);
  }

  return (
    <div className="desk">
      <div className="desk-head">
        <div><h3 className="t-title" style={{ fontSize: "2.2rem" }}>Tonight at the homestay</h3><p className="t-soft">{rows.length} of {BEDS} rooms taken, {money(due)} still to collect</p></div>
        <Button look="main" disabled={full} onClick={() => { setError({}); setOpen(true); }}><Icon name="plus" size={14} />{full ? "All rooms taken" : "Add booking"}</Button>
      </div>
      <div className="stack">
        {saved && <Notice status="good" live title={`${saved} is booked in`}>Their pattern beside the name is woven from the letters in it.</Notice>}
        <Table caption="Bookings" rows={rows} rowKey={(r) => r.guest} columns={[
          { key: "guest", label: "Guest", cell: (r) => <span className="who"><Avatar name={r.guest} />{r.guest}</span> },
          { key: "room", label: "Room", cell: (r) => r.room },
          { key: "nights", label: "Nights", number: true, cell: (r) => r.nights },
          { key: "due", label: "To pay", number: true, cell: (r) => money(r.due) },
          { key: "status", label: "Status", cell: (r) => <Tag status={r.status}>{r.word}</Tag> },
        ]} />
      </div>
      <div className="stack">
        <Progress label="Rooms taken" value={rows.length} max={BEDS} text={`${rows.length} of ${BEDS}`} word="rooms" />
        <Notice status="warn" title="Jonas Weber hasn't replied">Hold the Dhaulagiri room until 6 pm, then offer it to walk-in guests.</Notice>
        <div><Switch label="Take walk-in guests" hint="Shows the homestay as open" defaultChecked /><Switch label="Dinner tonight" hint="Kitchen needs numbers by 4 pm" /></div>
      </div>
      <Dialog title="Add booking" open={open} onClose={() => setOpen(false)}>
        <form className="stack" onSubmit={add} noValidate>
          <TextField label="Guest name" name="guest" autoComplete="off" error={error.guest} />
          <div className="pair">
            <Select label="Room" name="room"><option>Nilgiri</option><option>Lamjung</option><option>Manaslu</option></Select>
            <TextField label="Nights" name="nights" inputMode="numeric" defaultValue="1" error={error.nights} />
          </div>
          <Checkbox label="Paid in full" name="paid" hint={`${money(RATE)} a night`} />
          <div className="row"><Button look="main" type="submit">Save booking</Button><Button onClick={() => setOpen(false)}>Cancel</Button></div>
        </form>
      </Dialog>
    </div>
  );
}

const RULES = [
  ["Start at the left", "Centre a block only when it is alone on the screen. Three equal cards in a row is a habit, not a layout."],
  ["A pattern has a job", "It stands for a person, for progress, for the open tab or for an empty place. It never fills a gap."],
  ["One main button in a view", "Everything else is plain or quiet, so people can see the next step."],
  ["Status is a glyph and words", "Colour helps, but nobody has to see it to understand the screen."],
  ["Plain colour only", "No gradients, glows, glass or soft shadows. The cloth supplies the richness."],
  ["Real words", "Buttons say what happens. No slogans, invented quotes or invented numbers."],
];

function App() {
  const [word, setWord] = useState("Hello");
  const [cloth, setCloth] = useState("makhamali");
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches));
  const [asking, setAsking] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.cloth = cloth;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [cloth, dark]);
  useEffect(() => {
    if (!saving) return;
    const t = setTimeout(() => setSaving(false), 1800);
    return () => clearTimeout(t);
  }, [saving]);

  return (
    <>
      <header className="bar wrap">
        <strong><Avatar name="taan" size={32} />Taan</strong>
        <form>
          <ChoiceGroup legend="Cloth">{CLOTHS.map(([id, name]) => <Radio key={id} name="cloth" label={name} checked={cloth === id} onChange={() => setCloth(id)} />)}</ChoiceGroup>
          <Switch label="Dark" checked={dark} onChange={(e) => setDark(e.target.checked)} />
        </form>
      </header>
      <main>
        <div className="hero">
          <Weave word={word} thread={16} />
          <div className="wrap">
            <Sheet>
              <h1 className="t-title">A component kit that looks woven, not generated</h1>
              <p>Taan is a set of accessible React components with stepped edges and patterns drawn from the way cloth is charted for the loom. Every word weaves its own pattern.</p>
              <TextField label="Weave a word" value={word} maxLength={40} autoComplete="off" onChange={(e) => setWord(e.target.value)} />
            </Sheet>
          </div>
        </div>

        <section className="part">
          <div className="wrap">
            <header><h2 className="t-title">A working screen</h2><p>A booking desk made only from Taan components. Add a guest to see the form, the errors and the new pattern. The guests and prices are samples.</p></header>
            <Desk />
          </div>
        </section>

        <section className="part tint" style={{ "--t-ground": "var(--t-cloth)" } as object}>
          <div className="wrap">
            <header><h2 className="t-title">The parts</h2></header>
            <div className="kit">
              <div className="w7">
                <h3 className="t-title">Buttons</h3>
                <div className="row">
                  <Button look="main" busy={saving ? "Saving…" : undefined} onClick={() => setSaving(true)}>Save changes</Button>
                  <Button>Preview</Button><Button look="quiet">See history</Button>
                  <Button look="bad" onClick={() => setAsking(true)}>Delete room</Button><Button disabled>Not ready</Button>
                </div>
                <Dialog title="Delete the Nilgiri room?" open={asking} onClose={() => setAsking(false)}>
                  <div className="stack"><p>Its past bookings stay in your records. You can't undo this.</p>
                    <div className="row"><Button look="bad" onClick={() => setAsking(false)}>Delete room</Button><Button data-start onClick={() => setAsking(false)}>Keep it</Button></div></div>
                </Dialog>
              </div>
              <div className="w5">
                <h3 className="t-title">Status</h3>
                <div className="row" style={{ columnGap: "1.6rem" }}><Tag>Draft</Tag><Tag status="good">Paid</Tag><Tag status="warn">Due soon</Tag><Tag status="bad">Overdue</Tag></div>
              </div>
              <div className="w5">
                <h3 className="t-title">Fields</h3>
                <TextField label="Phone" type="tel" placeholder="98…" hint="We only call about your booking" />
                <TextField label="Arrival date" defaultValue="31 February" error="February has 28 days in 2027. Enter a date from 1 to 28." />
                <TextArea label="Anything we should know?" />
              </div>
              <div className="w7">
                <h3 className="t-title">Tabs</h3>
                <Tabs label="Room details" tabs={[
                  { id: "room", label: "Room", content: <ChoiceGroup legend="Beds"><Radio name="beds" label="One double" defaultChecked /><Radio name="beds" label="Two singles" hint="Can be pushed together" /><Radio name="beds" label="Bunk" disabled hint="Being repaired" /></ChoiceGroup> },
                  { id: "meals", label: "Meals", content: <ChoiceGroup legend="Included"><Checkbox label="Breakfast" defaultChecked /><Checkbox label="Dal bhat dinner" /></ChoiceGroup> },
                  { id: "reviews", label: "Reviews", content: <Empty word="reviews" title="No reviews yet"><p className="t-soft">They appear here after a guest checks out.</p></Empty> },
                ]} />
                <Progress label="Uploading photos" value={13} max={20} text="13 of 20" word="photos" />
                <Notice status="bad" title="2 photos didn't upload">They are larger than 10 MB. Choose smaller ones and try again.</Notice>
              </div>
              <div className="w7">
                <h3 className="t-title">Colour</h3>
                <div className="swatches">
                  <span style={{ background: "var(--t-main)", color: "var(--t-on-main)" }}>Main</span><span style={{ background: "var(--t-second)", color: "var(--t-on-second)" }}>Second</span>
                  <span style={{ background: "var(--t-third)", color: "var(--t-on-main)" }}>Third</span><span style={{ background: "var(--t-ink)" }} />
                </div>
              </div>
              <div className="w5">
                <h3 className="t-title">Icons</h3>
                <p>Charted on an 11 by 11 grid, like a motif.</p>
                <div className="icons">{iconNames.map((n) => <Icon key={n} name={n} size={33} />)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="part">
          <div className="wrap">
            <header><h2 className="t-title">Rules that ship with the code</h2><p>Components alone don't stop a generic page. TAAN.md installs beside them, so your coding tool reads the same rules you do.</p></header>
            <ul className="rules">{RULES.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
          </div>
        </section>

        <section className="part tint">
          <div className="wrap stack">
            <h2 className="t-title">Copy it into your project</h2>
            <p>The code becomes yours to change, installed with the shadcn command line tool. These commands will work once the repository is public.</p>
            <pre tabIndex={0} aria-label="Install commands"><code>{"npx shadcn@latest add ganeshparajuli11/taan/all\nnpx shadcn@latest add ganeshparajuli11/taan/button"}</code></pre>
          </div>
        </section>
      </main>
      <footer><Weave word={word} thread={3} /><div className="wrap"><p>The look is inspired by Dhaka cloth, woven by Limbu weavers in eastern Nepal and in Palpa. The patterns here are generated and don't copy traditional motifs. MIT licence.</p></div></footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
