import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BoxesIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  Clock3Icon,
  FactoryIcon,
  ShieldCheckIcon
} from "lucide-react";
import type { SupplierRecord } from "./supplier.types";
function Fact({
  icon: Icon,
  label,
  value
}: {
  icon: typeof FactoryIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="tc-metric">
      <span>
        <Icon size={20} />
      </span>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
export function SupplierProfile({
  supplier,
  onBack,
  onEnquire,
  onCallback
}: {
  supplier: SupplierRecord;
  onBack: () => void;
  onEnquire: () => void;
  onCallback: () => void;
}) {
  const initials = supplier.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <section className="tc-stack tc-supplier-profile">
      <button className="tc-back-button" onClick={onBack} type="button">
        <ChevronLeftIcon /> Back to suppliers
      </button>
      <header className="tc-company-header">
        <div className="tc-company-identity">
          <span className="tc-company-logo">{initials}</span>
          <div>
            <span className="tc-verified">
              <BadgeCheckIcon size={14} /> {supplier.verificationState.replaceAll("_", " ")}
            </span>
            <h2>{supplier.name}</h2>
            <p>{supplier.specialty}</p>
            <small>Tirupur, Tamil Nadu, India · Established {supplier.since}</small>
          </div>
        </div>
        <div className="tc-company-actions">
          <button className="tc-secondary" onClick={onCallback} type="button">
            Request callback
          </button>
          <button className="tc-primary" onClick={onEnquire} type="button">
            Send enquiry <ArrowRightIcon />
          </button>
        </div>
      </header>
      <div className="tc-company-metrics">
        <Fact icon={FactoryIcon} label="Monthly capacity" value={supplier.capacity} />
        <Fact icon={BoxesIcon} label="Minimum order" value={supplier.moq} />
        <Fact icon={Clock3Icon} label="Typical lead time" value={supplier.leadTime} />
        <Fact
          icon={ShieldCheckIcon}
          label="Verification"
          value={supplier.verificationState.replaceAll("_", " ")}
        />
      </div>
      <div className="tc-company-layout">
        <main>
          <section className="tc-company-panel">
            <span>Company overview</span>
            <h3>Export-ready knitwear manufacturing</h3>
            <p>
              {supplier.name} is a published Tirupur business specialising in{" "}
              {supplier.specialty.toLowerCase()}. The company supports sampling, bulk manufacturing,
              quality control and export documentation.
            </p>
          </section>
          <section className="tc-company-panel">
            <span>Manufacturing capabilities</span>
            <h3>Products and services</h3>
            <div className="tc-company-capabilities">
              {supplier.capabilities.map((capability) => (
                <div key={capability}>
                  <CheckCircle2Icon />
                  <strong>{capability}</strong>
                  <small>Sampling and bulk production available</small>
                </div>
              ))}
            </div>
          </section>
        </main>
        <aside>
          <section className="tc-company-panel">
            <span>Buyer essentials</span>
            <dl className="tc-company-facts">
              <div>
                <dt>Minimum order</dt>
                <dd>{supplier.moq}</dd>
              </div>
              <div>
                <dt>Lead time</dt>
                <dd>{supplier.leadTime}</dd>
              </div>
              <div>
                <dt>Export markets</dt>
                <dd>{supplier.market}</dd>
              </div>
              <div>
                <dt>Monthly capacity</dt>
                <dd>{supplier.capacity}</dd>
              </div>
            </dl>
          </section>
          <section className="tc-company-panel">
            <span>Certifications</span>
            <div className="tc-company-certifications">
              {supplier.certifications.map((certificate) => (
                <span key={certificate}>
                  <BadgeCheckIcon />
                  {certificate}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
