import type { Coin, sortType } from "../types/coin";

export function filterCoins(coins:Coin[],text:string):Coin[]{
    text=text.trim().toLowerCase()
    return coins.filter((coin)=>coin.name.toLowerCase().includes(text) || coin.symbol.toLowerCase().includes(text))
}

export function sortCoins(coins:Coin[],sortBy:sortType="name",asc:boolean=true):Coin[]{
    let newCoins:Coin[]=coins.slice();
    newCoins.sort((a,b)=>{
        const first=a[sortBy]
        const second=b[sortBy]
        let ret=0;
        
        if(first==null && second==null) return 0;
        else if(first==null) return  1;
        else if(second==null) return -1;

        if(typeof(first)=="number" && typeof(second)=="number"){
            ret=first-second;
        }
        else if(typeof(first)=="string" && typeof(second)=="string"){
            ret=first.localeCompare(second)
        }
        return (asc)?ret:-ret;
})
    return newCoins;
}

export function pageSlice<T>(list:T[],pageNum:number,pageSize:number){
    const sI=pageSize*(pageNum-1)
    return list.slice(sI,sI+pageSize)
}

export function pageCount(length:number,pageSize:number){
    const count=Math.ceil(length/pageSize)
    return Math.max(count,1)
}