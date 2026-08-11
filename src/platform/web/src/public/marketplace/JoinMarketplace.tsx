import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRightIcon, CheckCircle2Icon, FactoryIcon, UsersRoundIcon } from "lucide-react";
import "./styles/index.css";

export function JoinMarketplace() {
  const [type, setType] = useState<"buyer" | "seller">("buyer");
  const [done, setDone] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
  }

  return (
    <main className="tc-public" style={{ minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "var(--space-8) var(--container-padding)"
        }}
      >
        <Link className="tc-nav-logo" to="/">
          <span className="tc-nav-logo-mark">TC</span>
          Tirupur Connect
        </Link>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-16)",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "var(--space-16) var(--container-padding)",
          alignItems: "start"
        }}
      >
        <section>
          <span className="tc-kicker">Join the network</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-display)",
              fontWeight: 700,
              lineHeight: "var(--leading-snug)",
              margin: "var(--space-6) 0"
            }}
          >
            Turn the right connection into your next growth story.
          </h1>
          <p
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--tc-grey)",
              lineHeight: "var(--leading-relaxed)",
              marginBottom: "var(--space-8)"
            }}
          >
            Create your business presence and start discovering opportunities across Tirupur&apos;s
            knitwear ecosystem.
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)"
            }}
          >
            {[
              "Build a trusted company profile",
              "Find matched buyers and manufacturers",
              "Manage requirements, leads and conversations",
              "Join trade events and industry communities"
            ].map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                  color: "var(--tc-ink)"
                }}
              >
                <CheckCircle2Icon size={18} color="var(--tc-success)" /> {item}
              </li>
            ))}
          </ul>
        </section>
        <form
          onSubmit={submit}
          style={{
            background: "var(--tc-white)",
            border: "1px solid var(--tc-glass-border)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-8)"
          }}
        >
          {done ? (
            <div style={{ textAlign: "center", padding: "var(--space-12) 0" }}>
              <CheckCircle2Icon size={48} color="var(--tc-success)" />
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-heading)",
                  margin: "var(--space-6) 0 var(--space-3)"
                }}
              >
                Application received
              </h2>
              <p style={{ color: "var(--tc-grey)", marginBottom: "var(--space-6)" }}>
                Our onboarding team will contact you to complete your business profile and evidence
                review.
              </p>
              <Link to="/login" style={{ color: "var(--tc-gold)", fontWeight: 600 }}>
                Continue to sign in
              </Link>
            </div>
          ) : (
            <>
              <header style={{ marginBottom: "var(--space-6)" }}>
                <span
                  style={{
                    fontSize: "var(--text-micro)",
                    color: "var(--tc-grey)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--tracking-widest)"
                  }}
                >
                  Free business registration
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-heading)",
                    fontWeight: 700,
                    margin: "var(--space-2) 0 0"
                  }}
                >
                  Tell us about your business
                </h2>
              </header>
              <div
                style={{ display: "flex", gap: "var(--space-3)", marginBottom: "var(--space-6)" }}
              >
                <button
                  type="button"
                  onClick={() => setType("buyer")}
                  style={{
                    flex: 1,
                    padding: "var(--space-3)",
                    border: `1px solid ${type === "buyer" ? "var(--tc-ink)" : "var(--tc-glass-border)"}`,
                    borderRadius: "var(--radius-md)",
                    background: type === "buyer" ? "var(--tc-ink)" : "transparent",
                    color: type === "buyer" ? "var(--tc-bg)" : "var(--tc-ink)",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "var(--space-2)"
                  }}
                >
                  <UsersRoundIcon size={16} /> I&apos;m a buyer
                </button>
                <button
                  type="button"
                  onClick={() => setType("seller")}
                  style={{
                    flex: 1,
                    padding: "var(--space-3)",
                    border: `1px solid ${type === "seller" ? "var(--tc-ink)" : "var(--tc-glass-border)"}`,
                    borderRadius: "var(--radius-md)",
                    background: type === "seller" ? "var(--tc-ink)" : "transparent",
                    color: type === "seller" ? "var(--tc-bg)" : "var(--tc-ink)",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "var(--space-2)"
                  }}
                >
                  <FactoryIcon size={16} /> I&apos;m a manufacturer
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
                  <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                    Business name
                  </span>
                  <input
                    required
                    placeholder="Enter registered business name"
                    style={{
                      padding: "var(--space-3)",
                      border: "1px solid var(--tc-glass-border)",
                      borderRadius: "var(--radius-md)",
                      fontFamily: "var(--font-body)",
                      fontSize: "var(--text-body)"
                    }}
                  />
                </label>
                <div
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}
                >
                  <label
                    style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}
                  >
                    <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                      Your name
                    </span>
                    <input
                      required
                      placeholder="Full name"
                      style={{
                        padding: "var(--space-3)",
                        border: "1px solid var(--tc-glass-border)",
                        borderRadius: "var(--radius-md)",
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-body)"
                      }}
                    />
                  </label>
                  <label
                    style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}
                  >
                    <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                      Work email
                    </span>
                    <input
                      required
                      type="email"
                      placeholder="name@company.com"
                      style={{
                        padding: "var(--space-3)",
                        border: "1px solid var(--tc-glass-border)",
                        borderRadius: "var(--radius-md)",
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-body)"
                      }}
                    />
                  </label>
                </div>
                <div
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}
                >
                  <label
                    style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}
                  >
                    <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                      Mobile number
                    </span>
                    <input
                      required
                      placeholder="+91 98765 43210"
                      style={{
                        padding: "var(--space-3)",
                        border: "1px solid var(--tc-glass-border)",
                        borderRadius: "var(--radius-md)",
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-body)"
                      }}
                    />
                  </label>
                  <label
                    style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}
                  >
                    <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                      Country / market
                    </span>
                    <input
                      required
                      placeholder="India"
                      style={{
                        padding: "var(--space-3)",
                        border: "1px solid var(--tc-glass-border)",
                        borderRadius: "var(--radius-md)",
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-body)"
                      }}
                    />
                  </label>
                </div>
                <label style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
                  <span style={{ fontSize: "var(--text-small)", fontWeight: 500 }}>
                    Primary requirement
                  </span>
                  <textarea
                    placeholder={
                      type === "buyer"
                        ? "What products are you looking to source?"
                        : "What do you manufacture or supply?"
                    }
                    rows={3}
                    style={{
                      padding: "var(--space-3)",
                      border: "1px solid var(--tc-glass-border)",
                      borderRadius: "var(--radius-md)",
                      fontFamily: "var(--font-body)",
                      fontSize: "var(--text-body)",
                      resize: "vertical"
                    }}
                  />
                </label>
                <button
                  type="submit"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "var(--space-2)",
                    padding: "var(--space-4)",
                    background: "var(--tc-ink)",
                    color: "var(--tc-bg)",
                    border: "none",
                    borderRadius: "var(--radius-md)",
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-body)",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  Create my business account <ArrowRightIcon size={16} />
                </button>
                <small
                  style={{
                    fontSize: "var(--text-micro)",
                    color: "var(--tc-grey-light)",
                    textAlign: "center"
                  }}
                >
                  By continuing, you agree to the Terms of Service and Privacy Policy.
                </small>
              </div>
            </>
          )}
        </form>
      </div>
    </main>
  );
}
