import { sql, type Kysely } from "kysely";
import type { TradesDatabase } from "../../database/schema.js";
import type { SupplierRecord, SupplierStatus } from "./supplier.types.js";
type Row = {
  id: number;
  uuid: string;
  name: string;
  specialty: string;
  market: string;
  markets_json: string | unknown;
  capabilities_json: string | unknown;
  capacity: string;
  capacity_value: number;
  established_year: string;
  moq: string;
  lead_time: string;
  certifications_json: string | unknown;
  status: SupplierStatus;
  created_at: Date | string;
};
export class SupplierRepository {
  constructor(private readonly database: Kysely<TradesDatabase>) {}
  async list() {
    const result =
      await sql<Row>`SELECT id,uuid,name,specialty,market,markets_json,capabilities_json,capacity,capacity_value,established_year,moq,lead_time,certifications_json,status,created_at FROM b2b_suppliers WHERE status='active' ORDER BY name`.execute(
        this.database
      );
    return result.rows.map(mapRow);
  }
  async get(uuid: string) {
    const result =
      await sql<Row>`SELECT id,uuid,name,specialty,market,markets_json,capabilities_json,capacity,capacity_value,established_year,moq,lead_time,certifications_json,status,created_at FROM b2b_suppliers WHERE uuid=${uuid} AND status='active' LIMIT 1`.execute(
        this.database
      );
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }
}
function strings(value: string | unknown) {
  const parsed = typeof value === "string" ? (JSON.parse(value) as unknown) : value;
  return Array.isArray(parsed)
    ? parsed.filter((item): item is string => typeof item === "string")
    : [];
}
function mapRow(row: Row): SupplierRecord {
  return {
    capabilities: strings(row.capabilities_json),
    capacity: row.capacity,
    capacityValue: row.capacity_value,
    certifications: strings(row.certifications_json),
    createdAt: new Date(row.created_at).toISOString(),
    id: row.id,
    leadTime: row.lead_time,
    market: row.market,
    markets: strings(row.markets_json),
    moq: row.moq,
    name: row.name,
    since: row.established_year,
    specialty: row.specialty,
    status: row.status,
    uuid: row.uuid
  };
}
