import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ActivityIcon,
  BarChart3Icon,
  BellIcon,
  Building2Icon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  CircleGaugeIcon,
  ClipboardCheckIcon,
  DatabaseIcon,
  FlagIcon,
  HeadphonesIcon,
  ListChecksIcon,
  LogOutIcon,
  MailIcon,
  MenuIcon,
  PackageSearchIcon,
  SearchIcon,
  Settings2Icon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  UserCheckIcon,
  UsersRoundIcon,
  XIcon
} from "lucide-react";
import { AuthGate } from "../../shared/auth/AuthGate";
import { getToken, logout } from "../../shared/api/platform-api";

type Mode = "backoffice" | "super";
type OpsPage =
  | "overview"
  | "leads"
  | "verification"
  | "members"
  | "requirements"
  | "events"
  | "support"
  | "moderation"
  | "analytics"
  | "settings";

export function BackOfficeDesk() {
  return <ManagementDesk mode="backoffice" />;
}
export function SuperAdminDesk() {
  return <ManagementDesk mode="super" />;
}

function ManagementDesk({ mode }: { mode: Mode }) {
  const navigate = useNavigate();
  const [page, setPage] = useState<OpsPage>("overview");
  const [mobile, setMobile] = useState(false);
  const claims = readClaims();
  const allowed =
    mode === "super" ? claims.role === "admin" : ["admin", "manager"].includes(claims.role ?? "");
  if (!allowed)
    return (
      <AuthGate>
        <div className="tc-access-denied">
          <ShieldCheckIcon />
          <h1>Restricted workspace</h1>
          <p>
            This portal requires {mode === "super" ? "super-administrator" : "back-office"} access.
          </p>
          <Link to="/app/connect/overview">Return to client portal</Link>
        </div>
      </AuthGate>
    );
  const items: Array<[OpsPage, string, typeof CircleGaugeIcon]> =
    mode === "super"
      ? [
          ["overview", "Network health", CircleGaugeIcon],
          ["members", "All members", UsersRoundIcon],
          ["moderation", "Trust & safety", ShieldCheckIcon],
          ["analytics", "Growth intelligence", BarChart3Icon],
          ["settings", "Platform settings", Settings2Icon]
        ]
      : ([
          ["overview", "Operations pulse", CircleGaugeIcon],
          ["leads", "Lead desk", TrendingUpIcon],
          ["verification", "Verifications", UserCheckIcon],
          ["requirements", "Requirements", PackageSearchIcon],
          ["events", "Events", CalendarDaysIcon],
          ["support", "Support inbox", HeadphonesIcon],
          ["moderation", "Content review", FlagIcon]
        ] as Array<[OpsPage, string, typeof CircleGaugeIcon]>);
  return (
    <AuthGate>
      <div className={`tc-ops tc-ops-${mode}`}>
        <aside className={mobile ? "is-open" : ""}>
          <div className="tc-ops-brand">
            <span>{mode === "super" ? "SA" : "BO"}</span>
            <div>
              <strong>Tirupur Connect</strong>
              <small>{mode === "super" ? "Super administration" : "Back office operations"}</small>
            </div>
            <button onClick={() => setMobile(false)} type="button">
              <XIcon />
            </button>
          </div>
          <nav>
            {items.map(([id, label, Icon]) => (
              <button
                className={page === id ? "active" : ""}
                key={id}
                onClick={() => {
                  setPage(id);
                  setMobile(false);
                }}
                type="button"
              >
                <Icon />
                {label}
                <ChevronRightIcon />
              </button>
            ))}
          </nav>
          <div className="tc-ops-aside-foot">
            <div>
              <span>{initials(claims.name ?? claims.email)}</span>
              <div>
                <strong>{claims.name ?? "Administrator"}</strong>
                <small>{claims.email}</small>
              </div>
            </div>
            <button
              title="Log out"
              onClick={async () => {
                await logout();
                await navigate({ to: "/login" });
              }}
              type="button"
            >
              <LogOutIcon />
            </button>
          </div>
        </aside>
        <div className="tc-ops-main">
          <header>
            <button className="tc-ops-menu" onClick={() => setMobile(true)} type="button">
              <MenuIcon />
            </button>
            <div>
              <span>{mode === "super" ? "Super admin" : "Back office"}</span>
              <h1>{items.find((x) => x[0] === page)?.[1]}</h1>
            </div>
            <div className="tc-ops-header-actions">
              <button type="button">
                <SearchIcon />
              </button>
              <button type="button">
                <BellIcon />
                <i>3</i>
              </button>
              <Link to="/app/connect/overview">Client portal</Link>
            </div>
          </header>
          <main>
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {renderOpsPage(page, mode)}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </AuthGate>
  );
}

function renderOpsPage(page: OpsPage, mode: Mode) {
  if (page === "overview") return <OpsOverview mode={mode} />;
  if (page === "leads")
    return (
      <DataWorkspace
        title="Lead management"
        copy="Qualify, route and follow every buyer–seller opportunity."
        stats={[
          ["148", "Open leads"],
          ["32", "Needs action"],
          ["₹18.4 Cr", "Pipeline value"],
          ["21%", "Conversion"]
        ]}
        rows={[
          ["LD-24081", "Nordic Basics AB", "Organic T-shirts", "Qualified", "€86K"],
          ["LD-24080", "Moda Retail GmbH", "Kids nightwear", "New", "€42K"],
          ["LD-24079", "Emirates Uniforms", "Performance polos", "Contacted", "$74K"],
          ["LD-24078", "Pacific Stores", "Cotton basics", "Proposal", "$128K"]
        ]}
      />
    );
  if (page === "verification")
    return (
      <DataWorkspace
        title="Business verification"
        copy="Review legal identity, facilities, certifications and export readiness."
        stats={[
          ["24", "Pending review"],
          ["8", "Documents due"],
          ["6", "Factory visits"],
          ["94%", "Approval rate"]
        ]}
        rows={[
          ["VR-9821", "Sri Kumaran Knits", "Manufacturer", "Documents received", "Today"],
          ["VR-9820", "Blue Loom Exports", "Manufacturer", "Factory review", "Tomorrow"],
          ["VR-9819", "Northstar Sourcing", "Buyer", "Compliance check", "2 days"],
          ["VR-9818", "Aaraa Apparels", "Manufacturer", "Clarification", "3 days"]
        ]}
      />
    );
  if (page === "members")
    return (
      <DataWorkspace
        title="Member network"
        copy="Govern buyers, suppliers, teams, plans and account health."
        stats={[
          ["2,486", "Active members"],
          ["864", "Manufacturers"],
          ["1,622", "Buyers"],
          ["18", "Restricted"]
        ]}
        rows={[
          ["MB-10248", "Aadhira Knits", "Supplier", "Verified", "Growth"],
          ["MB-10247", "Nordic Basics AB", "Buyer", "Verified", "Enterprise"],
          ["MB-10246", "Kongu Activewear", "Supplier", "Verified", "Growth"],
          ["MB-10245", "Global Source Co", "Buyer", "Review", "Starter"]
        ]}
      />
    );
  if (page === "requirements")
    return (
      <DataWorkspace
        title="Requirement operations"
        copy="Moderate demand, improve match quality and accelerate supplier response."
        stats={[
          ["318", "Live requirements"],
          ["46", "New today"],
          ["1,284", "Quotes received"],
          ["4.2h", "First response"]
        ]}
        rows={[
          ["RFQ-7294", "Organic oversized tees", "18,000 pcs", "Live", "42 matches"],
          ["RFQ-7293", "Kids pyjama sets", "12,500 sets", "Review", "28 matches"],
          ["RFQ-7292", "Recycled poly polos", "30,000 pcs", "Live", "36 matches"],
          ["RFQ-7291", "Loop knit fabric", "22 tonnes", "Quoted", "19 matches"]
        ]}
      />
    );
  if (page === "events")
    return (
      <DataWorkspace
        title="Events & engagement"
        copy="Plan trade meets, webinars, factory trails and community campaigns."
        stats={[
          ["12", "Upcoming"],
          ["1,840", "Registrations"],
          ["74%", "Attendance"],
          ["4.8", "Avg. rating"]
        ]}
        rows={[
          ["EV-208", "Global Sourcing Summit", "18 Sep", "Published", "420"],
          ["EV-207", "Sustainable Knitwear Forum", "03 Oct", "Registrations", "260"],
          ["EV-206", "Smart Factory Trail", "21 Nov", "Draft", "180"],
          ["EV-205", "Export Compliance Clinic", "08 Dec", "Planning", "95"]
        ]}
      />
    );
  if (page === "support")
    return (
      <DataWorkspace
        title="Member support"
        copy="Resolve onboarding, sourcing, account and trust questions."
        stats={[
          ["38", "Open tickets"],
          ["7", "Urgent"],
          ["18m", "First response"],
          ["96%", "CSAT"]
        ]}
        rows={[
          ["TK-8821", "Quote upload issue", "Supplier", "Open", "High"],
          ["TK-8820", "Verification status", "Supplier", "Waiting", "Normal"],
          ["TK-8819", "Requirement edit", "Buyer", "In progress", "Normal"],
          ["TK-8818", "Suspicious enquiry", "Buyer", "Escalated", "Urgent"]
        ]}
      />
    );
  if (page === "moderation")
    return (
      <DataWorkspace
        title="Trust & safety"
        copy="Review listings, conversations, reports and marketplace quality signals."
        stats={[
          ["16", "Review queue"],
          ["4", "High risk"],
          ["98.7%", "Healthy content"],
          ["2.1h", "Review time"]
        ]}
        rows={[
          ["MR-521", "Product listing", "Misleading capacity", "In review", "Medium"],
          ["MR-520", "Buyer account", "Identity mismatch", "Escalated", "High"],
          ["MR-519", "Conversation", "Off-platform payment", "Investigating", "High"],
          ["MR-518", "Company profile", "Duplicate business", "Resolved", "Low"]
        ]}
      />
    );
  if (page === "analytics") return <AnalyticsWorkspace />;
  return <SettingsWorkspace />;
}

function OpsOverview({ mode }: { mode: Mode }) {
  const cards =
    mode === "super"
      ? ([
          ["2,486", "Active members", "+12.8%", UsersRoundIcon],
          ["₹284 Cr", "Opportunity value", "+18.2%", TrendingUpIcon],
          ["98.7%", "Trust score", "+0.6%", ShieldCheckIcon],
          ["99.98%", "Platform uptime", "Healthy", ActivityIcon]
        ] as const)
      : ([
          ["148", "Open leads", "32 need action", TrendingUpIcon],
          ["24", "Verifications", "8 due today", UserCheckIcon],
          ["318", "Live requirements", "46 new", PackageSearchIcon],
          ["38", "Support tickets", "7 urgent", HeadphonesIcon]
        ] as const);
  return (
    <div className="tc-ops-stack">
      <section className="tc-ops-welcome">
        <div>
          <span>
            <SparklesIcon /> {mode === "super" ? "Network intelligence" : "Tuesday, 5 August"}
          </span>
          <h2>
            {mode === "super"
              ? "The network is growing with quality."
              : "Good evening. Here's what needs attention."}
          </h2>
          <p>
            {mode === "super"
              ? "Monitor growth, trust, engagement and platform health across the Tirupur Connect ecosystem."
              : "Priorities across leads, member verification, requirements and support are ready for your team."}
          </p>
        </div>
        <button type="button">Download report</button>
      </section>
      <section className="tc-ops-kpis">
        {cards.map(([value, label, note, Icon]) => (
          <article key={label}>
            <span>
              <Icon />
            </span>
            <div>
              <strong>{value}</strong>
              <p>{label}</p>
              <small>{note}</small>
            </div>
          </article>
        ))}
      </section>
      <div className="tc-ops-columns">
        <section className="tc-ops-panel">
          <header>
            <div>
              <span>Live workflow</span>
              <h3>Priority queue</h3>
            </div>
            <button type="button">View all</button>
          </header>
          {[
            ["Buyer requirement awaiting review", "Nordic Basics AB · €86K", "Now"],
            ["Factory verification documents received", "Sri Kumaran Knits", "18m"],
            ["High-intent lead needs assignment", "Performance polos · UAE", "42m"],
            ["Event registration target reached", "Global Sourcing Summit", "1h"]
          ].map(([title, sub, time], i) => (
            <div className="tc-activity-row" key={title}>
              <span className={`tone-${i}`}>{i + 1}</span>
              <div>
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
              <time>{time}</time>
            </div>
          ))}
        </section>
        <section className="tc-ops-panel">
          <header>
            <div>
              <span>Marketplace quality</span>
              <h3>Health signals</h3>
            </div>
          </header>
          <Health label="Verified supplier coverage" value="91%" />
          <Health label="Requirements matched in 24h" value="86%" />
          <Health label="First-response SLA" value="94%" />
          <Health label="Member satisfaction" value="96%" />
        </section>
      </div>
    </div>
  );
}

function DataWorkspace({
  title,
  copy,
  stats,
  rows
}: {
  title: string;
  copy: string;
  stats: string[][];
  rows: string[][];
}) {
  return (
    <div className="tc-ops-stack">
      <div className="tc-data-heading">
        <div>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <button type="button">
          Create new <ChevronRightIcon />
        </button>
      </div>
      <section className="tc-mini-stats">
        {stats.map(([value, label]) => (
          <article key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </section>
      <section className="tc-data-table">
        <header>
          <div className="tc-table-search">
            <SearchIcon />
            <span>Search and filter records</span>
          </div>
          <button type="button">Filters</button>
          <button type="button">Export</button>
        </header>
        <div className="tc-table-head">
          <span>Reference</span>
          <span>Business / item</span>
          <span>Type / volume</span>
          <span>Status</span>
          <span>Value / due</span>
        </div>
        {rows.map((row) => (
          <div className="tc-table-row" key={row[0]}>
            {row.map((cell, i) => (
              <span key={cell}>{i === 3 ? <i>{cell}</i> : cell}</span>
            ))}
            <button type="button">
              <ChevronRightIcon />
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
function AnalyticsWorkspace() {
  return (
    <div className="tc-ops-stack">
      <div className="tc-data-heading">
        <div>
          <h2>Growth intelligence</h2>
          <p>Network acquisition, engagement, liquidity and commercial momentum.</p>
        </div>
        <button type="button">Last 90 days</button>
      </div>
      <section className="tc-analytics-hero">
        <div>
          <span>Marketplace opportunity value</span>
          <strong>₹284.6 Cr</strong>
          <small>
            <TrendingUpIcon /> 18.2% vs previous period
          </small>
        </div>
        <div className="tc-bars">
          {[42, 57, 49, 66, 61, 78, 74, 88, 96, 91, 105, 118].map((v, i) => (
            <i key={i} style={{ height: `${v / 1.3}px` }} />
          ))}
        </div>
      </section>
      <section className="tc-ops-kpis">
        <article>
          <span>
            <UsersRoundIcon />
          </span>
          <div>
            <strong>68.4%</strong>
            <p>Monthly active members</p>
            <small>+6.2%</small>
          </div>
        </article>
        <article>
          <span>
            <MailIcon />
          </span>
          <div>
            <strong>4.8</strong>
            <p>Responses per requirement</p>
            <small>+0.7</small>
          </div>
        </article>
        <article>
          <span>
            <CheckCircle2Icon />
          </span>
          <div>
            <strong>21.6%</strong>
            <p>Lead conversion</p>
            <small>+2.1%</small>
          </div>
        </article>
        <article>
          <span>
            <CalendarDaysIcon />
          </span>
          <div>
            <strong>74%</strong>
            <p>Event attendance</p>
            <small>+8.4%</small>
          </div>
        </article>
      </section>
    </div>
  );
}
function SettingsWorkspace() {
  const settings: Array<[string, string, typeof Building2Icon]> = [
    ["Marketplace identity", "Brand, domain, regional presence", Building2Icon],
    ["Access & roles", "Administrators, staff and permissions", ShieldCheckIcon],
    ["Verification policy", "Business evidence and review rules", ClipboardCheckIcon],
    ["Lead routing", "Matching, assignment and response SLAs", ListChecksIcon],
    ["Communication", "Email, alerts and notification templates", MailIcon],
    ["Data governance", "Retention, exports and audit controls", DatabaseIcon]
  ];
  return (
    <div className="tc-ops-stack">
      <div className="tc-data-heading">
        <div>
          <h2>Platform settings</h2>
          <p>Control network identity, governance, communications and marketplace rules.</p>
        </div>
      </div>
      <section className="tc-settings-grid">
        {settings.map(([title, copy, Icon]) => (
          <button key={title} type="button">
            <span>
              <Icon />
            </span>
            <div>
              <strong>{title}</strong>
              <small>{copy}</small>
            </div>
            <ChevronRightIcon />
          </button>
        ))}
      </section>
    </div>
  );
}
function Health({ label, value }: { label: string; value: string }) {
  return (
    <div className="tc-health">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <i>
        <b style={{ width: value }} />
      </i>
    </div>
  );
}
function readClaims() {
  const token = getToken();
  if (!token) return { email: "", role: "" };
  try {
    return JSON.parse(atob((token.split(".")[1] ?? "").replace(/-/g, "+").replace(/_/g, "/"))) as {
      email: string;
      name?: string;
      role?: string;
    };
  } catch {
    return { email: "", role: "" };
  }
}
function initials(value: string) {
  return value
    .trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase() ?? "")
    .join("");
}
