import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`tc-nav${scrolled ? " scrolled" : ""}`}>
      <Link className="tc-nav-logo" to="/">
        <span className="tc-nav-logo-mark">TC</span>
        Tirupur Connect
      </Link>
      <ul className="tc-nav-links">
        <li>
          <a href="#categories">Marketplace</a>
        </li>
        <li>
          <a href="#suppliers">Suppliers</a>
        </li>
        <li>
          <a href="#process">Buy Requirements</a>
        </li>
        <li>
          <a href="#events">Events</a>
        </li>
        <li>
          <a href="#insights">Insights</a>
        </li>
        <li>
          <a href="#advantage">About</a>
        </li>
      </ul>
      <div className="tc-nav-actions">
        <Link className="tc-nav-login" to="/login">
          Login
        </Link>
        <Link className="tc-nav-cta" to="/join">
          Join Free →
        </Link>
      </div>
    </nav>
  );
}
