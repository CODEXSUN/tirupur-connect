import { SectionReveal } from "../components/SectionReveal";

const cities = [
  { name: "Germany", x: 48, y: 22 },
  { name: "Portugal", x: 42, y: 30 },
  { name: "USA", x: 18, y: 28 },
  { name: "Japan", x: 82, y: 26 },
  { name: "Australia", x: 78, y: 68 },
  { name: "UAE", x: 58, y: 38 },
  { name: "UK", x: 46, y: 20 },
  { name: "Canada", x: 22, y: 20 }
];

const tirupur = { x: 60, y: 48 };

export function NetworkVisualization() {
  return (
    <section className="tc-network">
      <div className="tc-network-inner">
        <SectionReveal className="tc-network-header">
          <h2>
            Connected to the{" "}
            <span className="tc-text-accent" style={{ color: "var(--tc-gold)" }}>
              world.
            </span>
          </h2>
          <p>
            This isn&apos;t a directory. It&apos;s a global network linking verified
            manufacturers with buyers across continents.
          </p>
        </SectionReveal>
        <div className="tc-network-canvas">
          <svg viewBox="0 0 100 80" fill="none">
            {cities.map((city, i) => (
              <g key={city.name}>
                <line
                  className="tc-network-line"
                  x1={tirupur.x}
                  y1={tirupur.y}
                  x2={city.x}
                  y2={city.y}
                  style={{ animationDelay: `${0.5 + i * 0.3}s` }}
                />
                <circle
                  className="tc-network-node"
                  cx={city.x}
                  cy={city.y}
                  r="1.2"
                  style={{ animationDelay: `${0.8 + i * 0.3}s` }}
                />
                <text
                  className="tc-network-label"
                  x={city.x}
                  y={city.y - 3}
                  textAnchor="middle"
                >
                  {city.name}
                </text>
              </g>
            ))}
            <circle className="tc-network-center" cx={tirupur.x} cy={tirupur.y} r="2.5" />
            <text
              className="tc-network-label"
              x={tirupur.x}
              y={tirupur.y + 5}
              textAnchor="middle"
              style={{ fill: "var(--tc-gold)", fontWeight: 700 }}
            >
              TIRUPUR
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
