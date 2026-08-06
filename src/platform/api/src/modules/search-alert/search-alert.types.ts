export type SearchAlertStatus = "active" | "paused";
export type SearchAlertInput = {
  frequency: "instant" | "daily" | "weekly";
  market: string;
  name: string;
  product: string;
};
export type SearchAlertRecord = SearchAlertInput & {
  actorEmail: string;
  createdAt: string;
  id: number;
  status: SearchAlertStatus;
  uuid: string;
};
export type SearchAlertCreatedEvent = {
  correlationId: string;
  eventName: "search-alert.created";
  occurredAt: string;
  payload: { actorEmail: string; alertUuid: string };
  sourceModule: "b2b.search-alert";
};
export type SearchAlertScanJob = SearchAlertCreatedEvent & {
  idempotencyKey: string;
  retry: { attempts: 5; backoffMs: 60000 };
};
