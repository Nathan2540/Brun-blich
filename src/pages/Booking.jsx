 
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  BedDouble,
  Users,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { rooms } from "../data/rooms";
import { hotel } from "../data/site";

function todayString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Booking() {
  const [searchParams] = useSearchParams();
  const initialRoom = searchParams.get("room") || "";

  const [roomId, setRoomId] = useState(initialRoom);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const selectedRoom = rooms.find(
    (room) => String(room.id) === String(roomId)
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const total = selectedRoom && nights > 0
    ? selectedRoom.price * nights
    : 0;

  const handleCheckIn = (value) => {
    setCheckIn(value);

    if (checkOut && value >= checkOut) {
      setCheckOut("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedRoom || nights < 1) {
      alert("Please select a room and valid booking dates.");
      return;
    }

    const message = `
Hello Brun Blich,

I would like to make a booking enquiry.

GUEST DETAILS
Name: ${fullName}
Phone: ${phone}
Number of guests: ${guests}

ROOM DETAILS
Room: ${selectedRoom.name}
Category: ${selectedRoom.category}
Rate: ₦${selectedRoom.price.toLocaleString()} per night

STAY DETAILS
Check-in: ${formatDate(checkIn)}
Check-out: ${formatDate(checkOut)}
Number of nights: ${nights}

Estimated total: ₦${total.toLocaleString()}

Additional notes: ${notes || "None"}

Please confirm availability and let me know the next steps.

Thank you.
    `.trim();

    const whatsappURL = `https://api.whatsapp.com/send?phone=${hotel.whatsapp}&text=${encodeURIComponent(message)}`;

    window.location.assign(whatsappURL);
  };

  return (
    <main className="booking-page">
      <section className="booking-heading">
        <span className="eyebrow">YOUR STAY STARTS HERE</span>
        <h1>Make a reservation.</h1>
        <p>
          A few details are all we need to help arrange your stay
          at Brun Blich.
        </p>
      </section>

      <section className="booking-layout">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="booking-section">
            <div className="booking-section-heading">
              <span className="booking-step">01</span>
              <div>
                <h2>Choose your room</h2>
                <p>Select the room that suits your stay.</p>
              </div>
            </div>

            <label className="booking-label" htmlFor="room">
              Available room options
            </label>
            <select
              id="room"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              required
            >
              <option value="">Select a room</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} — {room.category} (₦
                  {room.price.toLocaleString()}/night)
                </option>
              ))}
            </select>
          </div>

          <div className="booking-divider" />

          <div className="booking-section">
            <div className="booking-section-heading">
              <span className="booking-step">02</span>
              <div>
                <h2>Plan your stay</h2>
                <p>When would you like to stay with us?</p>
              </div>
            </div>

            <div className="booking-fields two-columns">
              <div>
                <label className="booking-label" htmlFor="checkin">
                  Check-in
                </label>
                <input
                  id="checkin"
                  type="date"
                  min={todayString()}
                  value={checkIn}
                  onChange={(e) => handleCheckIn(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="booking-label" htmlFor="checkout">
                  Check-out
                </label>
                <input
                  id="checkout"
                  type="date"
                  min={checkIn || todayString()}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="booking-fields">
              <div>
                <label className="booking-label" htmlFor="guests">
                  Number of guests
                </label>
                <select
                  id="guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="booking-divider" />

          <div className="booking-section">
            <div className="booking-section-heading">
              <span className="booking-step">03</span>
              <div>
                <h2>Your details</h2>
                <p>How can our team reach you?</p>
              </div>
            </div>

            <div className="booking-fields">
              <div>
                <label className="booking-label" htmlFor="fullname">
                  Full name
                </label>
                <input
                  id="fullname"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="booking-label" htmlFor="phone">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="booking-label" htmlFor="notes">
                  Additional requests <span>(Optional)</span>
                </label>
                <textarea
                  id="notes"
                  rows="3"
                  placeholder="Any special requests?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button className="booking-submit" type="submit">
            <MessageCircle size={18} />
            Send Booking Enquiry
            <ArrowRight size={18} />
          </button>

          <p className="booking-disclaimer">
            Your enquiry will be sent to our team on WhatsApp.
            Your reservation is confirmed only after our team verifies
            availability and responds.
          </p>
        </form>

        <aside className="booking-summary">
          <div className="summary-top">
            <span className="eyebrow">YOUR RESERVATION</span>
            <h2>Stay summary</h2>
          </div>

          {selectedRoom ? (
            <div className="summary-room">
              <div className="summary-room-image">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <BedDouble size={28} />
              </div>
              <div>
                <span className="summary-category">
                  {selectedRoom.category} ROOM
                </span>
                <h3>{selectedRoom.name}</h3>
                <p>₦{selectedRoom.price.toLocaleString()} / night</p>
              </div>
            </div>
          ) : (
            <div className="summary-empty">
              <BedDouble size={30} />
              <p>Your selected room will appear here.</p>
            </div>
          )}

          <div className="summary-details">
            <div>
              <span><CalendarDays size={15} /> Check-in</span>
              <strong>{checkIn ? formatDate(checkIn) : "Not selected"}</strong>
            </div>
            <div>
              <span><CalendarDays size={15} /> Check-out</span>
              <strong>{checkOut ? formatDate(checkOut) : "Not selected"}</strong>
            </div>
            <div>
              <span><Users size={15} /> Guests</span>
              <strong>{guests} {Number(guests) === 1 ? "Guest" : "Guests"}</strong>
            </div>
          </div>

          <div className="summary-total">
            <span>Estimated total</span>
            <strong>₦{total.toLocaleString()}</strong>
            <small>
              {nights > 0
                ? `${nights} night${nights === 1 ? "" : "s"}`
                : "Select your dates to calculate"}
            </small>
          </div>

          <div className="summary-note">
            <ShieldCheck size={19} />
            <p>
              No online payment is required here. Our team will guide
              you through the booking process.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Booking;

