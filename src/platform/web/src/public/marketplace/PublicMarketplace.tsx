import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CheckIcon,
  Globe2Icon,
  HandshakeIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  SendIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  XIcon
} from "lucide-react";
import "./styles/reference.css";

const railLinks = [
  ["Home", "home"],
  ["Marketplace", "marketplace"],
  ["Suppliers", "suppliers"],
  ["Buy requirements", "requirements"],
  ["Events", "events"],
  ["Why Tirupur", "why-tirupur"],
  ["Insights", "insights"],
  ["Contact", "contact"]
] as const;

const sectionIds = new Set<string>(railLinks.map(([, id]) => id));

const marketplaceCategories = [
  {
    name: "T-Shirts & Polos",
    count: "24,800 products",
    image: "/images/categories/tshirts-polos.jpg",
    tag: "Everyday essentials"
  },
  {
    name: "Kids & Babywear",
    count: "13,200 products",
    image: "/images/categories/kids-babywear.jpg",
    tag: "Soft, safe, scalable"
  },
  {
    name: "Performance Activewear",
    count: "9,800 products",
    image: "/images/categories/activewear.jpg",
    tag: "Technical knitwear"
  },
  {
    name: "Responsible Factories",
    count: "1,250 partners",
    image: "/images/categories/knitted-fabrics.jpg",
    tag: "Certified production"
  }
];

const suppliers = [
  {
    initials: "AK",
    name: "Aadhira Knits",
    place: "Tirupur, India",
    focus: "Organic cotton essentials and private-label jersey",
    rating: "4.9",
    tone: "blue",
    credentials: ["GOTS", "SEDEX", "OEKO-TEX"]
  },
  {
    initials: "KA",
    name: "Kongu Activewear",
    place: "Tirupur, India",
    focus: "Performance knits, athleisure and seamless layers",
    rating: "4.8",
    tone: "violet",
    credentials: ["GRS", "WRAP", "ISO"]
  },
  {
    initials: "NT",
    name: "Noyyal Textiles",
    place: "Tirupur, India",
    focus: "Kidswear, babywear and family sleepwear",
    rating: "4.9",
    tone: "sand",
    credentials: ["BSCI", "GOTS", "OEKO-TEX"]
  }
];

const requirements = [
  {
    market: "Berlin, Germany",
    title: "24,000 GOTS organic cotton T-shirts",
    volume: "24,000 units",
    deadline: "Quotes close 14 Nov",
    tag: "Bulk programme"
  },
  {
    market: "Dubai, UAE",
    title: "Premium corporate polo shirts",
    volume: "8,500 units",
    deadline: "Quotes close in 4 days",
    tag: "Corporate"
  },
  {
    market: "Stockholm, Sweden",
    title: "Sustainable knitted basics for retail",
    volume: "Seasonal programme",
    deadline: "Sampling in December",
    tag: "Private label"
  },
  {
    market: "Melbourne, Australia",
    title: "A 12,000-piece kidswear collection",
    volume: "12,000 units",
    deadline: "Delivery: February",
    tag: "Kidswear"
  }
];

const events = [
  {
    date: "18",
    month: "Sep",
    type: "Buyer-Seller Meet",
    title: "Global Sourcing Summit 2026",
    detail: "Tirupur Exporters Association",
    attendance: "430 attending"
  },
  {
    date: "03",
    month: "Oct",
    type: "Knowledge Forum",
    title: "Sustainable Knitwear: Fibre to Fashion",
    detail: "Virtual and Tirupur",
    attendance: "260 attending"
  },
  {
    date: "21",
    month: "Nov",
    type: "Factory Showcase",
    title: "Innovation Trail: Smart Factories",
    detail: "Tirupur Industrial Cluster",
    attendance: "180 attending"
  }
];

const proofPoints = [
  [ShieldCheckIcon, "Evidence-backed states", "Review status shown"],
  [BadgeCheckIcon, "Protected enquiries", "Private by design"],
  [Globe2Icon, "50+ global markets", "Connected worldwide"],
  [HandshakeIcon, "Built for repeat trade", "Trust over transactions"]
] as const;

const heroMessages = [
  "Sourcing made transparent. Partnerships built on evidence. Find knitwear manufacturers in Tirupur, India.",
  "Meet export-ready partners, compare capabilities, and move from enquiry to collaboration with clarity.",
  "Explore a trusted network designed for faster sourcing decisions and longer-lasting business relationships."
] as const;

const heroMetrics = [
  { value: "600K+", label: "manufacturer profiles" },
  { value: "20K+", label: "products in the marketplace" },
  { value: "50+", label: "global markets connected" }
] as const;

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="tc2-eyebrow">
      <span />
      {children}
    </p>
  );
}

function Brand() {
  return (
    <Link className="tc2-brand" to="/">
      <span>TC</span>
      <strong>
        Tirupur
        <br />
        Connect
      </strong>
    </Link>
  );
}

export function PublicMarketplace() {
  const [railOpen, setRailOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "sent">("idle");
  const [heroMessageIndex, setHeroMessageIndex] = useState(0);
  const activeHeroMetric = heroMetrics[heroMessageIndex] ?? heroMetrics[0];

  function goToSection(id: string) {
    setActiveSection(id);
    setRailOpen(false);
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }

  function handleInternalLink(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
    const id = anchor?.getAttribute("href")?.slice(1);
    if (!id || !sectionIds.has(id)) return;
    event.preventDefault();
    goToSection(id);
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterStatus("sent");
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setHeroMessageIndex((current) => (current + 1) % heroMessages.length),
      5600
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sectionElements = railLinks
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    function syncActiveSection() {
      const focusLine = window.scrollY + window.innerHeight * 0.38;
      let current = "home";
      for (const section of sectionElements) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= focusLine) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
        current = "contact";
      setActiveSection((previous) => (previous === current ? previous : current));
    }

    syncActiveSection();
    function handleHashChange() {
      const id = window.location.hash.slice(1);
      if (!sectionIds.has(id)) return;
      setActiveSection(id);
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }

    requestAnimationFrame(handleHashChange);
    window.addEventListener("scroll", syncActiveSection, { passive: true });
    window.addEventListener("resize", syncActiveSection);
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("scroll", syncActiveSection);
      window.removeEventListener("resize", syncActiveSection);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  return (
    <div className="tc2-site" onClick={handleInternalLink}>
      <button
        aria-expanded={railOpen}
        aria-label={railOpen ? "Close navigation" : "Open navigation"}
        className="tc2-mobile-toggle"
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

      <aside className={`tc2-rail${railOpen ? " is-open" : ""}`} aria-label="Section navigation">
        <Brand />
        <nav>
          {railLinks.map(([label, id]) => (
            <a
              aria-current={activeSection === id ? "location" : undefined}
              className={activeSection === id ? "is-active" : ""}
              href={`#${id}`}
              key={id}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="tc2-rail-actions">
          <Link to="/join">
            Join free <ArrowRightIcon size={13} />
          </Link>
          <Link to="/login">Sign in</Link>
        </div>
        <p>
          Connecting
          <br />
          global knitwear
          <br />
          ecosystem
        </p>
        <SparklesIcon aria-hidden="true" size={24} />
      </aside>

      <main className="tc2-page">
        <section className="tc2-view tc2-home" id="home">
          <div className="tc2-home-copy">
            <Eyebrow>The world&apos;s trusted knitwear marketplace</Eyebrow>
            <h1>
              <span>Global Connections.</span>
              <span>Real Manufacturers.</span>
              <em>Lasting Partnerships.</em>
            </h1>
            <p aria-live="polite" className="tc2-hero-message" key={heroMessages[heroMessageIndex]}>
              {heroMessages[heroMessageIndex]}
            </p>
            <div className="tc2-action-row">
              <a className="tc2-button tc2-button-dark" href="#marketplace">
                Explore marketplace <ArrowRightIcon size={16} />
              </a>
              <a className="tc2-button tc2-button-outline" href="#requirements">
                Post a requirement
              </a>
            </div>
          </div>
          <div className="tc2-home-stat">
            <div className="tc2-avatars">
              <i>SK</i>
              <i>JM</i>
              <i>AR</i>
            </div>
            <p aria-live="polite" className="tc2-home-metric" key={activeHeroMetric.value}>
              <strong>{activeHeroMetric.value}</strong>
              <span>{activeHeroMetric.label}</span>
            </p>
          </div>
          <div className="tc2-proof-grid">
            {proofPoints.map(([Icon, title, copy]) => (
              <div key={title}>
                <Icon size={19} />
                <p>
                  <strong>{title}</strong>
                  <span>{copy}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="tc2-view tc2-marketplace" id="marketplace">
          <header className="tc2-view-heading">
            <Eyebrow>Explore the marketplace</Eyebrow>
            <h2>
              Everything knitted.
              <br />
              <em>One global network.</em>
            </h2>
            <p>
              Discover categories, production capabilities, and the people behind the next great
              collection.
            </p>
          </header>
          <div className="tc2-category-grid">
            {marketplaceCategories.map((category) => (
              <a className="tc2-category-card" href="#suppliers" key={category.name}>
                <img alt="" src={category.image} />
                <span className="tc2-card-shade" />
                <small>{category.tag}</small>
                <h3>{category.name}</h3>
                <p>{category.count}</p>
                <i>
                  <ArrowRightIcon size={17} />
                </i>
              </a>
            ))}
          </div>
        </section>

        <section className="tc2-view tc2-suppliers-view" id="suppliers">
          <header className="tc2-view-heading">
            <Eyebrow>Based in Tirupur</Eyebrow>
            <h2>
              Meet manufacturers
              <br />
              built to <em>deliver.</em>
            </h2>
            <p>
              Capability-rich profiles make it easier to shortlist the right production partner
              before the first conversation.
            </p>
          </header>
          <div className="tc2-supplier-grid">
            {suppliers.map((supplier) => (
              <article className="tc2-supplier-card" key={supplier.name}>
                <div className="tc2-supplier-card-head">
                  <span className={`tc2-supplier-initials ${supplier.tone}`}>
                    {supplier.initials}
                  </span>
                  <span className="tc2-verified">
                    <CheckIcon size={10} /> Profile listed
                  </span>
                </div>
                <h3>{supplier.name}</h3>
                <p className="tc2-supplier-place">
                  <MapPinIcon size={12} /> {supplier.place}
                </p>
                <p className="tc2-supplier-focus">{supplier.focus}</p>
                <div className="tc2-credentials">
                  {supplier.credentials.map((credential) => (
                    <span key={credential}>{credential}</span>
                  ))}
                </div>
                <div className="tc2-supplier-card-foot">
                  <span>
                    <StarIcon fill="currentColor" size={12} /> {supplier.rating}
                  </span>
                  <Link to="/join">
                    View profile <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <a className="tc2-text-link" href="#requirements">
            Have a production brief? Post a buyer requirement <ArrowRightIcon size={15} />
          </a>
        </section>

        <section className="tc2-view tc2-requirements" id="requirements">
          <header className="tc2-view-heading">
            <Eyebrow>Live buyer requirements</Eyebrow>
            <h2>
              Real demand.
              <br />
              <em>Ready to match.</em>
            </h2>
            <p>
              Review current opportunities from buyers around the world and respond with confidence.
            </p>
          </header>
          <div className="tc2-requirement-grid">
            {requirements.map((requirement) => (
              <article className="tc2-requirement-card" key={requirement.market}>
                <span>{requirement.market}</span>
                <h3>{requirement.title}</h3>
                <p>{requirement.volume}</p>
                <small>{requirement.deadline}</small>
                <div>
                  <b>{requirement.tag}</b>
                  <Link aria-label={`Respond to ${requirement.title}`} to="/join">
                    <ArrowRightIcon size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <Link className="tc2-button tc2-button-gold" to="/join">
            Create your buyer brief <ArrowRightIcon size={16} />
          </Link>
        </section>

        <section className="tc2-view tc2-events" id="events">
          <header className="tc2-view-heading">
            <Eyebrow>Trade calendar</Eyebrow>
            <h2>
              Business events
              <br />
              that move <em>industry.</em>
            </h2>
            <p>
              Meet buyers, share expertise, and build the relationships that make sourcing work
              better.
            </p>
          </header>
          <div className="tc2-event-list">
            {events.map((event) => (
              <article key={event.date}>
                <time>
                  <strong>{event.date}</strong>
                  <span>{event.month}</span>
                </time>
                <div>
                  <small>{event.type}</small>
                  <h3>{event.title}</h3>
                  <p>{event.detail}</p>
                  <span>
                    <UsersIcon size={13} /> {event.attendance}
                  </span>
                </div>
                <Link to="/join">
                  Register <ArrowRightIcon size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="tc2-view tc2-why" id="why-tirupur">
          <div className="tc2-why-copy">
            <Eyebrow>Why Tirupur</Eyebrow>
            <h2>
              Where knitwear
              <br />
              knows <em>no border.</em>
            </h2>
            <p>
              Tirupur brings decades of textile craft together with export-scale production,
              responsible manufacturing, and a powerful culture of collaboration.
            </p>
            <Link className="tc2-button tc2-button-light" to="/join">
              Build your business profile <ArrowRightIcon size={16} />
            </Link>
          </div>
          <dl className="tc2-impact-grid">
            <div>
              <dt>$6B</dt>
              <dd>annual knitwear exports</dd>
            </div>
            <div>
              <dt>600K+</dt>
              <dd>people in the ecosystem</dd>
            </div>
            <div>
              <dt>50+</dt>
              <dd>international markets served</dd>
            </div>
            <div>
              <dt>40 yrs</dt>
              <dd>of export manufacturing depth</dd>
            </div>
          </dl>
        </section>

        <section className="tc2-view tc2-insights" id="insights">
          <div className="tc2-insights-copy">
            <Eyebrow>Market intelligence</Eyebrow>
            <h2>
              Stay in the
              <br />
              <em>right conversation.</em>
            </h2>
            <p>
              Practical sourcing insight, Tirupur news, and the trends shaping global knitwear
              procurement.
            </p>
            <div className="tc2-insight-story">
              <span>Latest report</span>
              <h3>The sourcing playbook for a more responsible season.</h3>
              <a href="#contact">
                Read the journal <ArrowRightIcon size={15} />
              </a>
            </div>
          </div>
          <form className="tc2-newsletter" onSubmit={subscribe}>
            <MailIcon size={23} />
            <small>Weekly market note</small>
            <h3>
              Fresh thinking,
              <br />
              delivered with intent.
            </h3>
            <p>One useful dispatch for buyers and manufacturers. No noise.</p>
            {newsletterStatus === "sent" ? (
              <strong className="tc2-newsletter-success">
                <CheckIcon size={15} /> You&apos;re on the list.
              </strong>
            ) : (
              <label>
                <span className="tc2-sr-only">Email address</span>
                <input
                  aria-label="Email address"
                  placeholder="Your work email"
                  required
                  type="email"
                />
                <button aria-label="Subscribe" type="submit">
                  <SendIcon size={16} />
                </button>
              </label>
            )}
          </form>
        </section>

        <section className="tc2-view tc2-contact" id="contact">
          <div className="tc2-contact-top">
            <div>
              <Eyebrow>Ready when you are</Eyebrow>
              <h2>
                Your next great business
                <br />
                connection starts <em>here.</em>
              </h2>
            </div>
            <div className="tc2-contact-actions">
              <Link className="tc2-button tc2-button-gold" to="/join">
                Create free account <ArrowRightIcon size={16} />
              </Link>
              <Link className="tc2-button tc2-button-dark-outline" to="/login">
                Sign in to your portal <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
          <footer className="tc2-footer">
            <div>
              <Brand />
              <p>
                Connecting Tirupur&apos;s trusted knitwear ecosystem with opportunity everywhere.
              </p>
              <a className="tc2-email-link" href="mailto:hello@tirupurconnect.com">
                hello@tirupurconnect.com <ArrowRightIcon size={14} />
              </a>
            </div>
            <div className="tc2-footer-links">
              <div>
                <strong>Marketplace</strong>
                <a href="#marketplace">Explore categories</a>
                <a href="#suppliers">Find suppliers</a>
                <a href="#requirements">Buyer requirements</a>
              </div>
              <div>
                <strong>Company</strong>
                <a href="#why-tirupur">Why Tirupur</a>
                <a href="#events">Events</a>
                <a href="#insights">Insights</a>
              </div>
              <div>
                <strong>Start trading</strong>
                <Link to="/join">Join free</Link>
                <Link to="/login">Sign in</Link>
                <a href="mailto:hello@tirupurconnect.com">Contact us</a>
              </div>
            </div>
            <p className="tc2-copyright">
              Copyright 2026 Tirupur Connect. Built for real business.
            </p>
            <SparklesIcon aria-hidden="true" className="tc2-footer-spark" size={28} />
          </footer>
        </section>
      </main>
    </div>
  );
}
