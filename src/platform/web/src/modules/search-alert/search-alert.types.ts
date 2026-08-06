export type SearchAlertRecord = {
  actorEmail: string;
  createdAt: string;
  frequency: "instant" | "daily" | "weekly";
  id: number;
  market: string;
  name: string;
  product: string;
  status: "active" | "paused";
  uuid: string;
};
export type SearchAlertSave = Pick<SearchAlertRecord, "frequency" | "market" | "name" | "product">;
