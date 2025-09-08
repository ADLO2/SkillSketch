import { useQuery } from "@tanstack/react-query";
import { type Portfolio } from "@shared/schema";

export function usePortfolio(userId?: string) {
  return useQuery<Portfolio>({
    queryKey: ["/api/portfolio", userId || ""],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
