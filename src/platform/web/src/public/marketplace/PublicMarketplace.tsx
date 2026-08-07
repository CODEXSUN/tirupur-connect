import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  BoxIcon,
  CheckIcon,
  Globe2Icon,
  HandshakeIcon,
  MailIcon,
  MenuIcon,
  PackageCheckIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  XIcon
} from "lucide-react";
import "./styles/reference.css";

const railLinks = [
  ["01", "Home", "#home"],
  ["02", "Marketplace", "#marketplace"],
  ["03", "Suppliers", "#suppliers"],
  ["04", "Buy requirements", "#requirements"],
  ["05", "Events", "#events"],
  ["06", "Why Tirupur", "#why-tirupur"],
  ["07", "Insights", "#insights"],
  ["08", "Contact", "#contact"]
] as const;

const enquiries = [
  {
    city: "Berlin, Germany",
    title: "24,000 GOTS organic cotton T-shirts",
    note: "Delivery: November",
    tag: "Bulk Order"
  },
  {
    city: "Dubai, UAE",
    title: "8,500 premium corporate polo shirts",
    note: "Quotes close in 4 days",
    tag: "Corporate"
  },
  {
    city: "Stockholm, Sweden",
    title: "Sustainable knitted basics for retail",
    note: "Private label · EU",
    tag: "Private Label"
  },
  {
    city: "Melbourne, Australia",
    title: "12,000-piece kidswear collection",
    note: "Sampling: October",
    tag: "Kidswear"
  }
];

const categories = [
  {
    name: "T-Shirts\n& Polos",
    count: "24,800+ Products",
    image: "/images/categories/tshirts-polos.jpg"
  },
  {
    name: "Kids &\nBabywear",
    count: "13,200+ Products",
    image: "/images/categories/kids-babywear.jpg"
  },
  {
    name: "Activewear",
    count: "9,800+ Products",
    image: "/images/categories/activewear.jpg"
  },
  {
    name: "GOTS\nFactories",
    count: "1,250+ Partners",
    image: "/images/categories/knitted-fabrics.jpg"
  }
];

const processSteps = [
  {
    icon: BoxIcon,
    number: "01",
    title: "Post Requirement",
    copy: "Share your product, quantity and delivery needs."
  },
  {
    icon: HandshakeIcon,
    number: "02",
    title: "Get Matched",
    copy: "We connect you with verified manufacturers that fit."
  },
  {
    icon: UsersIcon,
    number: "03",
    title: "Compare & Collaborate",
    copy: "Compare quotes, samples and capabilities in one workspace."
  },
  {
    icon: PackageCheckIcon,
    number: "04",
    title: "Build & Grow",
    copy: "Track orders, build trust and grow long-term together."
  }
];

const suppliers = [
  {
    initials: "AK",
    name: "Aadhira Knits",
    description: "Organic cotton & sustainable basics",
    score: "4.9",
    markets: "EU · UK · USA",
    className: "blue",
    certificates: ["GOTS", "SEDEX", "OEKO-TEX"]
  },
  {
    initials: "KA",
    name: "Kongu Activewear",
    description: "Performance knits & athleisure",
    score: "4.8",
    markets: "USA · UAE · AUS",
    className: "violet",
    certificates: ["GRS", "WRAP", "ISO"]
  },
  {
    initials: "NT",
    name: "Noyyal Textiles",
    description: "Kidswear, babywear & sleepwear",
    score: "4.9",
    markets: "EU · AUS · CA",
    className: "sand",
    certificates: ["BSCI", "OEKO-TEX", "GOTS"]
  }
];

const events = [
  {
    day: "18",
    month: "Sep",
    type: "Buyer–Seller Meet",
    title: "Global Sourcing Summit 2026",
    place: "Tirupur Exporters’ Association",
    people: "430 attending"
  },
  {
    day: "03",
    month: "Oct",
    type: "Knowledge Forum",
    title: "Sustainable Knitwear: From Fibre to Fashion",
    place: "Virtual + Tirupur",
    people: "260 attending"
  },
  {
    day: "21",
    month: "Nov",
    type: "Factory Showcase",
    title: "Innovation Trail: Smart Factories",
    place: "Tirupur Industrial Cluster",
    people: "180 attending"
  }
];

function ArrowLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a className="tc2-arrow-link" href={href}>
      {children} <ArrowRightIcon aria-hidden="true" size={15} />
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="tc2-eyebrow"><span />{children}</p>;
}

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <Link className={`tc2-brand${dark ? " tc2-brand-dark" : ""}`} to="/">
      <span className="tc2-brand-mark">TC</span>
      <span>
        <strong>Tirupur Connect</strong>
        <small>Global Knitwear Network</small>
      </span>
    </Link>
  );
}

export function PublicMarketplace() {
  const [railOpen, setRailOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = railLinks.map(([, , href]) => href.slice(1));

    function syncActiveSection() {
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null)
        .map((section) => ({
          id: section.id,
          top: section.getBoundingClientRect().top + window.scrollY
        }))
        .sort((left, right) => left.top - right.top);
      const focusLine = window.scrollY + window.innerHeight * 0.38;
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      let current = sections[0]?.id ?? "home";

      for (const section of sections) {
        if (section.top <= focusLine) current = section.id;
      }
      if (atPageEnd) current = "contact";
      setActiveSection(current);
    }

    syncActiveSection();
    window.addEventListener("scroll", syncActiveSection, { passive: true });
    window.addEventListener("resize", syncActiveSection);
    return () => {
      window.removeEventListener("scroll", syncActiveSection);
      window.removeEventListener("resize", syncActiveSection);
    };
  }, []);

  return (
    <div className="tc-reference">
      <button
        aria-expanded={railOpen}
        aria-label={railOpen ? "Close navigation" : "Open navigation"}
        className="tc2-mobile-rail-toggle"
        onClick={() => setRailOpen((open) => !open)}
        type="button"
      >
        {railOpen ? <XIcon size={19} /> : <MenuIcon size={19} />}
      </button>
      {railOpen && (
        <button
          aria-label="Close navigation"
          className="tc2-rail-backdrop"
          onClick={() => setRailOpen(false)}
          type="button"
        />
      )}
      <aside className={`tc2-rail${railOpen ? " is-open" : ""}`} aria-label="Primary navigation">
        <Link className="tc2-rail-brand" onClick={() => setRailOpen(false)} to="/">
          <span>TC</span>
          <strong>Tirupur<br />Connect</strong>
        </Link>
        <nav>
          {railLinks.map(([number, label, href]) => {
            const sectionId = href.slice(1);
            return (
            <a
              aria-current={activeSection === sectionId ? "location" : undefined}
              className={activeSection === sectionId ? "is-active" : ""}
              href={href}
              key={number}
              onClick={(event) => {
                event.preventDefault();
                setActiveSection(sectionId);
                setRailOpen(false);
                document.getElementById(sectionId)?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                  block: "start"
                });
              }}
            >
              <span>{number}</span>
              {label}
            </a>
            );
          })}
        </nav>
        <div className="tc2-rail-actions">
          <Link onClick={() => setRailOpen(false)} to="/join">Join free <ArrowRightIcon size={13} /></Link>
          <Link onClick={() => setRailOpen(false)} to="/login">Sign in</Link>
        </div>
        <p className="tc2-rail-note">
          Connecting<br />global<br />knitwear<br />ecosystem
        </p>
        <SparklesIcon className="tc2-rail-spark" aria-hidden="true" size={24} />
      </aside>

      <div className="tc2-page">
        <section className="tc2-hero" id="home">
          <div className="tc2-hero-copy">
            <Eyebrow>The world’s trusted knitwear marketplace</Eyebrow>
            <h1>
              <span>Global Connections.</span>
              <span>Real Manufacturers.</span>
              <em>Lasting Partnerships.</em>
            </h1>
            <p>Sourcing made transparent. Partnerships built on trust.<br />Grow your business with verified knitwear manufacturers<br />from Tirupur, India.</p>
            <div className="tc2-hero-actions">
              <a className="tc2-button tc2-button-dark" href="#marketplace">Explore Marketplace <ArrowRightIcon size={15} /></a>
              <a className="tc2-button tc2-button-light" href="#requirements">Post a Requirement</a>
            </div>
          </div>

          <div className="tc2-proof">
            <div className="tc2-avatars" aria-hidden="true"><i>SK</i><i>JM</i><i>AR</i></div>
            <p><strong>600K+</strong><span>Verified manufacturers</span></p>
          </div>
        </section>

        <section className="tc2-trust-strip" aria-label="Marketplace trust indicators">
          <div><ShieldCheckIcon /><p><strong>Verified Businesses</strong><span>Background verified</span></p></div>
          <div><BadgeCheckIcon /><p><strong>Secure Enquiries</strong><span>100% protected</span></p></div>
          <div><Globe2Icon /><p><strong>Global Reach</strong><span>50+ markets</span></p></div>
          <div><HandshakeIcon /><p><strong>Trusted by Buyers</strong><span>Worldwide</span></p></div>
        </section>

        <section className="tc2-section tc2-market" id="requirements">
          <div className="tc2-section-heading">
            <Eyebrow>Live buyer enquiries</Eyebrow>
            <ArrowLink href="#requirements">View all requirements</ArrowLink>
          </div>
          <div className="tc2-enquiry-grid">
            {enquiries.map((enquiry) => (
              <article className="tc2-enquiry-card" key={enquiry.city}>
                <small>{enquiry.city}</small>
                <h3>{enquiry.title}</h3>
                <p>{enquiry.note}</p>
                <span>{enquiry.tag}</span>
                <button aria-label={`Open ${enquiry.title}`} type="button"><ArrowRightIcon size={16} /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="tc2-section tc2-categories" id="marketplace">
          <div className="tc2-section-heading">
            <Eyebrow>Browse categories</Eyebrow>
            <ArrowLink href="#marketplace">View all categories</ArrowLink>
          </div>
          <div className="tc2-category-grid">
            {categories.map((category) => (
              <a className="tc2-category" href="#marketplace" key={category.name}>
                <img alt="" src={category.image} />
                <span className="tc2-category-shade" />
                <h3>{category.name.split("\n").map((line) => <span key={line}>{line}</span>)}</h3>
                <small>{category.count}</small>
                <i><ArrowRightIcon size={16} /></i>
              </a>
            ))}
          </div>
        </section>

        <section className="tc2-process" id="why-tirupur">
          <div className="tc2-process-intro">
            <Eyebrow>Built for real business</Eyebrow>
            <h2>From requirement<br />to relationship.</h2>
            <p>A transparent sourcing journey designed<br />for faster decisions and stronger partnerships.</p>
          </div>
          <div className="tc2-process-steps">
            {processSteps.map(({ icon: Icon, ...step }) => (
              <article key={step.number}>
                <span className="tc2-process-icon"><Icon size={20} /></span>
                <small>{step.number}</small>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
          <div className="tc2-process-arrows"><button aria-label="Previous step" type="button"><ArrowLeftIcon size={15} /></button><button aria-label="Next step" type="button"><ArrowRightIcon size={15} /></button></div>
        </section>

        <section className="tc2-suppliers" id="suppliers">
          <div className="tc2-supplier-intro">
            <Eyebrow>Verified in Tirupur</Eyebrow>
            <h2>Meet export-ready<br />manufacturers</h2>
            <p>Capability-rich profiles help buyers shortlist with confidence before the first conversation.</p>
            <ArrowLink href="#suppliers">View all suppliers</ArrowLink>
          </div>
          <div className="tc2-supplier-grid">
            {suppliers.map((supplier) => (
              <article className="tc2-supplier-card" key={supplier.name}>
                <div className="tc2-supplier-top">
                  <span className={`tc2-supplier-avatar ${supplier.className}`}>{supplier.initials}</span>
                  <span className="tc2-verified"><CheckIcon size={10} /> Verified</span>
                </div>
                <h3>{supplier.name}</h3>
                <p>{supplier.description}</p>
                <div className="tc2-certificates">{supplier.certificates.map((certificate) => <span key={certificate}>{certificate}</span>)}</div>
                <div className="tc2-supplier-meta"><strong><StarIcon fill="currentColor" size={12} /> {supplier.score}</strong><span>{supplier.markets}</span></div>
                <a href="#suppliers">View profile <ArrowRightIcon size={15} /></a>
              </article>
            ))}
          </div>
          <div className="tc2-carousel-arrows"><button aria-label="Previous suppliers" type="button"><ArrowLeftIcon size={16} /></button><button aria-label="Next suppliers" type="button"><ArrowRightIcon size={16} /></button></div>
        </section>

        <section className="tc2-events" id="events">
          <div className="tc2-events-intro">
            <span>Upcoming events</span>
            <h2>Business events that<br />move the industry</h2>
            <ArrowLink href="#events">Explore all events</ArrowLink>
          </div>
          <div className="tc2-event-list">
            {events.map((event) => (
              <article key={event.day}>
                <time><strong>{event.day}</strong><span>{event.month}</span></time>
                <div>
                  <small>{event.type}</small>
                  <h3>{event.title}</h3>
                  <p>{event.place}</p>
                  <span><UsersIcon size={12} /> {event.people}</span>
                  <button type="button">Register</button>
                </div>
              </article>
            ))}
          </div>
          <form className="tc2-newsletter" id="insights" onSubmit={(event) => event.preventDefault()}>
            <MailIcon size={18} />
            <small>Newsletter</small>
            <h2>Stay ahead with<br />insights & updates</h2>
            <label><span className="tc2-sr-only">Your email</span><input aria-label="Your email" placeholder="Your email" type="email" /><button aria-label="Subscribe" type="submit"><ArrowRightIcon size={15} /></button></label>
            <p>No spam. Unsubscribe anytime.</p>
          </form>
        </section>

        <section className="tc2-final-cta">
          <div>
            <Eyebrow>Ready to grow beyond borders?</Eyebrow>
            <h2>Your next great business<br />connection starts here.</h2>
          </div>
          <div>
            <Link className="tc2-button tc2-button-gold" to="/join">Create Free Account <ArrowRightIcon size={15} /></Link>
            <Link className="tc2-button tc2-button-outline" to="/login">Sign in to your portal <ArrowRightIcon size={15} /></Link>
          </div>
        </section>

        <footer className="tc2-footer" id="contact">
          <div className="tc2-footer-about">
            <Brand dark />
            <p>Connecting Tirupur’s trusted knitwear<br />ecosystem with opportunity everywhere.</p>
            <div><a aria-label="LinkedIn" href="#contact"><b>in</b></a><a aria-label="Instagram" href="#contact"><b>ig</b></a><a aria-label="Contact" href="mailto:hello@tirupurconnect.com"><MailIcon size={17} /></a></div>
          </div>
          <div className="tc2-footer-links">
            <div><strong>Marketplace</strong><a href="#marketplace">Products</a><a href="#suppliers">Suppliers</a><a href="#requirements">Buy Requirements</a></div>
            <div><strong>Company</strong><a href="#why-tirupur">About Us</a><a href="#why-tirupur">Why Tirupur</a><a href="#suppliers">Success Stories</a><a href="#contact">Careers</a></div>
            <div><strong>Support</strong><a href="#contact">Help Centre</a><a href="#contact">Trust & Safety</a><a href="#contact">Contact Us</a></div>
            <div><strong>Legal</strong><a href="#contact">Privacy Policy</a><a href="#contact">Terms of Service</a></div>
          </div>
          <SparklesIcon className="tc2-footer-star" size={28} />
          <p className="tc2-copyright">© 2026 Tirupur Connect. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
