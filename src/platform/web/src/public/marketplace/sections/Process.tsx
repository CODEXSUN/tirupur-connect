import { SectionReveal } from "../components/SectionReveal";

const steps = [
  {
    num: "01",
    title: "Share Vision",
    text: "Describe your product, compliance needs, delivery timeline and target price."
  },
  {
    num: "02",
    title: "Precision Matching",
    text: "Our system matches you with published manufacturers that fit your exact requirements."
  },
  {
    num: "03",
    title: "Factory Discovery",
    text: "Explore capability profiles, certifications, capacity and production depth."
  },
  {
    num: "04",
    title: "Sampling",
    text: "Request and receive samples directly through the platform."
  },
  {
    num: "05",
    title: "Production",
    text: "Track orders, manage quality and communicate in real time."
  },
  {
    num: "06",
    title: "Global Delivery",
    text: "From Tirupur to your warehouse. Evidence reviewed, tracked, delivered."
  }
];

export function Process() {
  return (
    <section className="tc-process" id="process">
      <SectionReveal className="tc-process-header">
        <span className="tc-kicker">How it works</span>
        <h2 className="tc-process-title">
          From vision to <span className="tc-text-accent">delivery.</span>
        </h2>
      </SectionReveal>
      <div className="tc-process-track">
        {steps.map((step, i) => (
          <SectionReveal key={step.num} delay={i * 0.08}>
            <article className="tc-process-step">
              <span className="tc-process-number">{step.num}</span>
              <h3 className="tc-process-step-title">{step.title}</h3>
              <p className="tc-process-step-text">{step.text}</p>
              {i < steps.length - 1 && <span className="tc-process-connector" />}
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
