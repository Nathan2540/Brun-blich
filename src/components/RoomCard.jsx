
import { Link } from "react-router-dom";
import { ArrowUpRight, BedDouble } from "lucide-react";

function RoomCard({ room }) {
  return (
    <article className="room-card">
      <div className="room-card-image">
        <div className="room-image-fallback">
          <BedDouble size={34} strokeWidth={1} />
          <span>{room.name.toUpperCase()}</span>
        </div>

        <img
          src={room.image}
          alt={`${room.name} bedroom`}
          className="bedroom-image"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <div className="room-category">{room.category} Room</div>

        <div className="bathroom-preview">
          <img
            src={room.bathroom}
            alt={`${room.name} bathroom`}
            onError={(e) => {
              e.currentTarget.parentElement.style.display = "none";
            }}
          />
          <span>Bathroom</span>
        </div>
      </div>

      <div className="room-card-content">
        <div className="room-card-heading">
          <div>
            <span className="room-subtitle">BRUN BLICH COLLECTION</span>
            <h3>{room.name}</h3>
          </div>

          <div className="room-price">
            <strong>₦{room.price.toLocaleString("en-NG")}</strong>
            <span>PER NIGHT</span>
          </div>
        </div>

        <p>{room.description}</p>

        <Link
          to={`/booking?room=${room.id}`}
          className="room-book-link"
        >
          BOOK THIS ROOM <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default RoomCard;
