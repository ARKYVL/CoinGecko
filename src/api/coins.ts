import { request } from "./client";

import type { ChartPoint, ChartRange, Coin, marketParams } from "../types/coin";
interface RawChart {
    prices:[number,number][];
}
export function toChartPoints(raw:RawChart):ChartPoint[]{
    return raw.prices.map(([time,price])=>{return {time:time,price:price}})
}

export function getMarkets({Page=1,perPage=20}:marketParams={}):Promise<Coin[]> {
    const params={
        vs_currency:"usd",
        order:"market_cap_desc",
        per_page:perPage,
        page:Page,
        sparkline:false
    }
    return request("coins/markets",params)
}

export async function getCoinChart(range:ChartRange,id:string):Promise<ChartPoint[]>{
    const params={
        vs_currency:"usd",
        days:range
    }
    const res=await request<RawChart>(`coins/${id}/market_chart`,params)
    return toChartPoints(res)
}
