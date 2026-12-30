
import { ArrowUpRight, ArrowDown, Users, CalendarDays, Wine } from "lucide-react";
import { Link } from "react-router-dom";
import "./Bar.css";

function Bar() {
  const whatsappMessage = encodeURIComponent(
    "Hello Brun Blich, I'm interested in making an enquiry about renting the bar for an occasion. Please share the details."
  );

  return (
    <main className="bar-page">
      <section className="bar-hero">
        <div className="bar-hero-image" />
        <div className="bar-hero-overlay" />

        <div className="bar-hero-content">
          <span className="eyebrow">THE BRUN BLICH EXPERIENCE</span>

          <h1>
            Good moments.
            <br />
            <em>Better company.</em>
          </h1>

          <p>
            A welcoming space to unwind, connect and
            enjoy the little moments that make a stay memorable.
          </p>

          <div className="bar-hero-actions">
            <a
              href={`https://wa.me/2349032615805?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="bar-primary"
            >
              Enquire About Our Bar <ArrowUpRight size={18} />
            </a>

            <Link to="/rooms" className="bar-secondary">
              Explore Our Rooms
            </Link>
          </div>
        </div>

        <div className="bar-hero-bottom">
          <span>RELAX · CONNECT · ENJOY</span>
          <a href="#bar-experience">
            DISCOVER MORE <ArrowDown size={14} />
          </a>
        </div>
      </section>

      <section className="bar-intro section-padding" id="bar-experience">
        <div className="bar-intro-copy">
          <span className="eyebrow dark-eyebrow">
            MORE THAN A PLACE TO UNWIND
          </span>

          <h2>
            Your space for
            <br />
            <em>good company.</em>
          </h2>

          <p>
            Whether you're winding down after a long day,
            catching up with friends or planning a small
            gathering, the Brun Blich bar offers a relaxed
            and welcoming atmosphere.
          </p>

          <p>
            Enjoy a comfortable setting designed to make
            ordinary moments a little more special.
          </p>
        </div>

        <div className="bar-intro-image">
          <img src="/images/Bar.jpeg" alt="Brun Blich bar" />
        </div>
      </section>

      <section className="bar-features">
        <div className="bar-feature-heading">
          <span className="eyebrow">THE SPACE</span>
          <h2>Made for moments <em>together.</em></h2>
        </div>

        <div className="bar-feature-grid">
          <article className="bar-feature">
            <Users size={25} />
            <h3>Intimate Setting</h3>
            <p>
              Approximately 30 guests can be comfortably
              accommodated without congestion.
            </p>
          </article>

          <article className="bar-feature">
            <CalendarDays size={25} />
            <h3>Private Occasions</h3>
            <p>
              The bar is available for short-term rentals
              and intimate private gatherings.
            </p>
          </article>

          <article className="bar-feature">
            <Wine size={25} />
            <h3>Relaxed Experience</h3>
            <p>
              A welcoming environment to relax, socialise
              and enjoy your time at Brun Blich.
            </p>
          </article>
        </div>
      </section>

      <section className="bar-rental">
        <div className="bar-rental-content">
          <span className="eyebrow">PLANNING SOMETHING SPECIAL?</span>
          <h2>
            Make room for
            <br />
            <em>memorable moments.</em>
          </h2>
          <p>
            Looking for a comfortable space for a small
            gathering or private occasion? Get in touch
            with our team to discuss availability and rental details.
          </p>

          <a
            href={`https://wa.me/2349032615805?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="bar-primary"
          >
            Discuss a Rental <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default Bar;
