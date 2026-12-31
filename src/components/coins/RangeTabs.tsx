import type { ChartRange } from "../../types/coin"

const rangeArr:{label:string,value:ChartRange}[]=[{label:"24H",value:"1"},{label:"7D",value:"7"},{label:"30D",value:"30"},{label:"1Y",value:"365"}]

export const RangeTabs = ({range,onChange,disabled=false}:{range:ChartRange,onChange:(value:ChartRange)=>void,disabled?:boolean}) => {
  return (
    <div role="group" aria-label="chart time range">
        {rangeArr.map((a)=><button key={a.value} disabled={disabled} aria-pressed={a.value===range} type="button" onClick={()=>onChange(a.value)}>{a.label}</button>)}
    </div>    
  )
}
