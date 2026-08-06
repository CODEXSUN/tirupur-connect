import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  FactoryIcon,
  Globe2Icon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PackageSearchIcon,
  SearchIcon,
  ShieldCheckIcon,
  StarIcon,
  TrendingUpIcon,
  UsersRoundIcon,
  XIcon
} from "lucide-react";

const publicCategories = [
  ["T-Shirts & Polos", "2,480 products", "tees", "/images/categories/tshirts-polos.jpg"],
  ["Kids & Babywear", "1,320 products", "kids", "/images/categories/kids-babywear.jpg"],
  ["Activewear", "980 products", "active", "/images/categories/activewear.jpg"],
  ["Innerwear", "740 products", "inner", "/images/categories/innerwear.jpg"],
  ["Night & Loungewear", "620 products", "night", "/images/categories/night-loungewear.jpg"],
  ["Knitted Fabrics", "1,860 products", "fabric", "/images/categories/knitted-fabrics.jpg"]
] as const;

const heroMessages = [
  ["Connect with Tirupur.", "Trade with the world."],
  ["Find verified makers.", "Build lasting partnerships."],
  ["Discover real demand.", "Turn capability into growth."]
] as const;

const liveEnquiries = [
  ["Berlin, Germany", "24,000 GOTS organic cotton T-shirts", "Delivery · November"],
  ["Dubai, UAE", "8,500 premium corporate polo shirts", "Quotes close · 4 days"],
  ["Stockholm, Sweden", "Sustainable knitted basics for retail", "Private label · EU"],
  ["Melbourne, Australia", "12,000-piece kidswear collection", "Sampling · October"],
  ["Toronto, Canada", "Organic cotton babywear programme", "Long-term sourcing"]
] as const;

const featuredManufacturers = [
  [
    "AK",
    "Aadhira Knits",
    "Organic cotton & sustainable basics",
    ["GOTS", "SEDEX", "OEKO-TEX"],
    "4.9",
    "EU · UK · USA",
    "cyan"
  ],
  [
    "KA",
    "Kongu Activewear",
    "Performance knits & athleisure",
    ["GRS", "WRAP", "ISO"],
    "4.8",
    "USA · UAE · Australia",
    "violet"
  ],
  [
    "NT",
    "Noyyal Textiles",
    "Kidswear, babywear & sleepwear",
    ["BSCI", "OEKO-TEX", "GOTS"],
    "4.9",
    "EU · Japan · Canada",
    "coral"
  ],
  [
    "TC",
    "Thendral Clothing",
    "Premium polos & corporate uniforms",
    ["SEDEX", "ISO", "SA8000"],
    "4.7",
    "UAE · UK · Singapore",
    "green"
  ],
  [
    "VK",
    "Vetri Knitworks",
    "Private-label fashion & loungewear",
    ["WRAP", "BSCI", "OEKO-TEX"],
    "4.8",
    "EU · Canada · Korea",
    "gold"
  ],
  [
    "SR",
    "Sree Ranga Exports",
    "Circular knits & responsible fabrics",
    ["GOTS", "GRS", "OCS"],
    "4.9",
    "USA · EU · Australia",
    "rose"
  ]
] as const;

export function PublicMarketplace() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchMode, setSearchMode] = useState<"supplier" | "buyer">("supplier");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroMessage, setHeroMessage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setHeroMessage((current) => (current + 1) % heroMessages.length),
      4800
    );
    return () => window.clearInterval(timer);
  }, []);
  const currentHeroMessage = heroMessages[heroMessage] ?? heroMessages[0];
  return (
    <div className="tc-public">
      <header className="tc-public-header">
        <Link className="tc-wordmark" to="/">
          <span>TC</span>
          <div>
            <strong>Tirupur Connect</strong>
            <small>Global knitwear network</small>
          </div>
        </Link>
        <nav className={mobileMenu ? "is-open" : ""}>
          <a href="#categories">Products</a>
          <a href="#suppliers">Suppliers</a>
          <a href="#opportunities">Buy requirements</a>
          <a href="#events">Events</a>
          <a href="#why">Why Tirupur</a>
        </nav>
        <div className="tc-public-actions">
          <Link className="tc-link-button" to="/login">
            Sign in
          </Link>
          <Link className="tc-header-cta" to="/join">
            Join free <ArrowRightIcon size={15} />
          </Link>
          <button
            className="tc-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            type="button"
          >
            {mobileMenu ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <main>
        <section className="tc-discovery-hero">
          <div className="tc-discovery-glow glow-blue" />
          <div className="tc-discovery-glow glow-violet" />
          <motion.div
            className="tc-discovery-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="tc-discovery-kicker">
              <i /> Tirupur's global knitwear marketplace
            </span>
            <div className="tc-title-carousel" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.h1
                  className={`tone-${heroMessage + 1}`}
                  key={heroMessage}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {currentHeroMessage[0]}
                  <br />
                  <em>{currentHeroMessage[1]}</em>
                </motion.h1>
              </AnimatePresence>
            </div>
            <div className="tc-search-mode" role="tablist" aria-label="Choose who to find">
              <button
                className={searchMode === "supplier" ? "active" : ""}
                onClick={() => setSearchMode("supplier")}
                role="tab"
                aria-selected={searchMode === "supplier"}
                type="button"
              >
                Suppliers
              </button>
              <button
                className={searchMode === "buyer" ? "active" : ""}
                onClick={() => setSearchMode("buyer")}
                role="tab"
                aria-selected={searchMode === "buyer"}
                type="button"
              >
                Buyers
              </button>
            </div>
            <form className="tc-discovery-search" onSubmit={(event) => event.preventDefault()}>
              <SearchIcon />
              <span className="tc-search-scope">
                {searchMode === "supplier" ? "Suppliers" : "Buyers"}
              </span>
              <input
                aria-label={searchMode === "supplier" ? "Search suppliers" : "Search buyers"}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={
                  searchMode === "supplier"
                    ? "What do you want to source? Try ‘organic cotton T-shirts’"
                    : "What do you manufacture? Try ‘kidswear’ or ‘knitted fabric’"
                }
                value={searchQuery}
              />
              <button type="submit">
                Search {searchMode === "supplier" ? "suppliers" : "buyers"}
                <ArrowRightIcon />
              </button>
            </form>
            <div className="tc-discovery-trending">
              <span>Trending now</span>
              {(searchMode === "supplier"
                ? ["Organic T-shirts", "Kidswear", "Activewear", "GOTS factories"]
                : ["EU fashion buyers", "UAE uniforms", "US private label", "Australia kidswear"]
              ).map((item) => (
                <button onClick={() => setSearchQuery(item)} key={item} type="button">
                  {item}
                </button>
              ))}
            </div>
            <div className="tc-discovery-assurance">
              <span>
                <BadgeCheckIcon /> Verified businesses
              </span>
              <span>
                <ShieldCheckIcon /> Protected enquiries
              </span>
              <span>
                <Globe2Icon /> 50+ global markets
              </span>
            </div>
          </motion.div>
        </section>

        <section className="tc-enquiry-marquee" aria-label="Live buyer enquiries">
          <div className="tc-enquiry-heading">
            <span>
              <i /> Live buyer enquiries
            </span>
            <a href="#opportunities">
              View all requirements <ArrowRightIcon />
            </a>
          </div>
          <div className="tc-enquiry-window">
            <div className="tc-enquiry-track">
              {[...liveEnquiries, ...liveEnquiries].map(([market, requirement, detail], index) => (
                <article aria-hidden={index >= liveEnquiries.length} key={`${market}-${index}`}>
                  <span>{market}</span>
                  <strong>{requirement}</strong>
                  <small>{detail}</small>
                  <ArrowRightIcon />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="tc-public-section" id="categories">
          <SectionIntro
            tag="Explore the marketplace"
            title="Everything knitted. One powerful network."
            text="Discover finished garments, fabrics and value-added services from specialists across Tirupur's complete knitwear ecosystem."
          />
          <div className="tc-public-category-grid">
            {publicCategories.map(([name, count, tone, image], index) => (
              <motion.article
                className={`tc-public-category ${tone}`}
                key={name}
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -12 }}
                transition={{ delay: index * 0.07, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="tc-product-visual">
                  <img
                    alt={`${name} knitwear collection`}
                    decoding="async"
                    loading="lazy"
                    src={image}
                  />
                </div>
                <div>
                  <h3>{name}</h3>
                  <p>{count}</p>
                  <button type="button">
                    Explore category <ChevronRightIcon size={15} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="tc-public-section tc-how" id="opportunities">
          <SectionIntro
            tag="Built for real business"
            title="From requirement to relationship"
            text="A transparent sourcing journey designed for faster decisions and stronger partnerships."
          />
          <div className="tc-how-grid">
            <Journey
              number="01"
              icon={PackageSearchIcon}
              title="Post your requirement"
              text="Share product, quantity, compliance, target price and delivery needs in minutes."
            />
            <Journey
              number="02"
              icon={FactoryIcon}
              title="Meet matched suppliers"
              text="Get discovered by verified manufacturers with the right capability and capacity."
            />
            <Journey
              number="03"
              icon={MailIcon}
              title="Compare & collaborate"
              text="Manage quotes, samples, conversations and documents in one protected workspace."
            />
            <Journey
              number="04"
              icon={TrendingUpIcon}
              title="Build repeat business"
              text="Track orders, follow partners and turn successful sourcing into lasting growth."
            />
          </div>
        </section>

        <section className="tc-public-section" id="suppliers">
          <div className="tc-feature-heading">
            <SectionIntro
              tag="Verified in Tirupur"
              title="Meet export-ready manufacturers"
              text="Capability-rich profiles help buyers shortlist with confidence before the first conversation."
            />
            <button type="button">
              View all suppliers <ArrowRightIcon size={16} />
            </button>
          </div>
          <div className="tc-supplier-marquee">
            <div className="tc-featured-suppliers">
              {[...featuredManufacturers, ...featuredManufacturers].map(
                ([initials, name, specialty, badges, rating, market, tone], index) => (
                  <PublicSupplier
                    badges={[...badges]}
                    hidden={index >= featuredManufacturers.length}
                    initials={initials}
                    key={`${name}-${index}`}
                    market={market}
                    name={name}
                    rating={rating}
                    specialty={specialty}
                    tone={tone}
                  />
                )
              )}
            </div>
          </div>
        </section>

        <section className="tc-impact" id="why">
          <div>
            <span className="tc-public-pill">The Tirupur advantage</span>
            <h2>
              A $6B knitwear cluster.
              <br />
              Now one digital front door.
            </h2>
            <p>
              Connect directly with the people, production depth and responsible manufacturing that
              make Tirupur one of the world's most trusted knitwear destinations.
            </p>
            <Link to="/join">
              Build your business profile <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="tc-impact-numbers">
            <div>
              <strong>90%</strong>
              <span>of India's cotton knitwear exports</span>
            </div>
            <div>
              <strong>600K+</strong>
              <span>people in the ecosystem</span>
            </div>
            <div>
              <strong>50+</strong>
              <span>international markets served</span>
            </div>
            <div>
              <strong>40 yrs</strong>
              <span>of export manufacturing depth</span>
            </div>
          </div>
        </section>

        <section className="tc-public-section" id="events">
          <div className="tc-feature-heading">
            <SectionIntro
              tag="Meet. Learn. Grow."
              title="Business events that move the industry"
              text="Trade meets, buyer–seller sessions, factory showcases and knowledge forums built for meaningful B2B engagement."
            />
            <button type="button">
              Explore all events <ArrowRightIcon size={16} />
            </button>
          </div>
          <div className="tc-event-grid">
            <PublicEvent
              day="18"
              month="SEP"
              type="Buyer–Seller Meet"
              title="Global Sourcing Summit 2026"
              venue="Tirupur Exporters' Association"
              attendees="420 attending"
            />
            <PublicEvent
              day="03"
              month="OCT"
              type="Knowledge Forum"
              title="Sustainable Knitwear: From Fibre to Fashion"
              venue="Virtual + Tirupur"
              attendees="260 attending"
            />
            <PublicEvent
              day="21"
              month="NOV"
              type="Factory Showcase"
              title="Innovation Trail: Smart Factories"
              venue="Tirupur Industrial Cluster"
              attendees="180 attending"
            />
          </div>
        </section>

        <section className="tc-final-cta">
          <div>
            <span>Ready to grow beyond borders?</span>
            <h2>Your next great business connection starts here.</h2>
            <p>Join buyers and manufacturers building the future of global knitwear sourcing.</p>
          </div>
          <div>
            <Link to="/join">
              Create free account <ArrowRightIcon size={17} />
            </Link>
            <Link className="outline" to="/login">
              Sign in to your portal
            </Link>
          </div>
        </section>
      </main>
      <footer className="tc-footer">
        <div>
          <Link className="tc-wordmark" to="/">
            <span>TC</span>
            <div>
              <strong>Tirupur Connect</strong>
              <small>Global knitwear network</small>
            </div>
          </Link>
          <p>Connecting Tirupur's trusted knitwear ecosystem with opportunity everywhere.</p>
        </div>
        <div>
          <strong>Marketplace</strong>
          <a href="#categories">Products</a>
          <a href="#suppliers">Suppliers</a>
          <a href="#opportunities">Buy requirements</a>
        </div>
        <div>
          <strong>Community</strong>
          <a href="#events">Events</a>
          <a href="#why">Why Tirupur</a>
          <a href="#">Success stories</a>
        </div>
        <div>
          <strong>Support</strong>
          <a href="#">Help centre</a>
          <a href="#">Trust & safety</a>
          <a href="#">Contact us</a>
        </div>
        <p className="tc-copyright">© 2026 Tirupur Connect · Built for business without borders.</p>
      </footer>
    </div>
  );
}

export function JoinMarketplace() {
  const [type, setType] = useState<"buyer" | "seller">("buyer");
  const [done, setDone] = useState(false);
  function submit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
  }
  return (
    <main className="tc-join-page">
      <Link className="tc-wordmark" to="/">
        <span>TC</span>
        <div>
          <strong>Tirupur Connect</strong>
          <small>Global knitwear network</small>
        </div>
      </Link>
      <div className="tc-join-shell">
        <section>
          <span className="tc-public-pill">Join the network</span>
          <h1>Turn the right connection into your next growth story.</h1>
          <p>
            Create your verified business presence and start discovering opportunities across
            Tirupur's knitwear ecosystem.
          </p>
          <ul>
            <li>
              <CheckCircle2Icon /> Build a trusted company profile
            </li>
            <li>
              <CheckCircle2Icon /> Find matched buyers and manufacturers
            </li>
            <li>
              <CheckCircle2Icon /> Manage requirements, leads and conversations
            </li>
            <li>
              <CheckCircle2Icon /> Join trade events and industry communities
            </li>
          </ul>
        </section>
        <form onSubmit={submit}>
          {done ? (
            <div className="tc-join-success">
              <CheckCircle2Icon />
              <h2>Application received</h2>
              <p>Our verification team will contact you to complete your business profile.</p>
              <Link to="/login">Continue to sign in</Link>
            </div>
          ) : (
            <>
              <header>
                <span>Free business registration</span>
                <h2>Tell us about your business</h2>
              </header>
              <div className="tc-type-switch">
                <button
                  className={type === "buyer" ? "active" : ""}
                  onClick={() => setType("buyer")}
                  type="button"
                >
                  <UsersRoundIcon /> I'm a buyer
                </button>
                <button
                  className={type === "seller" ? "active" : ""}
                  onClick={() => setType("seller")}
                  type="button"
                >
                  <FactoryIcon /> I'm a manufacturer
                </button>
              </div>
              <label>
                Business name
                <input required placeholder="Enter registered business name" />
              </label>
              <div className="tc-form-row">
                <label>
                  Your name
                  <input required placeholder="Full name" />
                </label>
                <label>
                  Work email
                  <input required type="email" placeholder="name@company.com" />
                </label>
              </div>
              <div className="tc-form-row">
                <label>
                  Mobile number
                  <input required placeholder="+91 98765 43210" />
                </label>
                <label>
                  Country / market
                  <input required placeholder="India" />
                </label>
              </div>
              <label>
                Primary requirement
                <textarea
                  placeholder={
                    type === "buyer"
                      ? "What products are you looking to source?"
                      : "What do you manufacture or supply?"
                  }
                />
              </label>
              <button className="tc-register-submit" type="submit">
                Create my business account <ArrowRightIcon />
              </button>
              <small>By continuing, you agree to the Terms of Service and Privacy Policy.</small>
            </>
          )}
        </form>
      </div>
    </main>
  );
}

function SectionIntro({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <motion.header
      className="tc-public-intro"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <span>{tag}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </motion.header>
  );
}
function Journey({
  number,
  icon: Icon,
  title,
  text
}: {
  number: string;
  icon: typeof FactoryIcon;
  title: string;
  text: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
    >
      <span>{number}</span>
      <div>
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.article>
  );
}
function PublicSupplier({
  initials,
  name,
  specialty,
  badges,
  rating,
  market,
  tone,
  hidden = false
}: {
  initials: string;
  name: string;
  specialty: string;
  badges: string[];
  rating: string;
  market: string;
  tone: string;
  hidden?: boolean;
}) {
  return (
    <motion.article
      aria-hidden={hidden}
      className={`tc-public-supplier tone-${tone}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.55 }}
    >
      <div className="tc-supplier-cover">
        <span>{initials}</span>
        <i>
          <BadgeCheckIcon /> Verified
        </i>
      </div>
      <div className="tc-public-supplier-body">
        <h3>{name}</h3>
        <p>{specialty}</p>
        <div className="tc-public-badges">
          {badges.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="tc-supplier-foot">
          <span>
            <StarIcon /> {rating}
          </span>
          <span>
            <MapPinIcon /> {market}
          </span>
        </div>
        <button type="button">
          View company profile <ArrowRightIcon />
        </button>
      </div>
    </motion.article>
  );
}
function PublicEvent({
  day,
  month,
  type,
  title,
  venue,
  attendees
}: {
  day: string;
  month: string;
  type: string;
  title: string;
  venue: string;
  attendees: string;
}) {
  return (
    <motion.article
      className="tc-public-event"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      whileHover={{ x: 5 }}
    >
      <div className="tc-event-date">
        <strong>{day}</strong>
        <span>{month}</span>
      </div>
      <div>
        <span>{type}</span>
        <h3>{title}</h3>
        <p>
          <MapPinIcon /> {venue}
        </p>
        <small>
          <UsersRoundIcon /> {attendees}
        </small>
      </div>
      <button type="button">
        <CalendarDaysIcon /> Register
      </button>
    </motion.article>
  );
}
