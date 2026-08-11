import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";
import { AnimatedCounter } from "../components/AnimatedCounter";

const stats = [
  { value: "90%", label: "of India's cotton knitwear exports" },
  { value: "600K+", label: "people in the ecosystem" },
  { value: "50+", label: "international markets served" },
  { value: "40", label: "years of export manufacturing depth" }
];

export function TirupurAdvantage() {
  return (
    <section className="tc-advantage" id="advantage">
      <div className="tc-advantage-grid">
        <SectionReveal>
          <div className="tc-advantage-text">
            <span className="tc-kicker">The Tirupur advantage</span>
            <h2>
              The Capital
              <br />
              <span className="tc-text-accent">of Knitwear.</span>
            </h2>
            <p>
              Built over 40 years. Trusted by the world. Connect directly with the people,
              production depth and responsible manufacturing that make Tirupur one of the world's
              most trusted knitwear destinations.
            </p>
            <Link className="tc-advantage-link" to="/join">
              Build your business profile <ArrowRightIcon size={16} />
            </Link>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <div className="tc-advantage-stats">
            {stats.map((s) => (
              <div className="tc-stat" key={s.label}>
                <div className="tc-stat-number">
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="tc-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
