import type { ChartRange } from "../types/coin"
const hourFormatter=new Intl.DateTimeFormat("en-US",{
    hour:'2-digit',
    minute:"2-digit",
    hour12:false
})
const monthFormatter=new Intl.DateTimeFormat("en-US",{
    day:"numeric",
    month:"short",
})
const yearFormatter=new Intl.DateTimeFormat("en-US",{
    month:"short",
    year:"numeric"
})
const toolTipFormatter=new Intl.DateTimeFormat("en-US",{
    month:"short",
    day:"numeric",
    year:"numeric",
    hour:"2-digit",
    minute:"2-digit",
    hour12:false
})
export function formatAxisTime(timestamp:number,range:ChartRange):string{
    switch(range){
        case "1":
            return hourFormatter.format(timestamp)
        case '30' :
        case '7' :
            return monthFormatter.format(timestamp)
        case "365": return yearFormatter.format(timestamp)
    }
}

export function formatTooltip(timestamp:number):string{
    return toolTipFormatter.format(timestamp)
}