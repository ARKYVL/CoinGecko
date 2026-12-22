import { useQuery } from "@tanstack/react-query";
import type { marketParams } from "../types/coin";
import { getMarkets } from "../api/coins";
export function useCoins({Page=1,perPage=20}:marketParams={}){

    return useQuery(
        {
            queryKey:["coins",{Page,perPage}],
            queryFn:()=>getMarkets({Page,perPage})
        }
    )
}