
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Our Rooms", path: "/rooms" },
    { name: "The Bar", path: "/bar" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">
      <Link to="/" className="nav-brand" onClick={() => setOpen(false)}>
        <span>BRUN BLICH</span>
        <small>HOTEL & HOSPITALITY</small>
      </Link>

      <nav className={`nav-links ${open ? "active" : ""}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setOpen(false)}
            className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
          >
            {link.name}
          </NavLink>
        ))}

        <Link to="/booking" className="nav-book mobile-book" onClick={() => setOpen(false)}>
          Book a Room <ArrowUpRight size={16} />
        </Link>
      </nav>

      <Link to="/booking" className="nav-book desktop-book">
        Book a Room <ArrowUpRight size={16} />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export default Navbar;
