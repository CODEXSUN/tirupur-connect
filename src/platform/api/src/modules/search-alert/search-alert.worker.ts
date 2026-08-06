import type { SearchAlertCreatedEvent, SearchAlertScanJob } from "./search-alert.types.js";
export const searchAlertQueue = "b2b.search-alerts";
export function searchAlertScanJob(event: SearchAlertCreatedEvent): SearchAlertScanJob {
  return {
    ...event,
    idempotencyKey: `search-alert:${event.payload.alertUuid}:${event.occurredAt}`,
    retry: { attempts: 5, backoffMs: 60000 }
  };
}
export async function runSearchAlertScan(
  job: SearchAlertScanJob,
  scan: (alertUuid: string) => Promise<number>
) {
  return { alertUuid: job.payload.alertUuid, matches: await scan(job.payload.alertUuid) };
}
