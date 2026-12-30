
import { useMemo, useState } from "react";
import { rooms } from "../data/rooms";
import RoomCard from "../components/RoomCard";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Rooms() {
  const [filter, setFilter] = useState("All");

  const filteredRooms = useMemo(() => {
    if (filter === "All") return rooms;
    return rooms.filter((room) => room.category === filter);
  }, [filter]);

  return (
    <main className="rooms-page">
      <section className="rooms-hero">
        <div className="rooms-hero-overlay" />

        <div className="rooms-hero-content">
          <span className="eyebrow">YOUR SPACE TO UNWIND</span>
          <h1>
            Find your
            <br />
            <em>perfect stay.</em>
          </h1>
          <p>
            Eight thoughtfully presented rooms.
            One welcoming destination.
          </p>
        </div>

        <div className="rooms-hero-bottom">
          <span>THE BRUN BLICH ROOM COLLECTION</span>
          <span>08 UNIQUE ROOMS</span>
        </div>
      </section>

      <section className="rooms-listing section-padding">
        <div className="rooms-intro">
          <div>
            <span className="eyebrow dark-eyebrow">EXPLORE OUR ACCOMMODATION</span>
            <h2>Spaces made for <em>you.</em></h2>
            <p>
              Choose the room that suits your stay.
              Every room offers a welcoming place to rest and recharge.
            </p>
          </div>

          <Link to="/booking" className="text-link">
            MAKE A RESERVATION <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="room-filters">
          {["All", "Regular", "Deluxe"].map((item) => (
            <button
              key={item}
              className={filter === item ? "room-filter active" : "room-filter"}
              onClick={() => setFilter(item)}
            >
              {item === "All" ? "All Rooms" : `${item} Rooms`}
            </button>
          ))}

          <span className="room-count">
            SHOWING {filteredRooms.length.toString().padStart(2, "0")} ROOMS
          </span>
        </div>

        <div className="rooms-grid">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Rooms;
