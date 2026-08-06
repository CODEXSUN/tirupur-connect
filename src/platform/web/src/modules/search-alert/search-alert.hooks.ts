import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createSearchAlert,
  deleteSearchAlert,
  listSearchAlerts,
  setSearchAlertStatus
} from "./search-alert.services";
export const searchAlertKeys = { all: ["search-alerts"] as const };
export function useSearchAlerts() {
  return useQuery({ queryFn: listSearchAlerts, queryKey: searchAlertKeys.all });
}
function invalidating<TArgs, TResult>(mutationFn: (input: TArgs) => Promise<TResult>) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: async () => client.invalidateQueries({ queryKey: searchAlertKeys.all })
  });
}
export function useCreateSearchAlert() {
  return invalidating(createSearchAlert);
}
export function useSetSearchAlertStatus() {
  return invalidating(({ uuid, status }: { uuid: string; status: "active" | "paused" }) =>
    setSearchAlertStatus(uuid, status)
  );
}
export function useDeleteSearchAlert() {
  return invalidating(deleteSearchAlert);
}
