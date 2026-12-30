import { useState, type FormEvent } from "react";
import { Avatar } from "../registry/taan/weave";
import { Button } from "../registry/taan/button";
import { Checkbox, Switch } from "../registry/taan/choice";
import { Dialog } from "../registry/taan/dialog";
import { Notice, Progress, Tag, type Status } from "../registry/taan/display";
import { Icon } from "../registry/taan/icon";
import { Select, TextField } from "../registry/taan/field";
import { Table } from "../registry/taan/table";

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

export function Desk() {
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
