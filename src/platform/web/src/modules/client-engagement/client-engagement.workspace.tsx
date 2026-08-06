import React, { useState } from "react";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BellRingIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  Clock3Icon,
  FileTextIcon,
  HeartIcon,
  MapPinIcon,
  PackageSearchIcon,
  SearchIcon,
  SendIcon,
  StarIcon,
  Trash2Icon,
  UsersRoundIcon
} from "lucide-react";
import { SearchAlertWorkspace } from "../search-alert";

export type EngagementView = "leads" | "messages" | "events" | "company" | "saved";
export function ClientEngagementWorkspace({ view }: { view: EngagementView }) {
  if (view === "messages") return <Messages />;
  if (view === "events") return <Events />;
  if (view === "company") return <Company />;
  if (view === "saved") return <Saved />;
  return <Leads />;
}

function Leads() {
  const [filter, setFilter] = useState("All leads");
  return (
    <section className="tc-client-stack">
      <PageHead
        eyebrow="Business pipeline"
        title="Leads & opportunities"
        copy="Follow every buyer enquiry, supplier response and next action from one focused workspace."
        action="Post requirement"
      />
      <div className="tc-client-metrics">
        <Metric value="18" label="Active leads" note="+4 this week" />
        <Metric value="7" label="New responses" note="Needs review" />
        <Metric value="₹1.8 Cr" label="Pipeline value" note="Across 6 markets" />
        <Metric value="24%" label="Response rate" note="+3.2% this month" />
      </div>
      <div className="tc-pipeline-toolbar">
        <div>
          {["All leads", "New", "Contacted", "Quoted", "Won"].map((x) => (
            <button
              className={filter === x ? "active" : ""}
              onClick={() => setFilter(x)}
              key={x}
              type="button"
            >
              {x}
            </button>
          ))}
        </div>
        <button type="button">
          <SearchIcon /> Search leads
        </button>
      </div>
      <div className="tc-lead-grid">
        <Lead
          score="92% match"
          company="Nordic Basics AB"
          location="Stockholm, Sweden"
          requirement="18,000 organic oversized T-shirts"
          value="€86,000"
          stage="New enquiry"
          due="Respond by tomorrow"
        />
        <Lead
          score="87% match"
          company="Emirates Uniforms"
          location="Dubai, UAE"
          requirement="30,000 performance polo shirts"
          value="$74,000"
          stage="Quote requested"
          due="3 days left"
        />
        <Lead
          score="81% match"
          company="Pacific Department Stores"
          location="Melbourne, Australia"
          requirement="12,500 kids nightwear sets"
          value="$128,000"
          stage="Sample review"
          due="Follow up today"
        />
      </div>
    </section>
  );
}
function Messages() {
  const [selected, setSelected] = useState(0);
  const contacts: Array<[string, string, string, string]> = [
    ["Nordic Basics AB", "Can you confirm GOTS scope?", "2m", "2"],
    ["Aadhira Knits", "Sample dispatch shared", "28m", ""],
    ["Emirates Uniforms", "Thank you for the quote", "1h", ""],
    ["Kongu Activewear", "Capacity slot is available", "3h", ""]
  ];
  return (
    <section className="tc-client-stack">
      <PageHead
        eyebrow="Conversations"
        title="Business messages"
        copy="Keep requirements, quotes, samples and decisions together with every partner."
      />
      <div className="tc-messaging">
        <aside>
          <div className="tc-message-search">
            <SearchIcon />
            <span>Search conversations</span>
          </div>
          {contacts.map(([name, msg, time, count], i) => (
            <button
              className={selected === i ? "active" : ""}
              onClick={() => setSelected(i)}
              key={name}
              type="button"
            >
              <span>
                {name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")
                  .slice(0, 2)}
              </span>
              <div>
                <strong>{name}</strong>
                <small>{msg}</small>
              </div>
              <time>
                {time}
                {count ? <i>{count}</i> : null}
              </time>
            </button>
          ))}
        </aside>
        <main>
          <header>
            <span>NB</span>
            <div>
              <strong>{contacts[selected]?.[0]}</strong>
              <small>
                <BadgeCheckIcon /> Verified buyer · Stockholm, Sweden
              </small>
            </div>
            <button type="button">View profile</button>
          </header>
          <div className="tc-chat">
            <time>Today</time>
            <div className="incoming">
              <p>
                Hello! We're reviewing your profile for our organic essentials programme. Can you
                confirm that your GOTS certification covers the dyeing unit?
              </p>
              <span>10:32 AM</span>
            </div>
            <div className="outgoing">
              <p>
                Yes, our current GOTS scope includes knitting, dyeing, compacting and garmenting.
                I’ve attached the latest scope certificate for your review.
              </p>
              <span>10:41 AM · Delivered</span>
            </div>
            <div className="tc-chat-file">
              <FileTextIcon />
              <div>
                <strong>GOTS_Scope_2026.pdf</strong>
                <small>1.8 MB · PDF document</small>
              </div>
              <button type="button">View</button>
            </div>
            <div className="incoming">
              <p>
                Perfect, thank you. Can you also share the lab-dip lead time for the attached
                Pantone references?
              </p>
              <span>10:44 AM</span>
            </div>
          </div>
          <footer>
            <button type="button">+</button>
            <span>Write a message…</span>
            <button type="button">
              <SendIcon />
            </button>
          </footer>
        </main>
      </div>
    </section>
  );
}
function Events() {
  return (
    <section className="tc-client-stack">
      <PageHead
        eyebrow="Community & growth"
        title="Events for serious business"
        copy="Meet buyers, tour capable factories and learn with Tirupur's knitwear leaders."
        action="My registrations"
      />
      <div className="tc-event-feature">
        <div>
          <span>Featured · Buyer–Seller Meet</span>
          <h2>Global Knitwear Sourcing Summit 2026</h2>
          <p>
            One day of curated meetings, product showcases and export-market intelligence with 40+
            international buying teams.
          </p>
          <div>
            <span>
              <CalendarDaysIcon /> 18 September 2026
            </span>
            <span>
              <MapPinIcon /> TEA Hall, Tirupur
            </span>
            <span>
              <UsersRoundIcon /> 420 registered
            </span>
          </div>
          <button type="button">
            Reserve your place <ArrowRightIcon />
          </button>
        </div>
        <div className="tc-event-ticket">
          <span>SEP</span>
          <strong>18</strong>
          <small>2026</small>
        </div>
      </div>
      <div className="tc-client-event-grid">
        <ClientEvent
          type="Masterclass"
          date="03 Oct"
          title="Building a compliant sustainable supply chain"
          mode="Hybrid"
          seats="76 seats left"
        />
        <ClientEvent
          type="Factory trail"
          date="21 Nov"
          title="Inside Tirupur's smart manufacturing leaders"
          mode="In person"
          seats="24 seats left"
        />
        <ClientEvent
          type="Export clinic"
          date="08 Dec"
          title="Winning buyers in Europe and the UK"
          mode="Online"
          seats="Open"
        />
      </div>
    </section>
  );
}
function Company() {
  return (
    <section className="tc-client-stack">
      <PageHead
        eyebrow="Business presence"
        title="Company profile"
        copy="Your trusted digital identity across the Tirupur Connect network."
        action="Edit profile"
      />
      <div className="tc-company-profile">
        <header>
          <span>AK</span>
          <div>
            <div>
              <h2>Aadhira Knits Private Limited</h2>
              <i>
                <BadgeCheckIcon /> Verified manufacturer
              </i>
            </div>
            <p>Organic cotton essentials · Tirupur, Tamil Nadu</p>
            <small>
              Profile strength <strong>92%</strong>
            </small>
            <b>
              <i style={{ width: "92%" }} />
            </b>
          </div>
        </header>
        <div className="tc-company-kpis">
          <Metric value="4.9" label="Buyer rating" note="38 reviews" />
          <Metric value="96%" label="Response score" note="Under 2 hours" />
          <Metric value="128" label="Profile enquiries" note="Last 90 days" />
          <Metric value="18" label="Export markets" note="EU, UK, USA +" />
        </div>
        <div className="tc-company-sections">
          <article>
            <h3>Company highlights</h3>
            <dl>
              <div>
                <dt>Established</dt>
                <dd>2008</dd>
              </div>
              <div>
                <dt>Monthly capacity</dt>
                <dd>80,000 pieces</dd>
              </div>
              <div>
                <dt>Employees</dt>
                <dd>240+</dd>
              </div>
              <div>
                <dt>Primary products</dt>
                <dd>T-shirts, polos, sweatshirts</dd>
              </div>
            </dl>
          </article>
          <article>
            <h3>Trust & compliance</h3>
            <div className="tc-compliance">
              <span>
                <CheckCircle2Icon /> GOTS certified
              </span>
              <span>
                <CheckCircle2Icon /> OEKO-TEX Standard 100
              </span>
              <span>
                <CheckCircle2Icon /> SEDEX audited
              </span>
              <span>
                <CheckCircle2Icon /> ISO 9001:2015
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
function Saved() {
  const [tab, setTab] = useState<"suppliers" | "requirements" | "alerts">("suppliers");
  const [suppliers, setSuppliers] = useState([
    {
      initial: "KA",
      name: "Kongu Apparels",
      copy: "Performance knitwear · 120K pcs/month",
      rating: "4.8"
    },
    {
      initial: "NT",
      name: "Noyyal Textiles",
      copy: "Kidswear & babywear · 65K pcs/month",
      rating: "4.9"
    },
    {
      initial: "VG",
      name: "Vetri Garments",
      copy: "Private-label fashion · 95K pcs/month",
      rating: "4.7"
    }
  ]);
  const [savedRequirements, setSavedRequirements] = useState([
    {
      title: "240 GSM oversized organic tees",
      buyer: "German fashion retailer",
      quantity: "18,000 pcs",
      due: "3 days",
      tags: ["GOTS", "Organic cotton"]
    },
    {
      title: "Kids printed pyjama sets",
      buyer: "Australian distributor",
      quantity: "12,500 sets",
      due: "5 days",
      tags: ["OEKO-TEX", "Azo free"]
    },
    {
      title: "Performance polo shirts",
      buyer: "UAE uniform supplier",
      quantity: "30,000 pcs",
      due: "7 days",
      tags: ["Recycled poly", "Moisture wicking"]
    }
  ]);
  function openProfile(name: string) {
    window.location.assign(`/app/connect/suppliers?company=${encodeURIComponent(name)}`);
  }
  return (
    <section className="tc-client-stack">
      <PageHead
        eyebrow="Shortlists & alerts"
        title="Saved opportunities"
        copy="Keep important suppliers, products and requirements close—and know when something changes."
      />
      <div className="tc-saved-tabs">
        <button
          className={tab === "suppliers" ? "active" : ""}
          onClick={() => setTab("suppliers")}
          type="button"
        >
          <HeartIcon /> Suppliers <span>{suppliers.length}</span>
        </button>
        <button
          className={tab === "requirements" ? "active" : ""}
          onClick={() => setTab("requirements")}
          type="button"
        >
          <PackageSearchIcon /> Requirements <span>{savedRequirements.length}</span>
        </button>
        <button
          className={tab === "alerts" ? "active" : ""}
          onClick={() => setTab("alerts")}
          type="button"
        >
          <BellRingIcon /> Search alerts
        </button>
      </div>
      {tab === "suppliers" && (
        <div className="tc-saved-list">
          {suppliers.map((supplier) => (
            <article
              className="tc-saved-supplier"
              key={supplier.name}
              onClick={() => openProfile(supplier.name)}
            >
              <span>{supplier.initial}</span>
              <div>
                <h3>
                  {supplier.name} <BadgeCheckIcon />
                </h3>
                <p>{supplier.copy}</p>
                <small>
                  <StarIcon /> {supplier.rating} · Verified export manufacturer
                </small>
              </div>
              <div className="tc-saved-actions">
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    setSuppliers((current) =>
                      current.filter((item) => item.name !== supplier.name)
                    );
                  }}
                  title="Remove saved supplier"
                  type="button"
                >
                  <Trash2Icon />
                </button>
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    openProfile(supplier.name);
                  }}
                  type="button"
                >
                  View profile <ArrowRightIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {tab === "requirements" && (
        <div className="tc-saved-list">
          {savedRequirements.map((item) => (
            <article className="tc-saved-requirement" key={item.title}>
              <span>
                <PackageSearchIcon />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.buyer} · {item.quantity}
                </p>
                <small>
                  <Clock3Icon /> Quotes close in {item.due}
                </small>
                <div className="tc-saved-tags">
                  {item.tags.map((tag) => (
                    <i key={tag}>{tag}</i>
                  ))}
                </div>
              </div>
              <div className="tc-saved-actions">
                <button
                  onClick={() =>
                    setSavedRequirements((current) =>
                      current.filter((entry) => entry.title !== item.title)
                    )
                  }
                  title="Remove saved requirement"
                  type="button"
                >
                  <Trash2Icon />
                </button>
                <button
                  onClick={() => window.location.assign("/app/connect/requirements")}
                  type="button"
                >
                  View requirement <ArrowRightIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {tab === "alerts" && <SearchAlertWorkspace />}
    </section>
  );
}
function _SavedAlertUpsert({
  onCancel,
  onSave
}: {
  onCancel: () => void;
  onSave: (alert: { name: string; criteria: string; frequency: string; active: boolean }) => void;
}) {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [market, setMarket] = useState("");
  const [frequency, setFrequency] = useState("Instant");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave({
      name,
      criteria: [product, market].filter(Boolean).join(" · "),
      frequency,
      active: true
    });
  }
  return (
    <section className="tc-client-stack tc-saved-upsert">
      <button className="tc-back-button" onClick={onCancel} type="button">
        ← Back to saved & alerts
      </button>
      <PageHead
        eyebrow="Search alerts"
        title="Create a marketplace alert"
        copy="Get notified when new suppliers or buyer requirements match your sourcing interests."
      />
      <form onSubmit={submit}>
        <div className="tc-alert-form-icon">
          <BellRingIcon />
          <div>
            <strong>Never miss the right opportunity</strong>
            <small>We will monitor Tirupur Connect for relevant matches.</small>
          </div>
        </div>
        <label>
          Alert name
          <input
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Organic cotton T-shirt opportunities"
            required
            value={name}
          />
        </label>
        <label>
          Product or capability
          <input
            onChange={(event) => setProduct(event.target.value)}
            placeholder="e.g. GOTS organic T-shirts"
            required
            value={product}
          />
        </label>
        <label>
          Preferred market
          <select onChange={(event) => setMarket(event.target.value)} required value={market}>
            <option disabled value="">
              Select a market
            </option>
            <option>Europe</option>
            <option>UK</option>
            <option>USA</option>
            <option>Middle East</option>
            <option>Australia</option>
            <option>Global</option>
          </select>
        </label>
        <label>
          Notification frequency
          <select onChange={(event) => setFrequency(event.target.value)} value={frequency}>
            <option>Instant</option>
            <option>Daily digest</option>
            <option>Weekly</option>
          </select>
        </label>
        <footer>
          <button onClick={onCancel} type="button">
            Cancel
          </button>
          <button type="submit">
            Create alert <ArrowRightIcon />
          </button>
        </footer>
      </form>
    </section>
  );
}

function PageHead({
  eyebrow,
  title,
  copy,
  action
}: {
  eyebrow: string;
  title: string;
  copy: string;
  action?: string;
}) {
  return (
    <header className="tc-client-head">
      <div>
        <span>{eyebrow}</span>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
      {action ? (
        <button type="button">
          {action}
          <ArrowRightIcon />
        </button>
      ) : null}
    </header>
  );
}
function Metric({ value, label, note }: { value: string; label: string; note: string }) {
  return (
    <article>
      <strong>{value}</strong>
      <span>{label}</span>
      <small>{note}</small>
    </article>
  );
}
function Lead({
  score,
  company,
  location,
  requirement,
  value,
  stage,
  due
}: {
  score: string;
  company: string;
  location: string;
  requirement: string;
  value: string;
  stage: string;
  due: string;
}) {
  return (
    <article className="tc-lead">
      <header>
        <span>
          {company
            .split(" ")
            .map((x) => x[0])
            .join("")
            .slice(0, 2)}
        </span>
        <div>
          <h3>
            {company} <BadgeCheckIcon />
          </h3>
          <small>
            <MapPinIcon /> {location}
          </small>
        </div>
        <i>{score}</i>
      </header>
      <div>
        <span>Requirement</span>
        <strong>{requirement}</strong>
        <small>Estimated value · {value}</small>
      </div>
      <footer>
        <span>{stage}</span>
        <small>
          <Clock3Icon /> {due}
        </small>
        <button type="button">
          Open lead <ArrowRightIcon />
        </button>
      </footer>
    </article>
  );
}
function ClientEvent({
  type,
  date,
  title,
  mode,
  seats
}: {
  type: string;
  date: string;
  title: string;
  mode: string;
  seats: string;
}) {
  return (
    <article>
      <span>{type}</span>
      <small>{date}</small>
      <h3>{title}</h3>
      <p>
        {mode} · {seats}
      </p>
      <button type="button">
        View event <ArrowRightIcon />
      </button>
    </article>
  );
}
