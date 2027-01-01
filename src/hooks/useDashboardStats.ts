import type { DashboardStats } from "../types";
import { useApiGet } from "./useApiGet";

export function useDashboardStats() {
  const { data: stats, isLoading } = useApiGet<DashboardStats>(
    "/dashboard/stats",
    "Failed to load dashboard data"
  );

  return { stats, isLoading };
}
