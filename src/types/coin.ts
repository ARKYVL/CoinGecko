export interface Coin {
    id:string;
    symbol:string;
    name:string;
    image:string;
    current_price:number;
    market_cap:number;
    market_cap_rank:number;
    total_volume:number;
    high_24h:number;
    low_24h:number;
    price_change_percentage_24h:number;
}

export type ChartRange="1"|"7"|"30"|"365";

export interface ChartPoint {
    time:number;
    price:number;
}

export interface marketParams {
    Page?:number;
    perPage?:number;
}

export type sortType=keyof Pick<Coin,"current_price"|"name"|"market_cap_rank"|"total_volume"|"price_change_percentage_24h"|"market_cap">