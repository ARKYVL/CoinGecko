import type { sortType } from "../../types/coin";

export const fetchSize = 100;

export const headerConfig:{label:string,sortKey:sortType}[]=[
    {
        label:"Rank",
        sortKey:"market_cap_rank"
    },
    {
        label:"Coin",
        sortKey:"name"
    },
    {
        label:"Price",
        sortKey:"current_price"
    },
    {
        label:"24h Change",
        sortKey:"price_change_percentage_24h"
    },
    {
        label:"Market Cap",
        sortKey:"market_cap"
    },
    {
        label:"Volume",
        sortKey:"total_volume"
    }
]