const cities = [
  { name: "Tirupur", country: "India" },
  { name: "Singapore", country: "Asia Pacific" },
  { name: "London", country: "Europe" },
  { name: "New York", country: "Americas" }
];

const links = [
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" }
];

export function Footer() {
  return (
    <footer className="tc-footer">
      <div className="tc-footer-top">
        <h2 className="tc-footer-brand">Tirupur Connect</h2>
        <p className="tc-footer-tagline">Global Knitwear Network</p>
      </div>
      <div className="tc-footer-network">
        {cities.map((c) => (
          <div className="tc-footer-network-item" key={c.name}>
            <p className="tc-footer-network-city">{c.name}</p>
            <p className="tc-footer-network-country">{c.country}</p>
          </div>
        ))}
      </div>
      <div className="tc-footer-links">
        <a className="tc-footer-link" href="#categories">
          Marketplace
        </a>
        <a className="tc-footer-link" href="#suppliers">
          Suppliers
        </a>
        <a className="tc-footer-link" href="#events">
          Events
        </a>
        <a className="tc-footer-link" href="#insights">
          Insights
        </a>
        <a className="tc-footer-link" href="#advantage">
          About
        </a>
        <a className="tc-footer-link" href="#">
          Contact
        </a>
      </div>
      <div className="tc-footer-bottom">
        <p className="tc-footer-copy">© 2026 Tirupur Connect. All rights reserved.</p>
        <div className="tc-footer-social">
          {links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
