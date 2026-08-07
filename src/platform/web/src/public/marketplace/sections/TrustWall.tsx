import { SectionReveal } from "../components/SectionReveal";

const certifications = [
  { name: "ISO", desc: "Quality management" },
  { name: "OEKO-TEX", desc: "Product safety" },
  { name: "WRAP", desc: "Social compliance" },
  { name: "SEDEX", desc: "Ethical trade" },
  { name: "GOTS", desc: "Organic standard" },
  { name: "BSCI", desc: "Social audit" }
];

export function TrustWall() {
  return (
    <section className="tc-trust">
      <div className="tc-trust-inner">
        <SectionReveal>
          <div className="tc-trust-header">
            <h2 className="tc-trust-title">Globally certified.</h2>
            <p className="tc-trust-sub">
              Every manufacturer meets international standards.
            </p>
          </div>
        </SectionReveal>
        <div className="tc-trust-grid">
          {certifications.map((cert, i) => (
            <SectionReveal key={cert.name} delay={i * 0.06}>
              <div className="tc-trust-badge">
                <span className="tc-trust-badge-name">{cert.name}</span>
                <span className="tc-trust-badge-text">{cert.desc}</span>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
