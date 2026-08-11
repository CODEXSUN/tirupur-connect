import { useEffect, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";

const enquiries = [
  {
    city: "Berlin, Germany",
    req: "24,000 GOTS organic cotton T-shirts",
    meta: "Delivery · November",
    time: "NOW"
  },
  {
    city: "Dubai, UAE",
    req: "8,500 premium corporate polo shirts",
    meta: "Quotes close · 4 days",
    time: "2m ago"
  },
  {
    city: "Stockholm, Sweden",
    req: "Sustainable knitted basics for retail",
    meta: "Private label · EU",
    time: "5m ago"
  },
  {
    city: "Melbourne, Australia",
    req: "12,000-piece kidswear collection",
    meta: "Sampling · October",
    time: "8m ago"
  },
  {
    city: "Toronto, Canada",
    req: "Organic cotton babywear programme",
    meta: "Long-term sourcing",
    time: "12m ago"
  },
  {
    city: "Milan, Italy",
    req: "18,000 pcs performance sportswear",
    meta: "Urgent · Q4 delivery",
    time: "NOW"
  },
  {
    city: "London, UK",
    req: "6,500 luxury loungewear sets",
    meta: "Private label · EU",
    time: "3m ago"
  },
  {
    city: "Tokyo, Japan",
    req: "3,200 premium innerwear bundles",
    meta: "Seasonal · Spring",
    time: "7m ago"
  },
  {
    city: "New York, USA",
    req: "15,000 activewear pieces",
    meta: "Bulk order · November",
    time: "1m ago"
  },
  {
    city: "Sydney, Australia",
    req: "5,000 kids' swimwear collection",
    meta: "Sampling · October",
    time: "4m ago"
  }
];

export function LiveFeed() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % enquiries.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const visible = [
    enquiries[current],
    enquiries[(current + 1) % enquiries.length],
    enquiries[(current + 2) % enquiries.length]
  ].filter(Boolean) as typeof enquiries;

  return (
    <section className="tc-feed">
      <SectionReveal>
        <div className="tc-feed-header">
          <span className="tc-kicker">Live buyer enquiries</span>
          <a href="#process" className="tc-categories-link">
            View all requirements <ArrowRightIcon size={14} />
          </a>
        </div>
        <div className="tc-feed-list">
          {visible.map((e, i) => (
            <div
              key={`${e.city}-${current}-${i}`}
              className="tc-feed-item"
              style={{ animation: `tc-feed-slide-in 0.5s var(--ease-out-expo) ${i * 0.1}s both` }}
            >
              <span className="tc-feed-dot" />
              <span className="tc-feed-city">{e.city}</span>
              <span className="tc-feed-req">{e.req}</span>
              <span className="tc-feed-meta">{e.meta}</span>
              <span className="tc-feed-time">{e.time}</span>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
