import { SectionReveal } from "../components/SectionReveal";

const articles = [
  {
    tag: "Industry Report",
    title: "The Future of Sustainable Knitwear in 2026",
    meta: "8 min read · August 2026"
  },
  {
    tag: "Factory Spotlight",
    title: "Inside Tirupur's Most Innovative Smart Factory",
    meta: "6 min read · July 2026"
  }
];

export function Insights() {
  return (
    <section className="tc-insights" id="insights">
      <div className="tc-insights-inner">
        <SectionReveal>
          <div className="tc-insights-header">
            <span className="tc-kicker" style={{ color: "var(--tc-gold)" }}>
              Insights
            </span>
            <h2>Industry intelligence.</h2>
          </div>
        </SectionReveal>
        <div className="tc-insights-grid">
          {articles.map((a, i) => (
            <SectionReveal key={a.title} delay={i * 0.12}>
              <div className="tc-insight-cover">
                <div className="tc-insight-overlay">
                  <span className="tc-insight-tag">{a.tag}</span>
                  <h3 className="tc-insight-title">{a.title}</h3>
                  <span className="tc-insight-meta">{a.meta}</span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
