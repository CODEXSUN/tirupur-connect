import { createHash } from "node:crypto";
import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
const seeds = [
  [
    "Aadhira Knits",
    "Organic cotton essentials",
    "EU · UK",
    ["Europe", "UK"],
    ["Organic cotton", "T-Shirts & Polos"],
    "80K pcs/month",
    80,
    "2008",
    "500 pieces",
    "30–45 days",
    ["GOTS", "OEKO-TEX", "SEDEX"]
  ],
  [
    "Kongu Apparels",
    "Performance & activewear",
    "USA · UAE",
    ["USA", "Middle East"],
    ["Activewear", "Performance knits"],
    "120K pcs/month",
    120,
    "2012",
    "750 pieces",
    "35–50 days",
    ["GRS", "WRAP", "ISO 9001"]
  ],
  [
    "Noyyal Textiles",
    "Kidswear & babywear",
    "EU · Australia",
    ["Europe", "Australia"],
    ["Kidswear", "Babywear"],
    "65K pcs/month",
    65,
    "2004",
    "600 pieces",
    "30–40 days",
    ["BSCI", "OEKO-TEX", "GOTS"]
  ],
  [
    "Vetri Garments",
    "Private-label fashion knits",
    "Global",
    ["Global"],
    ["Private label", "Fashion knits"],
    "95K pcs/month",
    95,
    "2010",
    "500 pieces",
    "35–45 days",
    ["SEDEX", "ISO 9001"]
  ],
  [
    "Amaravathi Clothing",
    "Nightwear & loungewear",
    "UK · Canada",
    ["UK", "Canada"],
    ["Nightwear", "Loungewear"],
    "55K pcs/month",
    55,
    "2015",
    "400 pieces",
    "30–45 days",
    ["BSCI", "OEKO-TEX"]
  ],
  [
    "Tirupur Fabric Works",
    "Jersey, rib & fleece fabrics",
    "Asia · Europe",
    ["Asia", "Europe"],
    ["Knitted fabrics", "Fabric processing"],
    "150K kg/month",
    150,
    "2001",
    "300 kg",
    "20–30 days",
    ["GOTS", "GRS", "ISO 14001"]
  ]
] as const;
export async function seedSupplierModule(database: Kysely<TradesDatabase>) {
  for (const [
    name,
    specialty,
    market,
    markets,
    capabilities,
    capacity,
    capacityValue,
    since,
    moq,
    leadTime,
    certifications
  ] of seeds) {
    const uuid = createHash("sha256").update(name).digest("hex").slice(0, 8);
    await sql`INSERT INTO b2b_suppliers (uuid,name,specialty,market,markets_json,capabilities_json,capacity,capacity_value,established_year,moq,lead_time,certifications_json,status) VALUES (${uuid},${name},${specialty},${market},${JSON.stringify(markets)},${JSON.stringify(capabilities)},${capacity},${capacityValue},${since},${moq},${leadTime},${JSON.stringify(certifications)},'active') ON DUPLICATE KEY UPDATE specialty=VALUES(specialty),market=VALUES(market),markets_json=VALUES(markets_json),capabilities_json=VALUES(capabilities_json),capacity=VALUES(capacity),capacity_value=VALUES(capacity_value),established_year=VALUES(established_year),moq=VALUES(moq),lead_time=VALUES(lead_time),certifications_json=VALUES(certifications_json)`.execute(
      database
    );
  }
  return { seeded: seeds.length };
}
