import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div
        className="hero-image"
        style={{
          backgroundImage: "url('/images/Hero.jpeg')",
        }}
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="eyebrow">
          WELCOME TO BRUN BLICH
        </span>

        <h1>
          A place to pause.
          <br />
          <em>A reason to stay.</em>
        </h1>

        <p>
          Thoughtfully prepared spaces, warm hospitality,
          and a comfortable stay designed around you.
        </p>

        <div className="hero-actions">
          <Link to="/rooms" className="hero-primary">
            Explore Our Rooms <ArrowUpRight size={18} />
          </Link>

          <Link to="/bar" className="hero-secondary">
            Discover Our Bar
          </Link>
        </div>
      </div>

      <div className="hero-bottom">
        <span>COMFORT · PRIVACY · HOSPITALITY</span>
        <a href="#welcome">
          SCROLL TO EXPLORE <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}

export default Hero;