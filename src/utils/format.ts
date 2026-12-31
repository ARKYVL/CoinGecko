import type { ChartRange } from "../types/coin"

const currFormatterBig=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"})
const currFormatterSmall=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumSignificantDigits:4})
const percentFormatter=new Intl.NumberFormat("en-US",{style:"percent",signDisplay:"exceptZero",minimumFractionDigits:2,maximumFractionDigits:2})
const compactFormatter=new Intl.NumberFormat("en-US",{
        style:"currency",
        currency:"USD",
        notation:"compact",
        maximumFractionDigits:2
    })


export function formatCurrency(value:number):string{
    if (value<0) return "_"
    return (value>=1)? currFormatterBig.format(value):currFormatterSmall.format(value);
}
export function formatPercent(value:number|null):string{
    if(value==null) return "_"
    return percentFormatter.format(value/100);
}
export function formatCompact(value:number):string{
    return compactFormatter.format(value)
}


