import { useMemo, useState } from "react";
import { SearchIcon } from "lucide-react";
import { SupplierList } from "./supplier.list";
import { SupplierProfile } from "./supplier.profile";
import { useSuppliers } from "./supplier.hooks";
import type { SupplierFilters, SupplierRecord } from "./supplier.types";
import { SupplierContactRequestWorkspace } from "../supplier-contact-request";

export function SupplierWorkspace() {
  const query = useSuppliers();
  const [selected, setSelected] = useState<SupplierRecord | null>(null);
  const [requestedName, setRequestedName] = useState(() =>
    new URLSearchParams(window.location.search).get("company")
  );
  const [contact, setContact] = useState<"enquiry" | "callback" | null>(null);
  const [filters, setFilters] = useState<SupplierFilters>({
    capability: "All capabilities",
    capacity: "Any capacity",
    market: "All markets",
    query: ""
  });
  const items = query.data ?? [];
  const activeSupplier =
    selected ?? items.find((supplier) => supplier.name === requestedName) ?? null;
  const filtered = useMemo(
    () =>
      items.filter((supplier) => {
        const text = filters.query.trim().toLowerCase();
        return (
          (!text ||
            [supplier.name, supplier.specialty, supplier.market, ...supplier.capabilities].some(
              (value) => value.toLowerCase().includes(text)
            )) &&
          (filters.capability === "All capabilities" ||
            supplier.capabilities.includes(filters.capability)) &&
          (filters.market === "All markets" || supplier.markets.includes(filters.market)) &&
          (filters.capacity === "Any capacity" ||
            (filters.capacity === "Up to 75K" && supplier.capacityValue <= 75) ||
            (filters.capacity === "75K–100K" &&
              supplier.capacityValue > 75 &&
              supplier.capacityValue <= 100) ||
            (filters.capacity === "100K+" && supplier.capacityValue > 100))
        );
      }),
    [filters, items]
  );
  if (contact && activeSupplier)
    return (
      <SupplierContactRequestWorkspace
        kind={contact}
        onBack={() => setContact(null)}
        supplier={activeSupplier}
      />
    );
  if (activeSupplier)
    return (
      <SupplierProfile
        onBack={() => {
          setRequestedName(null);
          setSelected(null);
          window.history.replaceState(null, "", "/app/connect/suppliers");
        }}
        onCallback={() => setContact("callback")}
        onEnquire={() => setContact("enquiry")}
        supplier={activeSupplier}
      />
    );
  const capabilities = [
    "All capabilities",
    ...Array.from(new Set(items.flatMap((supplier) => supplier.capabilities))).sort()
  ];
  const markets = [
    "All markets",
    ...Array.from(new Set(items.flatMap((supplier) => supplier.markets))).sort()
  ];
  return (
    <section className="tc-stack">
      <header className="tc-section-heading">
        <span>Published business directory</span>
        <h2>Find the right manufacturing partner</h2>
        <p>Database-backed supplier capability, export market and production capacity discovery.</p>
      </header>
      <div className="tc-supplier-filters tc-supplier-filters-static">
        <label>
          Search
          <div className="tc-filter-input">
            <SearchIcon />
            <input
              onChange={(event) =>
                setFilters((current) => ({ ...current, query: event.target.value }))
              }
              placeholder="Company, product, certification or market"
              value={filters.query}
            />
          </div>
        </label>
        <label>
          Capability
          <select
            onChange={(event) =>
              setFilters((current) => ({ ...current, capability: event.target.value }))
            }
            value={filters.capability}
          >
            {capabilities.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Export market
          <select
            onChange={(event) =>
              setFilters((current) => ({ ...current, market: event.target.value }))
            }
            value={filters.market}
          >
            {markets.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          Capacity
          <select
            onChange={(event) =>
              setFilters((current) => ({ ...current, capacity: event.target.value }))
            }
            value={filters.capacity}
          >
            <option>Any capacity</option>
            <option>Up to 75K</option>
            <option>75K–100K</option>
            <option>100K+</option>
          </select>
        </label>
      </div>
      <div className="tc-supplier-results">
        <p>
          <strong>{filtered.length}</strong> published suppliers found
        </p>
      </div>
      {query.isLoading ? (
        <div className="tc-empty">
          <p>Loading suppliers…</p>
        </div>
      ) : query.error ? (
        <div className="tc-empty">
          <h3>Unable to load suppliers</h3>
          <p>{query.error instanceof Error ? query.error.message : "Try again."}</p>
          <button className="tc-primary" onClick={() => void query.refetch()} type="button">
            Retry
          </button>
        </div>
      ) : (
        <SupplierList items={filtered} onView={setSelected} />
      )}
    </section>
  );
}
