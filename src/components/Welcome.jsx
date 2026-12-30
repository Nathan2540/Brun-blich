
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <section className="welcome section-padding" id="welcome">
      <div className="welcome-label">
        <span className="section-index">01 / ABOUT US</span>
        <span className="gold-line" />
      </div>

      <div className="welcome-grid">
        <div className="welcome-heading">
          <span className="eyebrow dark-eyebrow">THE BRUN BLICH EXPERIENCE</span>
          <h2>
            More than a stay.
            <br />
            <em>A feeling of home.</em>
          </h2>
        </div>

        <div className="welcome-copy">
          <p>
            At Brun Blich, we believe a good stay begins with comfort
            and is remembered through hospitality. Whether you're
            travelling, unwinding or simply taking a moment for yourself,
            we make room for you.
          </p>

          <Link to="/rooms" className="text-link">
            FIND YOUR ROOM <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
