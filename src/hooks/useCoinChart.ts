import { useQuery } from "@tanstack/react-query";
import type { ChartRange } from "../types/coin";
import { getCoinChart } from "../api/coins";

export function useCoinChart(range: ChartRange, coinId?: string) {

    return useQuery(
        {
            enabled: !!coinId,
            queryKey: ["chart", { coinId }, { range }],
            queryFn: () => {
                if (coinId == null) {
                    throw new Error("Oops something went wrong")
                }
                return getCoinChart(range, coinId)
            }
        }
    )
}