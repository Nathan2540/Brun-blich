import { useEffect, useMemo, useState } from "react";
import { rooms } from "../data/rooms";
import { hotel } from "../data/site";
import {
  LayoutDashboard, CalendarDays, BedDouble, Wallet, MessageCircle,
  Plus, Search, LogOut, Trash2, Pencil, X, Check, LockKeyhole,
  ArrowDownToLine, Users, TrendingUp, Clock3
} from "lucide-react";
import "./Receptionist.css";

const STORAGE_KEY = "brun-blich-reception-data-v1";
const PIN_KEY = "brun-blich-reception-pin";
const DEFAULT_PIN = "2468"; // Change this before handing the laptop to the receptionist.

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const money = (n) => `₦${Number(n || 0).toLocaleString("en-NG")}`;
const loadData = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return parsed && Array.isArray(parsed.bookings) ? parsed : { bookings: [] };
  } catch {
    return { bookings: [] };
  }
};
const dateLabel = (value) => value ? new Date(`${value}T00:00:00`).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "—";
const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && bStart < aEnd;

const blankForm = {
  guest: "", phone: "", roomId: String(rooms[0]?.id ?? ""),
  checkIn: todayISO(), checkOut: "", guests: "1",
  total: "", paid: "0", paymentMethod: "Cash", notes: ""
};

export default function Receptionist() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem("brun-blich-reception-auth") === "yes");
  const [pin, setPin] = useState("");
  const [data, setData] = useState(loadData);
  const [tab, setTab] = useState("Overview");
  const [form, setForm] = useState(blankForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const activeBookings = data.bookings.filter(b => b.status !== "Cancelled");
  const today = todayISO();
  const occupied = rooms.filter(room => activeBookings.some(b => String(b.roomId) === String(room.id) && b.checkIn <= today && b.checkOut > today)).length;
  const checkIns = activeBookings.filter(b => b.checkIn === today);
  const checkOuts = activeBookings.filter(b => b.checkOut === today);
  const revenueToday = data.bookings.reduce((sum, b) => sum + (b.payments || []).filter(p => p.date === today).reduce((s, p) => s + Number(p.amount || 0), 0), 0);
  const totalOutstanding = activeBookings.reduce((sum, b) => sum + Math.max(0, Number(b.total || 0) - (b.payments || []).reduce((s, p) => s + Number(p.amount || 0), 0)), 0);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return [...data.bookings].filter(b => [b.guest, b.phone, b.roomName, b.status].join(" ").toLowerCase().includes(q))
      .sort((a, b) => b.checkIn.localeCompare(a.checkIn));
  }, [data.bookings, search]);

  const login = (e) => {
    e.preventDefault();
    const savedPin = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
    if (pin === savedPin) {
      sessionStorage.setItem("brun-blich-reception-auth", "yes");
      setLoggedIn(true);
      setPin("");
    } else setNotice("Incorrect PIN. Try again.");
  };

  const openNew = () => {
    setEditingId(null);
    setForm({ ...blankForm, roomId: String(rooms[0]?.id ?? ""), checkIn: todayISO() });
    setShowForm(true);
  };
  const openEdit = (b) => {
    setEditingId(b.id);
    setForm({
      guest: b.guest, phone: b.phone, roomId: String(b.roomId),
      checkIn: b.checkIn, checkOut: b.checkOut, guests: String(b.guests || 1),
      total: String(b.total || ""), paid: "0", paymentMethod: "Cash", notes: b.notes || ""
    });
    setShowForm(true);
  };
  const saveBooking = (e) => {
    e.preventDefault();
    const room = rooms.find(r => String(r.id) === String(form.roomId));
    const total = Number(form.total || room?.price || 0);
    const paid = Number(form.paid || 0);
    if (!form.guest.trim() || !form.phone.trim() || !form.checkIn || !form.checkOut || form.checkOut <= form.checkIn) {
      setNotice("Please complete the guest details and use a valid check-out date.");
      return;
    }
    const conflict = activeBookings.some(b =>
      String(b.roomId) === String(form.roomId) && b.id !== editingId &&
      overlaps(form.checkIn, form.checkOut, b.checkIn, b.checkOut)
    );
    if (conflict) {
      setNotice("That room already has a booking during those dates.");
      return;
    }
    const existing = data.bookings.find(b => b.id === editingId);
    const payments = [...(existing?.payments || [])];
    if (paid > 0) payments.push({ id: crypto.randomUUID(), amount: paid, method: form.paymentMethod, date: todayISO() });
    const record = {
      id: editingId || crypto.randomUUID(), guest: form.guest.trim(), phone: form.phone.trim(),
      roomId: form.roomId, roomName: room?.name || "Room", category: room?.category || "",
      checkIn: form.checkIn, checkOut: form.checkOut, guests: Number(form.guests || 1),
      total, payments, notes: form.notes, status: existing?.status || "Confirmed",
      createdAt: existing?.createdAt || new Date().toISOString()
    };
    setData(prev => ({ ...prev, bookings: editingId ? prev.bookings.map(b => b.id === editingId ? record : b) : [record, ...prev.bookings] }));
    setShowForm(false);
    setNotice(editingId ? "Booking updated." : "Booking saved.");
  };
  const deleteBooking = (id) => {
    if (window.confirm("Delete this booking permanently?")) {
      setData(prev => ({ ...prev, bookings: prev.bookings.filter(b => b.id !== id) }));
      setNotice("Booking deleted.");
    }
  };
  const recordPayment = (b) => {
    const amount = Number(window.prompt(`Outstanding balance: ${money(Math.max(0, b.total - (b.payments || []).reduce((s,p)=>s+Number(p.amount||0),0)))}\nEnter payment amount:`));
    if (!amount || amount <= 0) return;
    const method = window.prompt("Payment method? (Cash / Transfer / POS)", "Transfer") || "Other";
    setData(prev => ({ ...prev, bookings: prev.bookings.map(item => item.id === b.id ? {
      ...item, payments: [...(item.payments || []), { id: crypto.randomUUID(), amount, method, date: todayISO() }]
    } : item) }));
    setNotice("Payment recorded.");
  };
  const setBookingStatus = (id, status) => setData(prev => ({ ...prev, bookings: prev.bookings.map(b => b.id === id ? { ...b, status } : b) }));

  const report = () => {
    const received = data.bookings.flatMap(b => (b.payments || []).filter(p => p.date === today).map(p => ({ ...p, guest: b.guest, room: b.roomName })));
    const lines = [
      `BRUN BLICH — DAILY REPORT`,
      `Date: ${dateLabel(today)}`,
      `Check-ins: ${checkIns.length}`,
      `Check-outs: ${checkOuts.length}`,
      `Occupied rooms: ${occupied}/${rooms.length}`,
      `Payments received today: ${money(revenueToday)}`,
      `Outstanding balances: ${money(totalOutstanding)}`,
      "",
      "PAYMENTS RECEIVED:",
      ...(received.length ? received.map(p => `• ${p.guest} (${p.room}) — ${money(p.amount)} via ${p.method}`) : ["• No payments recorded today."]),
    ];
    window.location.href = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const nav = [
    ["Overview", LayoutDashboard], ["Bookings", CalendarDays],
    ["Rooms", BedDouble], ["Sales", Wallet]
  ];

  if (!loggedIn) return (
    <main className="reception-login">
      <form className="login-card" onSubmit={login}>
        <div className="login-mark">BB</div>
        <p className="reception-eyebrow">BRUN BLICH · STAFF ACCESS</p>
        <h1>Reception desk</h1>
        <p className="reception-muted">Sign in to manage reservations and daily operations.</p>
        <label htmlFor="reception-pin">Access PIN</label>
        <input id="reception-pin" type="password" inputMode="numeric" value={pin} onChange={e => setPin(e.target.value)} placeholder="Enter your PIN" autoFocus />
        {notice && <p className="reception-alert">{notice}</p>}
        <button className="reception-primary" type="submit"><LockKeyhole size={17}/> Unlock dashboard</button>
        <small>Initial PIN: 2468 · Change DEFAULT_PIN in Receptionist.jsx before handover.</small>
      </form>
    </main>
  );

  return (
    <div className="reception-app">
      <aside className="reception-sidebar">
        <div className="reception-brand"><span>BB</span><div><strong>BRUN BLICH</strong><small>RECEPTION DESK</small></div></div>
        <nav>{nav.map(([label, Icon]) => <button key={label} className={tab === label ? "active" : ""} onClick={() => setTab(label)}><Icon size={18}/>{label}</button>)}</nav>
        <div className="sidebar-bottom"><div className="staff-chip"><span className="staff-dot"/><div><b>Reception</b><small>Staff workspace</small></div></div><button className="logout-btn" onClick={() => { sessionStorage.removeItem("brun-blich-reception-auth"); setLoggedIn(false); }}><LogOut size={17}/> Sign out</button></div>
      </aside>

      <main className="reception-main">
        <header className="reception-topbar"><div><p className="reception-eyebrow">HOTEL OPERATIONS</p><h1>{tab}</h1></div><div className="topbar-date"><Clock3 size={16}/>{dateLabel(today)}</div></header>
        {notice && <div className="reception-toast" onClick={() => setNotice("")}>{notice}<X size={15}/></div>}

        {tab === "Overview" && <>
          <section className="stat-grid">
            <Stat icon={BedDouble} label="Rooms occupied" value={`${occupied}/${rooms.length}`} detail="Currently occupied"/>
            <Stat icon={CalendarDays} label="Today's check-ins" value={checkIns.length} detail="Expected arrivals"/>
            <Stat icon={ArrowDownToLine} label="Today's check-outs" value={checkOuts.length} detail="Expected departures"/>
            <Stat icon={TrendingUp} label="Today's revenue" value={money(revenueToday)} detail="Payments received today"/>
          </section>
          <div className="reception-columns">
            <section className="reception-panel"><PanelTitle title="Today's arrivals" action={`${checkIns.length} guests`}/>{checkIns.length ? checkIns.map(b => <BookingMini key={b.id} booking={b}/>) : <Empty text="No check-ins scheduled for today."/>}</section>
            <section className="reception-panel"><PanelTitle title="Today's departures" action={`${checkOuts.length} guests`}/>{checkOuts.length ? checkOuts.map(b => <BookingMini key={b.id} booking={b}/>) : <Empty text="No check-outs scheduled for today."/>}</section>
          </div>
          <section className="reception-panel quick-panel"><PanelTitle title="Quick actions"/><div className="quick-actions"><button onClick={openNew}><Plus/> Add a booking</button><button onClick={() => setTab("Rooms")}><BedDouble/> View room status</button><button onClick={report}><MessageCircle/> Send daily report</button></div></section>
        </>}

        {tab === "Bookings" && <section className="reception-panel">
          <div className="panel-toolbar"><PanelTitle title="Reservations" action={`${data.bookings.length} total`}/><button className="reception-primary small" onClick={openNew}><Plus size={16}/> New booking</button></div>
          <div className="table-search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search guest, phone or room..."/></div>
          <div className="table-wrap"><table><thead><tr><th>Guest</th><th>Room</th><th>Stay</th><th>Amount</th><th>Payment</th><th>Status</th><th>Actions</th></tr></thead><tbody>
            {filtered.map(b => { const paid = (b.payments || []).reduce((s,p)=>s+Number(p.amount||0),0); return <tr key={b.id}><td><b>{b.guest}</b><small>{b.phone}</small></td><td>{b.roomName}<small>{b.category}</small></td><td>{dateLabel(b.checkIn)} – {dateLabel(b.checkOut)}</td><td>{money(b.total)}<small>Due: {money(Math.max(0,b.total-paid))}</small></td><td>{money(paid)}<small>{paid >= b.total ? "Paid" : "Part payment"}</small></td><td><span className={`status-pill ${b.status.toLowerCase()}`}>{b.status}</span></td><td><div className="row-actions"><button title="Edit" onClick={()=>openEdit(b)}><Pencil size={15}/></button><button title="Record payment" onClick={()=>recordPayment(b)}><Wallet size={15}/></button><button title="Delete" onClick={()=>deleteBooking(b.id)}><Trash2 size={15}/></button><select aria-label="Booking status" value={b.status} onChange={e=>setBookingStatus(b.id,e.target.value)}><option>Confirmed</option><option>Checked in</option><option>Checked out</option><option>Cancelled</option></select></div></td></tr>; })}
          </tbody></table>{!filtered.length && <Empty text="No bookings found. Add your first reservation."/>}</div>
        </section>}

        {tab === "Rooms" && <section className="room-status-grid">{rooms.map(room => {
          const current = activeBookings.find(b => String(b.roomId) === String(room.id) && b.checkIn <= today && b.checkOut > today);
          const next = activeBookings.filter(b => String(b.roomId) === String(room.id) && b.checkIn > today).sort((a,b)=>a.checkIn.localeCompare(b.checkIn))[0];
          return <article className="room-status-card" key={room.id}><div className="room-card-top"><span className="room-number">ROOM</span><span className={`status-pill ${current ? "occupied" : "available"}`}>{current ? "Occupied" : "Available"}</span></div><h3>{room.name}</h3><p>{room.category || "Guest room"} · {money(room.price)}/night</p>{current ? <div className="room-guest"><b>{current.guest}</b><small>Checks out {dateLabel(current.checkOut)}</small></div> : next ? <div className="room-guest"><b>Upcoming: {next.guest}</b><small>Arrives {dateLabel(next.checkIn)}</small></div> : <div className="room-guest"><small>No upcoming reservation</small></div>}</article>;
        })}</section>}

        {tab === "Sales" && <><section className="stat-grid sales-stats"><Stat icon={Wallet} label="Collected today" value={money(revenueToday)} detail="Payments logged today"/><Stat icon={TrendingUp} label="Outstanding" value={money(totalOutstanding)} detail="Across active bookings"/><Stat icon={CalendarDays} label="Bookings recorded" value={data.bookings.length} detail="All time"/></section><section className="reception-panel"><PanelTitle title="Payment history"/><div className="table-wrap"><table><thead><tr><th>Date</th><th>Guest</th><th>Room</th><th>Method</th><th>Amount</th></tr></thead><tbody>{data.bookings.flatMap(b=>(b.payments||[]).map(p=>({...p,guest:b.guest,room:b.roomName}))).sort((a,b)=>b.date.localeCompare(a.date)).map(p=><tr key={p.id}><td>{dateLabel(p.date)}</td><td>{p.guest}</td><td>{p.room}</td><td>{p.method}</td><td><b>{money(p.amount)}</b></td></tr>)}</tbody></table></div></section><button className="reception-primary report-button" onClick={report}><MessageCircle size={17}/> Generate & send daily report on WhatsApp</button></>}
      </main>

      {showForm && <div className="reception-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false);}}><form className="reception-modal" onSubmit={saveBooking}>
        <div className="modal-heading"><div><p className="reception-eyebrow">RESERVATION RECORD</p><h2>{editingId ? "Edit booking" : "Add new booking"}</h2></div><button type="button" className="icon-close" onClick={()=>setShowForm(false)}><X/></button></div>
        <div className="form-grid"><label>Guest full name<input required value={form.guest} onChange={e=>setForm({...form,guest:e.target.value})} placeholder="Guest name"/></label><label>Phone number<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Guest phone"/></label>
        <label>Room<select value={form.roomId} onChange={e=>{const r=rooms.find(x=>String(x.id)===e.target.value);setForm({...form,roomId:e.target.value,total:String(r?.price || "")});}}>{rooms.map(r=><option key={r.id} value={r.id}>{r.name} — {r.category}</option>)}</select></label><label>Number of guests<input type="number" min="1" max="10" value={form.guests} onChange={e=>setForm({...form,guests:e.target.value})}/></label>
        <label>Check-in<input required type="date" value={form.checkIn} onChange={e=>setForm({...form,checkIn:e.target.value})}/></label><label>Check-out<input required type="date" min={form.checkIn} value={form.checkOut} onChange={e=>setForm({...form,checkOut:e.target.value})}/></label>
        <label>Total accommodation fee (₦)<input required type="number" min="0" value={form.total} onChange={e=>setForm({...form,total:e.target.value})} placeholder="Total amount"/></label><label>Amount paid now (₦)<input type="number" min="0" value={form.paid} onChange={e=>setForm({...form,paid:e.target.value})}/></label>
        {!editingId && <label>Payment method<select value={form.paymentMethod} onChange={e=>setForm({...form,paymentMethod:e.target.value})}><option>Cash</option><option>Transfer</option><option>POS</option></select></label>}
        <label className="full-field">Notes<textarea rows="2" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Special requests or notes..."/></label></div>
        <p className="form-hint">Room dates are checked against other saved bookings on this device. Always verify payment and availability before confirming with the guest.</p>
        <div className="modal-actions"><button type="button" className="reception-secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="reception-primary" type="submit"><Check size={17}/>{editingId ? "Save changes" : "Save booking"}</button></div>
      </form></div>}
    </div>
  );
}

function Stat({ icon: Icon, label, value, detail }) {
  return <article className="reception-stat"><div className="stat-icon"><Icon size={19}/></div><p>{label}</p><strong>{value}</strong><small>{detail}</small></article>;
}
function PanelTitle({ title, action }) { return <div className="panel-title"><h2>{title}</h2>{action && <span>{action}</span>}</div>; }
function Empty({ text }) { return <div className="empty-state">{text}</div>; }
function BookingMini({ booking }) { return <div className="booking-mini"><div><b>{booking.guest}</b><small>{booking.roomName} · {booking.phone}</small></div><span>{booking.checkIn === todayISO() ? "Arriving today" : "Departing today"}</span></div>; }
