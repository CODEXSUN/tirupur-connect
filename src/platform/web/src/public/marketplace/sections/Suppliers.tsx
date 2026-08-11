import { ArrowRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";

const suppliers = [
  {
    initials: "AK",
    name: "Aadhira Knits",
    specialty: "Organic cotton & sustainable basics",
    capacity: "50,000 pcs/mo",
    machines: "120ircular, 40 flat",
    countries: "EU · UK · USA",
    leadTime: "21–28 days",
    moq: "1,000 pcs",
    trust: "4.9",
    certs: ["GOTS", "SEDEX", "OEKO-TEX"]
  },
  {
    initials: "KA",
    name: "Kongu Activewear",
    specialty: "Performance knits & athleisure",
    capacity: "35,000 pcs/mo",
    machines: "80 circular, 30 flat",
    countries: "USA · UAE · Australia",
    leadTime: "25–35 days",
    moq: "2,000 pcs",
    trust: "4.8",
    certs: ["GRS", "WRAP", "ISO"]
  },
  {
    initials: "NT",
    name: "Noyyal Textiles",
    specialty: "Kidswear, babywear & sleepwear",
    capacity: "40,000 pcs/mo",
    machines: "100 circular, 35 flat",
    countries: "EU · Japan · Canada",
    leadTime: "21–30 days",
    moq: "500 pcs",
    trust: "4.9",
    certs: ["BSCI", "OEKO-TEX", "GOTS"]
  }
];

export function Suppliers() {
  return (
    <section className="tc-suppliers" id="suppliers">
      <SectionReveal>
        <div className="tc-suppliers-header">
          <div>
            <span className="tc-kicker">Made in Tirupur</span>
            <h2 className="tc-suppliers-title">
              Meet export-ready
              <br />
              manufacturers
            </h2>
          </div>
          <a href="#suppliers" className="tc-categories-link">
            View all suppliers <ArrowRightIcon size={14} />
          </a>
        </div>
      </SectionReveal>
      <div className="tc-hscroll">
        {suppliers.map((s, i) => (
          <SectionReveal key={s.name} delay={i * 0.1}>
            <article className="tc-supplier-card" style={{ width: 340, flexShrink: 0 }}>
              <div className="tc-supplier-cover">
                <span className="tc-supplier-initials">{s.initials}</span>
                <span className="tc-supplier-badge">Profile listed</span>
              </div>
              <div className="tc-supplier-body">
                <h3 className="tc-supplier-name">{s.name}</h3>
                <p className="tc-supplier-specialty">{s.specialty}</p>
                <div className="tc-supplier-stats">
                  <div>
                    <div className="tc-supplier-stat-label">Capacity</div>
                    <div className="tc-supplier-stat-value">{s.capacity}</div>
                  </div>
                  <div>
                    <div className="tc-supplier-stat-label">Lead Time</div>
                    <div className="tc-supplier-stat-value">{s.leadTime}</div>
                  </div>
                  <div>
                    <div className="tc-supplier-stat-label">Machines</div>
                    <div className="tc-supplier-stat-value">{s.machines}</div>
                  </div>
                  <div>
                    <div className="tc-supplier-stat-label">MOQ</div>
                    <div className="tc-supplier-stat-value">{s.moq}</div>
                  </div>
                </div>
                <div className="tc-supplier-certs">
                  {s.certs.map((c) => (
                    <span className="tc-supplier-cert" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
                <div className="tc-supplier-foot">
                  <span className="tc-supplier-trust">★ {s.trust}</span>
                  <a className="tc-supplier-view" href="#suppliers">
                    View profile <ArrowRightIcon size={14} />
                  </a>
                </div>
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
