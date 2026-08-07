import { ArrowRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";

const events = [
  {
    day: "18",
    month: "SEP",
    type: "Buyer–Seller Meet",
    title: "Global Sourcing Summit 2026",
    venue: "Tirupur Exporters' Association",
    attendees: "420 attending"
  },
  {
    day: "03",
    month: "OCT",
    type: "Knowledge Forum",
    title: "Sustainable Knitwear: From Fibre to Fashion",
    venue: "Virtual + Tirupur",
    attendees: "260 attending"
  },
  {
    day: "21",
    month: "NOV",
    type: "Factory Showcase",
    title: "Innovation Trail: Smart Factories",
    venue: "Tirupur Industrial Cluster",
    attendees: "180 attending"
  }
];

export function Events() {
  return (
    <section className="tc-events" id="events">
      <SectionReveal>
        <div className="tc-events-header">
          <div>
            <span className="tc-kicker">Industry calendar</span>
            <h2 className="tc-events-title">
              Business events that
              <br />
              move the industry.
            </h2>
          </div>
          <a href="#events" className="tc-categories-link">
            Explore all events <ArrowRightIcon size={14} />
          </a>
        </div>
      </SectionReveal>
      <div className="tc-events-grid">
        {events.map((e, i) => (
          <SectionReveal key={e.title} delay={i * 0.1}>
            <article className="tc-event-card">
              <div className="tc-event-date">
                <span className="tc-event-day">{e.day}</span>
                <span className="tc-event-month">{e.month}</span>
              </div>
              <span className="tc-event-type">{e.type}</span>
              <h3 className="tc-event-name">{e.title}</h3>
              <p className="tc-event-venue">{e.venue}</p>
              <p className="tc-event-attendees">{e.attendees}</p>
              <button className="tc-event-register" type="button">
                Register
              </button>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
