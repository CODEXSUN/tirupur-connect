import { AppError } from "@codexsun/framework/errors";
import { sql } from "kysely";
import type { TradesModuleContext } from "../../request-context.js";
import { supplierContactRequestedEvent } from "./supplier-contact-request.events.js";
import { SupplierContactRequestRepository } from "./supplier-contact-request.repository.js";
import type { SupplierContactRequestInput } from "./supplier-contact-request.types.js";
export class SupplierContactRequestService {
  private readonly repository;
  constructor(private readonly context: TradesModuleContext) {
    this.repository = new SupplierContactRequestRepository(context.database);
  }
  async create(input: SupplierContactRequestInput) {
    await this.context.authorize("b2b.supplier-contact.create");
    validate(input);
    const supplier = await sql<{
      uuid: string;
    }>`SELECT uuid FROM b2b_suppliers WHERE uuid=${input.supplierUuid} AND status='active' LIMIT 1`.execute(
      this.context.database
    );
    if (!supplier.rows[0]) throw AppError.validation("Select an active verified supplier.");
    const record = await this.repository.create(
      input,
      this.context.actorEmail,
      supplierContactRequestedEvent
    );
    await this.context.audit({
      action: "created",
      moduleKey: "b2b.supplier-contact-request",
      recordId: record.id,
      recordLabel: `${record.kind}:${record.company}`,
      recordUuid: record.uuid
    });
    return record;
  }
}
function validate(input: SupplierContactRequestInput) {
  if (
    input.name.trim().length < 2 ||
    input.company.trim().length < 2 ||
    input.details.trim().length < 10
  )
    throw AppError.validation("Complete the required contact and requirement details.");
  if (
    input.kind === "enquiry" &&
    (!input.product || !input.quantity || !input.deliveryDate || !input.targetMarket)
  )
    throw AppError.validation("Complete the product, quantity, delivery date and target market.");
  if (input.kind === "callback" && (!input.callbackDate || !input.callbackTime))
    throw AppError.validation("Choose a callback date and time window.");
}
