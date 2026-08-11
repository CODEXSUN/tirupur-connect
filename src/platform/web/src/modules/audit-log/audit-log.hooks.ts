import { useQuery } from "@tanstack/react-query";
import { listAuditLog } from "./audit-log.services";
export const useAuditLog = () => useQuery({ queryKey: ["audit-log"], queryFn: listAuditLog });
