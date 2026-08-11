import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";

const categories = [
  {
    name: "T-Shirts & Polos",
    count: "2,480 products",
    size: "lg",
    img: "/images/categories/tshirts-polos.jpg"
  },
  {
    name: "Kids & Babywear",
    count: "1,320 products",
    size: "normal",
    img: "/images/categories/kids-babywear.jpg"
  },
  {
    name: "Activewear",
    count: "980 products",
    size: "tall",
    img: "/images/categories/activewear.jpg"
  },
  {
    name: "Innerwear",
    count: "740 products",
    size: "normal",
    img: "/images/categories/innerwear.jpg"
  },
  {
    name: "Night & Loungewear",
    count: "620 products",
    size: "wide",
    img: "/images/categories/night-loungewear.jpg"
  },
  {
    name: "Knitted Fabrics",
    count: "1,860 products",
    size: "normal",
    img: "/images/categories/knitted-fabrics.jpg"
  }
];

export function Categories() {
  return (
    <section className="tc-categories" id="categories">
      <SectionReveal>
        <div className="tc-categories-header">
          <div>
            <span className="tc-kicker">Browse the marketplace</span>
            <h2 className="tc-categories-title">
              Everything knitted.
              <br />
              One powerful network.
            </h2>
          </div>
          <a href="#categories" className="tc-categories-link">
            View all categories <ArrowRightIcon size={14} />
          </a>
        </div>
      </SectionReveal>
      <div className="tc-magazine-grid">
        {categories.map((cat, i) => (
          <SectionReveal
            key={cat.name}
            className={`tc-tile${cat.size === "lg" ? " tc-tile-lg" : ""}${cat.size === "tall" ? " tc-tile-tall" : ""}${cat.size === "wide" ? " tc-tile-wide" : ""}`}
            delay={i * 0.08}
          >
            <div className="tc-tile" style={{ height: "100%" }}>
              <img className="tc-tile-img" src={cat.img} alt={cat.name} loading="lazy" />
              <div className="tc-tile-overlay">
                <h3 className="tc-tile-name">{cat.name}</h3>
                <span className="tc-tile-count">{cat.count}</span>
                <span className="tc-tile-explore">
                  Explore category <ChevronRightIcon size={14} />
                </span>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
